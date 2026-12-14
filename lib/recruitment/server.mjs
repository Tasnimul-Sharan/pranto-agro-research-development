import { neon, types } from "@neondatabase/serverless";
import { v2 as cloudinary } from "cloudinary";
import { createHmac } from "node:crypto";
import { RequestError } from "./validation.mjs";
import { generateSessionToken, getSessionToken, hashSessionToken } from "./auth.mjs";

types.setTypeParser(1082, value => value);
types.setTypeParser(1184, value => (value ? new Date(value).toISOString() : value));
types.setTypeParser(1114, value => (value ? new Date(`${value}Z`).toISOString() : value));

const GLOBAL_CLIENT_KEY = "__prantoRecruitmentNeonClient";
let testDatabase = null;

export function setDatabaseForTest(db) {
  testDatabase = db;
}

function isInvalidDatabaseConfig(error) {
  return ["28P01", "28000", "3D000"].includes(error?.code) ||
    /password authentication failed|invalid connection string|database .* does not exist/i.test(error?.message || "");
}

function databaseConfigError() {
  return new RequestError("The Neon database connection configuration is invalid. Update DATABASE_URL and restart the server.", 503);
}

export function database() {
  if (testDatabase) return testDatabase;
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new RequestError("Recruitment is not configured yet. Please try again later.", 503);
  const existing = globalThis[GLOBAL_CLIENT_KEY];
  if (existing && existing.connectionString === connectionString) return existing.client;
  const sql = neon(connectionString, { fullResults: true });
  const client = {
    query(text, params = []) {
      return sql.query(text, params);
    },
  };
  globalThis[GLOBAL_CLIENT_KEY] = { connectionString, client };
  return client;
}

export function mediaStore() {
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    throw new RequestError("CV uploads are not configured yet. Please try again later.", 503);
  }
  cloudinary.config({ cloud_name: CLOUDINARY_CLOUD_NAME, api_key: CLOUDINARY_API_KEY, api_secret: CLOUDINARY_API_SECRET, secure: true });
  return cloudinary;
}

export async function createAdminSession(db, adminId) {
  await db.query("delete from public.recruitment_admin_sessions where expires_at <= now()");
  const token = generateSessionToken();
  const tokenHash = hashSessionToken(token);
  await db.query(
    `insert into public.recruitment_admin_sessions (token_hash, admin_id, expires_at)
     values ($1, $2, now() + interval '7 days')`,
    [tokenHash, adminId],
  );
  return token;
}

export async function revokeAdminSession(db, token) {
  if (!token) return;
  await db.query("delete from public.recruitment_admin_sessions where token_hash = $1", [hashSessionToken(token)]);
}

export async function revokeOtherAdminSessions(db, adminId, keepToken) {
  if (keepToken) {
    await db.query(
      "delete from public.recruitment_admin_sessions where admin_id = $1 and token_hash <> $2",
      [adminId, hashSessionToken(keepToken)],
    );
  } else {
    await db.query("delete from public.recruitment_admin_sessions where admin_id = $1", [adminId]);
  }
}

export async function requireAdmin(req, db = database()) {
  const token = getSessionToken(req);
  if (!token) throw new RequestError("Please sign in to continue.", 401);
  let result;
  try {
    result = await db.query(
      `select a.id, a.email
       from public.recruitment_admin_sessions s
       join public.recruitment_admins a on a.id = s.admin_id
       where s.token_hash = $1 and s.expires_at > now()
       limit 1`,
      [hashSessionToken(token)],
    );
  } catch (error) {
    if (isInvalidDatabaseConfig(error)) throw databaseConfigError();
    if (["ECONNREFUSED", "ETIMEDOUT", "ENOTFOUND", "57P01", "57P03", "08001", "08006"].includes(error?.code) ||
        /fetch failed|network|timeout/i.test(error?.message || "")) {
      throw new RequestError("Unable to verify your session right now. Please try again shortly.", 503);
    }
    throw error;
  }
  const user = result.rows?.[0];
  if (!user) throw new RequestError("Your session has expired. Please sign in again.", 401);
  return user;
}

export function apiHandler(methods, handler) {
  return async (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("X-Content-Type-Options", "nosniff");
    if (!methods.includes(req.method)) {
      res.setHeader("Allow", methods.join(", "));
      return res.status(405).json({ error: "Method not allowed." });
    }
    try { await handler(req, res); }
    catch (error) {
      if (isInvalidDatabaseConfig(error)) error = databaseConfigError();
      if (error instanceof RequestError) return res.status(error.status).json({ error: error.message });
      console.error("Recruitment request failed:", error?.code || error?.name || "unknown");
      return res.status(500).json({ error: "We could not complete this request. Please try again." });
    }
  };
}

export async function limitApplications(req, db, scope = "apply") {
  const salt = process.env.RATE_LIMIT_SECRET || process.env.CLOUDINARY_API_SECRET || process.env.DATABASE_URL;
  if (!salt) throw new RequestError("Recruitment is not configured yet. Please try again later.", 503);
  const ip = process.env.VERCEL
    ? String(req.headers["x-vercel-forwarded-for"] || req.socket?.remoteAddress || "unknown").split(",")[0].trim()
    : req.socket?.remoteAddress || "unknown";
  const key = `${scope}:${createHmac("sha256", salt).update(ip).digest("hex")}`;
  const { rows } = await db.query("select public.recruitment_take_rate_limit($1) as allowed", [key]);
  if (!rows[0]?.allowed) throw new RequestError("Too many attempts. Please try again in an hour.", 429);
}

export function pagination(query) {
  const page = Math.max(1, Math.min(100000, Number.parseInt(query.page, 10) || 1));
  return { page, limit: 20, offset: (page - 1) * 20 };
}
