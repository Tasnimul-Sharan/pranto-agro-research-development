import { apiHandler, database, requireAdmin, revokeOtherAdminSessions } from "../../../lib/recruitment/server.mjs";
import { getSessionToken, hashPassword, verifyPassword } from "../../../lib/recruitment/auth.mjs";
import { RequestError } from "../../../lib/recruitment/validation.mjs";

export default apiHandler(["POST"], async (req, res) => {
  const db = database();
  const user = await requireAdmin(req, db);
  const { currentPassword, newPassword, confirmPassword } = req.body || {};
  if (typeof currentPassword !== "string" || !currentPassword) {
    throw new RequestError("Enter your current password.");
  }
  if (typeof newPassword !== "string" || newPassword.length < 12) {
    throw new RequestError("Use at least 12 characters for the new password.");
  }
  if (newPassword !== confirmPassword) {
    throw new RequestError("New passwords do not match.");
  }
  if (newPassword === currentPassword) {
    throw new RequestError("Choose a different new password.");
  }
  const { rows } = await db.query(
    "select password_hash from public.recruitment_admins where id = $1 limit 1",
    [user.id],
  );
  const currentHash = rows[0]?.password_hash;
  if (!currentHash || !(await verifyPassword(currentPassword, currentHash))) {
    throw new RequestError("Current password could not be verified. Check it and try again.", 400);
  }
  const nextHash = await hashPassword(newPassword);
  await db.query("update public.recruitment_admins set password_hash = $1 where id = $2", [nextHash, user.id]);
  await revokeOtherAdminSessions(db, user.id, getSessionToken(req));
  res.status(200).json({ ok: true });
});
