import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";

test("Neon PostgreSQL schema enforces admins, sessions, duplicate prevention, deadlines, rate limits and permanent delete", async () => {
  const db = new PGlite();
  try {
    const sql = await readFile(new URL("../../database/neon-recruitment-setup.sql", import.meta.url), "utf8");
    await db.exec(sql);
    await db.exec(sql);

    const admin = (await db.query(
      "insert into public.recruitment_admins(email, password_hash) values ('admin@prantoardi.com', 'scrypt$00$00') returning id, email",
    )).rows[0];
    assert.equal(admin.email, "admin@prantoardi.com");
    await assert.rejects(
      db.query("insert into public.recruitment_admins(email, password_hash) values ('UPPER@prantoardi.com', 'scrypt$00$00')"),
      /check constraint/,
    );

    await db.query(
      "insert into public.recruitment_admin_sessions(token_hash, admin_id, expires_at) values ('tok-hash', $1, now() + interval '1 day')",
      [admin.id],
    );
    assert.equal((await db.query("select count(*)::int as c from public.recruitment_admin_sessions")).rows[0].c, 1);

    const job = (await db.query(
      `insert into public.recruitment_jobs(title,department,location,type,experience,description,status,created_by)
       values ('Test job','Sales','Dhaka','Full-time','1 year','Test','published',$1) returning id`,
      [admin.id],
    )).rows[0];
    assert.equal((await db.query("select * from public.recruitment_open_jobs")).rows.length, 1);

    const insertApp = `insert into public.recruitment_applications(job_id,full_name,email,phone,address,education,experience,availability,consent_at,cv_url,cv_public_id,cv_name,cv_bytes)
      values ($1,'Test Applicant',$2,'01700000000','Dhaka','BBA','Fresh graduate','Now',now(),'https://example.test/private',$3,'cv.pdf',200)`;
    await db.query(insertApp, [job.id, "applicant@example.test", "first"]);
    await assert.rejects(db.query(insertApp, [job.id, "applicant@example.test", "duplicate"]), /unique constraint/);

    await db.query("update public.recruitment_jobs set deadline = (now() at time zone 'Asia/Dhaka')::date - 1 where id = $1", [job.id]);
    assert.equal((await db.query("select * from public.recruitment_open_jobs")).rows.length, 0);
    await assert.rejects(db.query(insertApp, [job.id, "new@example.test", "expired"]), /not accepting/);

    await db.query("update public.recruitment_jobs set deadline = null, status = 'closed' where id = $1", [job.id]);
    await assert.rejects(db.query(insertApp, [job.id, "new@example.test", "closed"]), /not accepting/);
    assert.equal((await db.query("select * from public.recruitment_applications")).rows.length, 1);

    for (let attempt = 1; attempt <= 11; attempt++) {
      const result = await db.query("select public.recruitment_take_rate_limit('test-ip') as allowed");
      assert.equal(result.rows[0].allowed, attempt <= 10);
    }
    await db.exec("update public.recruitment_rate_limits set expires_at = now() - interval '1 second'");
    assert.equal((await db.query("select public.recruitment_take_rate_limit('test-ip') as allowed")).rows[0].allowed, true);

    await assert.rejects(db.query("select public.recruitment_permanently_delete_job($1, 'Test job')", [job.id]), /Only jobs in Trash/);
    await db.query("update public.recruitment_jobs set status = 'archived' where id = $1", [job.id]);
    await assert.rejects(db.query("select public.recruitment_permanently_delete_job($1, 'wrong')", [job.id]), /exact job title/);
    assert.equal((await db.query("select * from public.recruitment_applications")).rows.length, 1);

    await db.query("select public.recruitment_permanently_delete_job($1, 'Test job')", [job.id]);
    assert.equal((await db.query("select * from public.recruitment_jobs")).rows.length, 0);
    assert.equal((await db.query("select * from public.recruitment_applications")).rows.length, 0);
    assert.equal((await db.query("select public_id from public.recruitment_cv_deletions")).rows[0].public_id, "first");
  } finally { await db.close(); }
});
