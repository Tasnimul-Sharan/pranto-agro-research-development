import { apiHandler, database, requireAdmin } from "../../../../../lib/recruitment/server.mjs";
import { validId, APPLICATION_STATUSES, RequestError } from "../../../../../lib/recruitment/validation.mjs";

export default apiHandler(["GET", "PATCH"], async (req, res) => {
  const db = database();
  await requireAdmin(req, db);
  const id = validId(req.query.id);

  if (req.method === "PATCH") {
    if (!APPLICATION_STATUSES.includes(req.body?.status)) throw new RequestError("Invalid application status.");
    if (typeof req.body.notes !== "string" || req.body.notes.length > 10000) throw new RequestError("Notes must be under 10,000 characters.");
    const { rows } = await db.query(
      `with updated as (
         update public.recruitment_applications
         set status = $1, notes = $2
         where id = $3
         returning *
       )
       select u.*, json_build_object('title', j.title) as recruitment_jobs
       from updated u
       left join public.recruitment_jobs j on j.id = u.job_id`,
      [req.body.status, req.body.notes.trim(), id],
    );
    if (!rows[0]) throw new RequestError("Application not found.", 404);
    return res.status(200).json({ application: rows[0] });
  }

  const { rows } = await db.query(
    `select a.*, json_build_object('title', j.title) as recruitment_jobs
     from public.recruitment_applications a
     left join public.recruitment_jobs j on j.id = a.job_id
     where a.id = $1
     limit 1`,
    [id],
  );
  if (!rows[0]) throw new RequestError("Application not found.", 404);
  res.status(200).json({ application: rows[0] });
});
