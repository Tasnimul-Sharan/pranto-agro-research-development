import { apiHandler, database } from "../../../lib/recruitment/server.mjs";

export default apiHandler(["GET"], async (req, res) => {
  const { rows } = await database().query(
    "select * from public.recruitment_open_jobs order by created_at desc",
  );
  res.status(200).json({ jobs: rows });
});
