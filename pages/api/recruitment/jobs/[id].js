import { apiHandler, database } from "../../../../lib/recruitment/server.mjs";
import { RequestError, validId } from "../../../../lib/recruitment/validation.mjs";

export default apiHandler(["GET"], async (req, res) => {
  const { rows } = await database().query(
    "select * from public.recruitment_open_jobs where id = $1 limit 1",
    [validId(req.query.id)],
  );
  if (!rows[0]) throw new RequestError("This position is no longer available.", 404);
  res.status(200).json({ job: rows[0] });
});
