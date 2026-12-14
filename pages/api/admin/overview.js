import { apiHandler, database, requireAdmin } from "../../../lib/recruitment/server.mjs";

export default apiHandler(["GET"], async (req, res) => {
  const db = database();
  await requireAdmin(req, db);
  const [jobsCount, liveCount, appsCount, newAppsCount, recentJobs, recentApps] = await Promise.all([
    db.query("select count(*)::int as count from public.recruitment_jobs where status <> 'archived'"),
    db.query("select count(*)::int as count from public.recruitment_open_jobs"),
    db.query("select count(*)::int as count from public.recruitment_applications"),
    db.query("select count(*)::int as count from public.recruitment_applications where status = 'new'"),
    db.query("select * from public.recruitment_jobs where status <> 'archived' order by created_at desc limit 5"),
    db.query(
      `select a.id, a.full_name, a.status, a.created_at,
              json_build_object('title', j.title) as recruitment_jobs
       from public.recruitment_applications a
       left join public.recruitment_jobs j on j.id = a.job_id
       order by a.created_at desc
       limit 5`,
    ),
  ]);
  res.status(200).json({
    stats: {
      jobs: jobsCount.rows[0].count,
      live: liveCount.rows[0].count,
      applications: appsCount.rows[0].count,
      new: newAppsCount.rows[0].count,
    },
    jobs: recentJobs.rows,
    applications: recentApps.rows,
  });
});
