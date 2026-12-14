import { apiHandler, database, revokeAdminSession } from "../../../lib/recruitment/server.mjs";
import { clearSessionCookie, getSessionToken } from "../../../lib/recruitment/auth.mjs";

export default apiHandler(["POST"], async (req, res) => {
  const token = getSessionToken(req);
  if (token) {
    try { await revokeAdminSession(database(), token); }
    catch {  }
  }
  clearSessionCookie(req, res);
  res.status(200).json({ ok: true });
});
