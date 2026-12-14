import test from "node:test";
import assert from "node:assert/strict";
import { Readable } from "node:stream";
import { access, readFile } from "node:fs/promises";
import { v2 as cloudinary } from "cloudinary";
import { PGlite } from "@electric-sql/pglite";
import { setDatabaseForTest } from "../../lib/recruitment/server.mjs";
import { hashPassword, SESSION_COOKIE } from "../../lib/recruitment/auth.mjs";
import loginHandler from "../../pages/api/admin/login.js";
import logoutHandler from "../../pages/api/admin/logout.js";
import sessionHandler from "../../pages/api/admin/session.js";
import passwordHandler from "../../pages/api/admin/password.js";
import jobsHandler from "../../pages/api/admin/jobs/index.js";
import editJobHandler from "../../pages/api/admin/jobs/[id].js";
import openJobsHandler from "../../pages/api/recruitment/jobs.js";
import jobDetailsHandler from "../../pages/api/recruitment/jobs/[id].js";
import applyHandler from "../../pages/api/recruitment/applications.js";
import reviewHandler from "../../pages/api/admin/applications/[id]/index.js";
import cvHandler from "../../pages/api/admin/applications/[id]/cv.js";
import overviewHandler from "../../pages/api/admin/overview.js";
import cleanupHandler from "../../pages/api/admin/cv-cleanup.js";

test("end-to-end Neon PostgreSQL API: auth, publish, apply, upload privately, review, download, close, and permanent delete", async t => {
  const db = new PGlite({
    parsers: {
      1082: value => value,
      1184: value => (value ? new Date(value).toISOString() : value),
      1114: value => (value ? new Date(`${value}Z`).toISOString() : value),
    },
  });
  const sql = await readFile(new URL("../../database/neon-recruitment-setup.sql", import.meta.url), "utf8");
  await db.exec(sql);

  const initialPassword = "initial-admin-password-123";
  const passwordHash = await hashPassword(initialPassword);
  await db.query(
    "insert into public.recruitment_admins (email, password_hash) values ($1, $2)",
    ["admin@prantoardi.com", passwordHash],
  );

  let failInsert = false;
  const wrappedDb = {
    query(text, params) {
      if (failInsert && /insert into public\.recruitment_applications/i.test(text)) {
        const err = new Error("database-unavailable");
        err.code = "08006";
        return Promise.reject(err);
      }
      return db.query(text, params);
    },
  };
  setDatabaseForTest(wrappedDb);

  const settings = {
    DATABASE_URL: "postgresql://test:test@localhost/neondb",
    CLOUDINARY_CLOUD_NAME: "test-cloud",
    CLOUDINARY_API_KEY: "test-key",
    CLOUDINARY_API_SECRET: "test-secret",
  };
  const previous = Object.fromEntries(Object.keys(settings).map(key => [key, process.env[key]]));
  Object.assign(process.env, settings);

  t.after(async () => {
    setDatabaseForTest(null);
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
    await db.close();
  });

  const uploads = [];
  const destroyed = [];
  let failDestroy = false;

  t.mock.method(cloudinary.uploader, "upload", async (path, options) => {
    uploads.push({ path, options });
    return { public_id: options.public_id, secure_url: `https://res.cloudinary.com/test-cloud/raw/authenticated/s--signed--/${options.public_id}` };
  });
  t.mock.method(cloudinary.uploader, "destroy", async (id, options) => {
    if (failDestroy) throw new Error("Provider unavailable");
    assert.equal(options.resource_type, "raw");
    assert.equal(options.type, "authenticated");
    destroyed.push(id);
    return { result: "ok" };
  });

  async function call(handler, req = {}) {
    const res = {
      headers: {},
      setHeader(key, value) { this.headers[key] = value; },
      status(code) { this.code = code; return this; },
      json(body) { this.body = body; },
    };
    await handler({ method: "GET", headers: {}, query: {}, socket: { remoteAddress: "127.0.0.1" }, ...req }, res);
    return res;
  }

  // Admin login & session checks
  assert.equal((await call(loginHandler, { method: "POST", body: { email: "admin@prantoardi.com", password: "wrong" } })).code, 401);
  const loggedIn = await call(loginHandler, { method: "POST", body: { email: "admin@prantoardi.com", password: initialPassword } });
  assert.equal(loggedIn.code, 200);
  assert.equal(loggedIn.body.user.email, "admin@prantoardi.com");
  const cookieHeader = loggedIn.headers["Set-Cookie"];
  assert.ok(cookieHeader?.includes(`${SESSION_COOKIE}=`));
  assert.ok(cookieHeader?.includes("HttpOnly"));
  const adminCookie = cookieHeader.split(";")[0];
  const adminHeaders = { cookie: adminCookie };

  assert.equal((await call(sessionHandler)).code, 401);
  assert.equal((await call(sessionHandler, { headers: adminHeaders })).body.user.email, "admin@prantoardi.com");

  // Password change flow
  const nextPassword = "updated-admin-password-456";
  assert.equal((await call(passwordHandler, {
    method: "POST",
    headers: adminHeaders,
    body: { currentPassword: "wrong-password", newPassword: nextPassword, confirmPassword: nextPassword },
  })).code, 400);
  assert.equal((await call(passwordHandler, {
    method: "POST",
    headers: adminHeaders,
    body: { currentPassword: initialPassword, newPassword: nextPassword, confirmPassword: nextPassword },
  })).code, 200);

  // Job lifecycle
  const job = {
    title: "Sales Executive", department: "Sales", location: "Dhaka", type: "Full-time",
    experience: "1 year", description: "Fixture job", requirements: ["Communication"],
    responsibilities: ["Client support"], status: "draft",
  };
  assert.equal((await call(jobsHandler, { method: "POST", body: job })).code, 401);
  assert.equal((await call(jobsHandler, { headers: { cookie: `${SESSION_COOKIE}=invalid` } })).code, 401);

  const created = await call(jobsHandler, { method: "POST", headers: adminHeaders, body: job });
  assert.equal(created.code, 201);
  const jobId = created.body.job.id;

  assert.equal((await call(openJobsHandler)).body.jobs.length, 0);
  assert.equal((await call(jobDetailsHandler, { query: { id: jobId } })).code, 404, "Draft details are private");
  assert.equal((await call(jobDetailsHandler, { query: { id: "invalid" } })).code, 400);

  assert.equal((await call(editJobHandler, { method: "DELETE", query: { id: jobId } })).code, 401);
  const removed = await call(editJobHandler, { method: "DELETE", headers: adminHeaders, query: { id: jobId } });
  assert.equal(removed.body.job.status, "archived");
  assert.equal((await call(openJobsHandler)).body.jobs.length, 0);
  assert.equal((await call(jobsHandler, { headers: adminHeaders })).body.jobs.length, 0);
  assert.equal((await call(jobsHandler, { headers: adminHeaders, query: { trash: "true" } })).body.jobs.length, 1);

  const restored = await call(editJobHandler, { method: "PATCH", headers: adminHeaders, query: { id: jobId }, body: job });
  assert.equal(restored.body.job.status, "draft");
  assert.equal((await call(jobsHandler, { headers: adminHeaders })).body.jobs.length, 1);
  assert.equal((await call(jobsHandler, { headers: adminHeaders, query: { trash: "true" } })).body.jobs.length, 0);

  assert.equal((await call(editJobHandler, { method: "PATCH", headers: adminHeaders, query: { id: jobId }, body: { ...job, status: "published" } })).code, 200);
  assert.equal((await call(openJobsHandler)).body.jobs.length, 1);

  const details = {
    vacancy: "10", age_min: "18", age_max: "35", education: ["MBA", "BBA"],
    skills: ["CRM"], benefits: ["Festival Bonus: 2"], freshers_allowed: true,
    published_date: "2026-09-05", workplace: "Work at office",
  };
  assert.equal((await call(editJobHandler, { method: "PATCH", headers: adminHeaders, query: { id: jobId }, body: { ...job, ...details, status: "published" } })).code, 200);
  const publicJob = (await call(jobDetailsHandler, { query: { id: jobId } })).body.job;
  assert.equal(publicJob.vacancy, 10);
  assert.deepEqual(publicJob.education, ["MBA", "BBA"]);
  assert.equal(publicJob.freshers_allowed, true);
  assert.equal(publicJob.published_date, "2026-09-05");

  async function multipart(email = "applicant@example.test", file = "%PDF-1.7\n" + "fixture".repeat(50), ip = "127.0.0.1") {
    const data = new FormData();
    for (const [key, value] of Object.entries({
      job_id: jobId, full_name: "Test Applicant", email, phone: "01700000000",
      address: "Dhaka", education: "BBA", experience: "Fresh graduate", availability: "Now", consent: "true",
    })) data.set(key, value);
    data.set("cv", new Blob([file], { type: "application/pdf" }), "cv.pdf");
    const request = new Request("http://localhost/api/recruitment/applications", { method: "POST", body: data });
    const buffer = Buffer.from(await request.arrayBuffer());
    const stream = Readable.from([buffer]);
    stream.headers = { "content-type": request.headers.get("content-type"), "content-length": String(buffer.length) };
    stream.method = "POST";
    stream.socket = { remoteAddress: ip };
    const res = { setHeader() {}, status(code) { this.code = code; return this; }, json(body) { this.body = body; } };
    await applyHandler(stream, res);
    return res;
  }

  const submitted = await multipart();
  assert.equal(submitted.code, 201, JSON.stringify(submitted.body));
  assert.equal(uploads[0].options.resource_type, "raw");
  assert.equal(uploads[0].options.type, "authenticated");

  const storedApp = (await db.query("select cv_url from public.recruitment_applications where id = $1", [submitted.body.id])).rows[0];
  assert.equal(storedApp.cv_url.includes("/authenticated/"), true);
  assert.equal(storedApp.cv_url.includes("/s--"), false, "Stored CV reference must not contain a permanent signature");
  await assert.rejects(access(uploads[0].path), /ENOENT/);

  assert.equal((await multipart()).code, 409);
  assert.equal(uploads.length, 1, "Duplicate does not upload a second CV");
  assert.equal((await multipart("invalid@example.test", "MZ" + "fake".repeat(100))).code, 400);

  const query = { id: submitted.body.id };
  const reviewed = await call(reviewHandler, { headers: adminHeaders, query });
  assert.equal(reviewed.body.application.full_name, "Test Applicant");
  assert.equal(reviewed.body.application.recruitment_jobs.title, "Sales Executive");

  const saved = await call(reviewHandler, { method: "PATCH", headers: adminHeaders, query, body: { status: "shortlisted", notes: "Test review" } });
  assert.equal(saved.body.application.status, "shortlisted");
  assert.equal(saved.body.application.recruitment_jobs.title, "Sales Executive");

  assert.equal((await call(cvHandler, { query })).code, 401);
  const cv = await call(cvHandler, { headers: adminHeaders, query });
  assert.equal(cv.code, 200);
  const download = new URL(cv.body.url);
  assert.equal(download.searchParams.get("type"), "authenticated");
  assert.ok(download.searchParams.get("signature"));
  assert.equal(download.searchParams.get("attachment"), "true");
  assert.ok(Number(download.searchParams.get("expires_at")) <= Date.now() / 1000 + 300);

  // Failed insert cleans up CV
  failInsert = true;
  assert.equal((await multipart("failure@example.test")).code, 500);
  assert.equal(destroyed.length, 1, "Failed database insert cleans up its CV");
  failInsert = false;

  // Rate limit check (10 attempts per IP per hour)
  for (let i = 0; i < 10; i++) {
    await db.query("select public.recruitment_take_rate_limit($1)", [
      (await db.query("select bucket from public.recruitment_rate_limits where bucket like 'apply:%' limit 1")).rows[0].bucket,
    ]);
  }
  assert.equal((await multipart("rate@example.test")).code, 429);
  await db.query("delete from public.recruitment_rate_limits");

  const overview = await call(overviewHandler, { headers: adminHeaders });
  assert.equal(overview.body.stats.jobs, 1);
  assert.equal(overview.body.stats.live, 1);
  assert.equal(overview.body.stats.applications, 1);
  assert.equal(overview.body.applications[0].recruitment_jobs.title, "Sales Executive");
  assert.equal((await call(overviewHandler)).code, 401);

  await call(editJobHandler, { method: "PATCH", headers: adminHeaders, query: { id: jobId }, body: { ...job, status: "closed" } });
  assert.equal((await multipart("closed@example.test")).code, 409);
  assert.equal((await call(jobDetailsHandler, { query: { id: jobId } })).code, 404, "Closed details are private");
  assert.equal((await call(openJobsHandler)).body.jobs.length, 0);

  await call(editJobHandler, { method: "DELETE", headers: adminHeaders, query: { id: jobId } });
  assert.equal((await db.query("select count(*)::int as c from public.recruitment_applications")).rows[0].c, 1, "Deleting a job preserves applicant records");
  assert.equal(destroyed.length, 1, "Deleting a job does not destroy applicant CVs");
  assert.equal((await multipart("deleted@example.test")).code, 409);

  const permanentRequest = { method: "DELETE", headers: adminHeaders, query: { id: jobId, permanent: "true" }, body: { confirmation: job.title } };
  assert.equal((await call(editJobHandler, { ...permanentRequest, headers: {} })).code, 401);
  assert.equal((await call(editJobHandler, { ...permanentRequest, body: {} })).code, 400);
  assert.equal((await call(editJobHandler, { ...permanentRequest, body: { confirmation: "wrong" } })).code, 400);

  failDestroy = true;
  const purged = await call(editJobHandler, permanentRequest);
  assert.equal(purged.code, 200);
  assert.equal(purged.body.cleanup.pending, 1);
  assert.equal((await db.query("select count(*)::int as c from public.recruitment_jobs")).rows[0].c, 0);
  assert.equal((await db.query("select count(*)::int as c from public.recruitment_applications")).rows[0].c, 0);
  assert.equal((await db.query("select count(*)::int as c from public.recruitment_cv_deletions")).rows[0].c, 1, "Failed Cloudinary cleanup is retained for retry");

  assert.equal((await call(cleanupHandler, { method: "POST" })).code, 401);
  failDestroy = false;
  assert.equal((await call(cleanupHandler, { method: "POST", headers: adminHeaders })).body.pending, 0);
  assert.equal((await db.query("select count(*)::int as c from public.recruitment_cv_deletions")).rows[0].c, 0);
  assert.ok(destroyed.includes(uploads[0].options.public_id));
  assert.equal((await call(editJobHandler, permanentRequest)).code, 404);

  const publishedByDefault = await call(jobsHandler, { method: "POST", headers: adminHeaders, body: { ...job, status: undefined } });
  assert.equal(publishedByDefault.body.job.status, "published");
  assert.equal((await call(editJobHandler, { method: "DELETE", headers: adminHeaders, query: { id: publishedByDefault.body.job.id, permanent: "true" }, body: { confirmation: job.title } })).code, 409, "A live job cannot be permanently deleted");
  assert.equal((await call(jobsHandler, { method: "POST", headers: adminHeaders, body: { ...job, status: "published", deadline: "2020-01-01" } })).code, 400);

  // Logout invalidates session
  assert.equal((await call(logoutHandler, { method: "POST", headers: adminHeaders })).code, 200);
  assert.equal((await call(sessionHandler, { headers: adminHeaders })).code, 401);
});
