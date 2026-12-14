import { apiHandler, database, requireAdmin } from "../../../../lib/recruitment/server.mjs";
import { validId, validateJob, RequestError, isJobOpen } from "../../../../lib/recruitment/validation.mjs";
import { cleanupCVs, deletionSetupError } from "../../../../lib/recruitment/cv-cleanup.mjs";

const JSONB_FIELDS = new Set([
  "responsibilities",
  "requirements",
  "education",
  "preferred_institutions",
  "experience_industries",
  "skills",
  "benefits",
]);

const UPDATABLE_COLUMNS = [
  "title", "department", "location", "type", "experience", "salary",
  "deadline", "description", "responsibilities", "requirements", "status",
  "vacancy", "age_min", "age_max", "education", "preferred_institutions",
  "experience_industries", "freshers_allowed", "skills", "benefits",
  "workplace", "published_date",
];

export default apiHandler(["PATCH", "DELETE"], async (req, res) => {
  const db = database();
  await requireAdmin(req, db);
  const id = validId(req.query.id);

  if (req.method === "DELETE" && req.query.permanent === "true") {
    if (typeof req.body?.confirmation !== "string") throw new RequestError("Type the job title to confirm permanent deletion.");
    try {
      await db.query("select public.recruitment_permanently_delete_job($1, $2)", [id, req.body.confirmation]);
    } catch (error) {
      if (error?.code === "P0002") throw new RequestError("Job not found.", 404);
      if (error?.code === "23514") throw new RequestError("Only jobs in Trash can be permanently deleted.", 409);
      if (error?.code === "22023") throw new RequestError("Type the exact job title to confirm.");
      throw deletionSetupError(error);
    }
    let cleanup;
    try { cleanup = await cleanupCVs(db); }
    catch { cleanup = { pending: null }; }
    return res.status(200).json({ deleted: true, cleanup });
  }

  const update = req.method === "DELETE" ? { status: "archived" } : validateJob(req.body);
  if (update.status === "published" && !isJobOpen(update)) {
    throw new RequestError("Choose a current or future deadline before publishing.");
  }

  const columns = UPDATABLE_COLUMNS.filter(column => Object.hasOwn(update, column));
  const values = columns.map(column => (JSONB_FIELDS.has(column) ? JSON.stringify(update[column]) : update[column]));
  const assignments = columns.map((column, index) => `${column} = $${index + 1}${JSONB_FIELDS.has(column) ? "::jsonb" : ""}`);
  values.push(id);

  let rows;
  try {
    ({ rows } = await db.query(
      `update public.recruitment_jobs
       set ${assignments.join(", ")}
       where id = $${values.length}
       returning *`,
      values,
    ));
  } catch (error) {
    if (error?.code === "42703") throw new RequestError("Run database/neon-recruitment-setup.sql on your Neon database before saving detailed jobs.", 503);
    throw error;
  }

  if (!rows[0]) throw new RequestError("Job not found.", 404);
  res.status(200).json({ job: rows[0] });
});
