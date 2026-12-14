import { mediaStore } from "./server.mjs";
import { RequestError } from "./validation.mjs";

export function deletionSetupError(error) {
  if (["42P01", "42883"].includes(error?.code)) {
    return new RequestError("Permanent deletion needs a database update. Run database/neon-recruitment-setup.sql on your Neon database.", 503);
  }
  return error;
}

export async function cleanupCVs(db) {
  let result;
  try {
    result = await db.query(
      "select public_id from public.recruitment_cv_deletions order by created_at asc limit 20",
    );
  } catch (error) {
    throw deletionSetupError(error);
  }
  let cleaned = 0;
  if (result.rows.length) {
    const media = mediaStore();
    for (const item of result.rows) {
      try {
        const destroyResult = await media.uploader.destroy(item.public_id, { resource_type: "raw", type: "authenticated", invalidate: true });
        if (!["ok", "not found"].includes(destroyResult.result)) continue;
        await db.query("delete from public.recruitment_cv_deletions where public_id = $1", [item.public_id]);
        cleaned++;
      } catch {  }
    }
  }
  const pending = await db.query("select count(*)::int as count from public.recruitment_cv_deletions");
  return { cleaned, pending: pending.rows[0]?.count ?? 0 };
}
