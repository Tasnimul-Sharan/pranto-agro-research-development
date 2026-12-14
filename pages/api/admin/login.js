import { apiHandler, createAdminSession, database, limitApplications } from "../../../lib/recruitment/server.mjs";
import { setSessionCookie, verifyPassword } from "../../../lib/recruitment/auth.mjs";
import { RequestError } from "../../../lib/recruitment/validation.mjs";

export default apiHandler(["POST"], async (req, res) => {
  const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const password = typeof req.body?.password === "string" ? req.body.password : "";
  if (!email || !password) throw new RequestError("Enter your email address and password.");
  const db = database();
  await limitApplications(req, db, "admin-login");
  const { rows } = await db.query(
    "select id, email, password_hash from public.recruitment_admins where email = $1 limit 1",
    [email],
  );
  const admin = rows[0];
  if (!admin || !(await verifyPassword(password, admin.password_hash))) {
    throw new RequestError("Invalid email or password.", 401);
  }
  const token = await createAdminSession(db, admin.id);
  setSessionCookie(req, res, token);
  res.status(200).json({ user: { id: admin.id, email: admin.email } });
});
