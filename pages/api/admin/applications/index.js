import { apiHandler, database, requireAdmin, pagination } from "../../../../lib/recruitment/server.mjs";
import { APPLICATION_STATUSES, validId, RequestError } from "../../../../lib/recruitment/validation.mjs";

export default apiHandler(["GET"], async (req, res) => {
  const db = database();
  await requireAdmin(req, db);
  const { page, limit, offset } = pagination(req.query);
  const conditions = [];
  const params = [];

  if (req.query.job_id) {
    params.push(validId(req.query.job_id));
    conditions.push(`a.job_id = $${params.length}`);
  }
  if (req.query.status) {
    if (!APPLICATION_STATUSES.includes(req.query.status)) throw new RequestError("Invalid status.");
    params.push(req.query.status);
    conditions.push(`a.status = $${params.length}`);
  }

  const where = conditions.length ? `where ${conditions.join(" and ")}` : "";
  const countResult = await db.query(`select count(*)::int as count from public.recruitment_applications a ${where}`, params);
  const listResult = await db.query(
    `select a.id, a.full_name, a.email, a.phone, a.status, a.created_at, a.job_id,
            json_build_object('title', j.title) as recruitment_jobs
     from public.recruitment_applications a
     left join public.recruitment_jobs j on j.id = a.job_id
     ${where}
     order by a.created_at desc
     limit $${params.length + 1} offset $${params.length + 2}`,
    [...params, limit, offset],
  );

  res.status(200).json({
    applications: listResult.rows,
    total: countResult.rows[0]?.count ?? 0,
    page,
  });
});
