import { readFile } from "node:fs/promises";
import { neon } from "@neondatabase/serverless";
import { hashPassword } from "../lib/recruitment/auth.mjs";

async function loadEnvLocal() {
  try {
    const content = await readFile(new URL("../.env.local", import.meta.url), "utf8");
    for (const line of content.split(/\r?\n/)) {
      const match = line.match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
      if (match && !process.env[match[1]]) process.env[match[1]] = match[2].trim();
    }
  } catch {  }
}

await loadEnvLocal();
const [, , rawEmail, password] = process.argv;
const email = rawEmail?.trim().toLowerCase();

if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !password || password.length < 12) {
  console.error("Usage: npm run admin:set-password -- <email> <password-at-least-12-chars>");
  process.exit(1);
}
if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is not set. Add it to .env.local or your environment.");
  process.exit(1);
}

const passwordHash = await hashPassword(password);
const sql = neon(process.env.DATABASE_URL, { fullResults: true });
const { rows } = await sql.query(
  `insert into public.recruitment_admins (email, password_hash)
   values ($1, $2)
   on conflict (email) do update set password_hash = excluded.password_hash
   returning id, email`,
  [email, passwordHash],
);
await sql.query("delete from public.recruitment_admin_sessions where admin_id = $1", [rows[0].id]);
console.log(`Admin account ready: ${rows[0].email} (${rows[0].id})`);
