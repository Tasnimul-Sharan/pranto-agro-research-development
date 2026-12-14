import { apiHandler, database, requireAdmin, pagination } from "../../../../lib/recruitment/server.mjs";
import { validateJob, isJobOpen, RequestError, JOB_STATUSES } from "../../../../lib/recruitment/validation.mjs";

const JSONB_FIELDS = new Set([
  "responsibilities",
  "requirements",
  "education",
  "preferred_institutions",
  "experience_industries",
  "skills",
  "benefits",
]);

const JOB_COLUMNS = [
  "title", "department", "location", "type", "experience", "salary",
  "deadline", "description", "responsibilities", "requirements", "status",
  "vacancy", "age_min", "age_max", "education", "preferred_institutions",
  "experience_industries", "freshers_allowed", "skills", "benefits",
  "workplace", "published_date", "created_by",
];

export default apiHandler(["GET", "POST"], async (req, res) => {
  const db = database();
  const user = await requireAdmin(req, db);
  if (req.method === "POST") {
    const job = validateJob({ ...req.body, status: req.body?.status || "published" });
    if (job.status === "published" && !isJobOpen(job)) throw new RequestError("Choose a current or future deadline before publishing.");
    const record = { ...job, created_by: user.id };
    const columns = JOB_COLUMNS.filter(column => Object.hasOwn(record, column));
    const values = columns.map(column => (JSONB_FIELDS.has(column) ? JSON.stringify(record[column]) : record[column]));
    const placeholders = columns.map((column, index) => `$${index + 1}${JSONB_FIELDS.has(column) ? "::jsonb" : ""}`);
    let rows;
    try {
      ({ rows } = await db.query(
        `insert into public.recruitment_jobs (${columns.join(", ")})
         values (${placeholders.join(", ")})
         returning *`,
        values,
      ));
    } catch (error) {
      if (error?.code === "42703") throw new RequestError("Run database/neon-recruitment-setup.sql on your Neon database before saving detailed jobs.", 503);
      throw error;
    }
    return res.status(201).json({ job: rows[0] });
  }

  const { page, limit, offset } = pagination(req.query);
  const conditions = [];
  const params = [];

  if (req.query.trash === "true") {
    conditions.push("status = 'archived'");
  } else {
    conditions.push("status <> 'archived'");
    if (req.query.status) {
      if (!JOB_STATUSES.includes(req.query.status) || req.query.status === "archived") throw new RequestError("Invalid job status.");
      params.push(req.query.status);
      conditions.push(`status = $${params.length}`);
    }
  }

  const search = typeof req.query.search === "string" ? req.query.search.trim().slice(0, 160) : "";
  if (search) {
    params.push(`%${search.replace(/[%_\\]/g, "\\$&")}%`);
    conditions.push(`title ilike $${params.length} escape '\\'`);
  }

  const where = conditions.length ? `where ${conditions.join(" and ")}` : "";
  const countResult = await db.query(`select count(*)::int as count from public.recruitment_jobs ${where}`, params);
  const listParams = [...params, limit, offset];
  const listResult = await db.query(
    `select * from public.recruitment_jobs ${where}
     order by created_at desc
     limit $${params.length + 1} offset $${params.length + 2}`,
    listParams,
  );

  let cleanupPending = 0;
  let deletionSetupRequired = false;
  if (req.query.trash === "true") {
    try {
      const cleanup = await db.query("select count(*)::int as count from public.recruitment_cv_deletions");
      cleanupPending = cleanup.rows[0]?.count ?? 0;
    } catch (error) {
      if (error?.code === "42P01") deletionSetupRequired = true;
      else throw error;
    }
  }

  res.status(200).json({
    jobs: listResult.rows,
    total: countResult.rows[0]?.count ?? 0,
    page,
    cleanupPending,
    deletionSetupRequired,
  });
});
