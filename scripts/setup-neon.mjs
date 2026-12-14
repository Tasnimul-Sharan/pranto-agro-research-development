import { readFile } from "node:fs/promises";
import { Client, neonConfig } from "@neondatabase/serverless";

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
if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is not set. Add it to .env.local or your environment.");
  process.exit(1);
}

neonConfig.webSocketConstructor = WebSocket;
const sql = await readFile(new URL("../database/neon-recruitment-setup.sql", import.meta.url), "utf8");
const client = new Client({ connectionString: process.env.DATABASE_URL });
await client.connect();
try {
  await client.query(sql);
  console.log("NeonDB recruitment schema applied successfully.");
} finally {
  await client.end();
}
