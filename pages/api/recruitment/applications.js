import { randomUUID } from "node:crypto";
import { apiHandler, database, mediaStore, limitApplications } from "../../../lib/recruitment/server.mjs";
import { validateApplication, isJobOpen, RequestError, MAX_CV_BYTES } from "../../../lib/recruitment/validation.mjs";
import { parseApplication, validateCv, cleanTemporaryFiles } from "../../../lib/recruitment/upload.mjs";

export const config = { api: { bodyParser: false } };

export default apiHandler(["POST"], async (req, res) => {
  if (!req.headers["content-type"]?.startsWith("multipart/form-data")) throw new RequestError("Submit the application form with your CV.");
  if (Number(req.headers["content-length"]) > MAX_CV_BYTES + 64 * 1024) throw new RequestError("Your CV must be 3 MB or smaller.", 413);
  const db = database();
  const media = mediaStore();
  await limitApplications(req, db);
  const temporaryFiles = [];
  let uploadedId;
  let saved = false;
  try {
    const { input, cv } = await parseApplication(req, temporaryFiles);
    const application = validateApplication(input);
    const extension = await validateCv(cv);
    const jobResult = await db.query(
      "select id, status, deadline from public.recruitment_jobs where id = $1 limit 1",
      [application.job_id],
    );
    if (!isJobOpen(jobResult.rows[0])) throw new RequestError("This position is no longer accepting applications.", 409);
    const duplicateResult = await db.query(
      "select id from public.recruitment_applications where job_id = $1 and email = $2 limit 1",
      [application.job_id, application.email],
    );
    if (duplicateResult.rows[0]) throw new RequestError("An application for this position has already been received with this email.", 409);
    const id = randomUUID();
    uploadedId = `recruitment/cvs/${id}.${extension}`;
    const upload = await media.uploader.upload(cv.filepath, {
      public_id: uploadedId, resource_type: "raw", type: "authenticated", overwrite: false,
    });
    const privateUrl = media.url(upload.public_id, {
      resource_type: "raw", type: "authenticated", secure: true, sign_url: false,
    });
    const cvName = (cv.originalFilename || `cv.${extension}`).replace(/[\x00-\x1f]/g, "").slice(0, 200);
    try {
      await db.query(
        `insert into public.recruitment_applications (
           id, job_id, full_name, email, phone, address, education, experience,
           current_company, expected_salary, availability, portfolio_url,
           cover_letter, consent_at, cv_url, cv_public_id, cv_name, cv_bytes
         ) values (
           $1, $2, $3, $4, $5, $6, $7, $8,
           $9, $10, $11, $12,
           $13, $14, $15, $16, $17, $18
         )`,
        [
          id, application.job_id, application.full_name, application.email,
          application.phone, application.address, application.education, application.experience,
          application.current_company, application.expected_salary, application.availability,
          application.portfolio_url, application.cover_letter, application.consent_at,
          privateUrl, upload.public_id, cvName, cv.size,
        ],
      );
    } catch (error) {
      if (error?.code === "23505") throw new RequestError("An application for this position has already been received with this email.", 409);
      if (error?.code === "P0001") throw new RequestError("This position is no longer accepting applications.", 409);
      throw error;
    }
    saved = true;
    res.status(201).json({ id, message: "Your application has been received successfully." });
  } finally {
    await cleanTemporaryFiles(temporaryFiles);
    if (uploadedId && !saved) {
      try {
        const retained = await db.query(
          "select id from public.recruitment_applications where cv_public_id = $1 limit 1",
          [uploadedId],
        );
        if (!retained.rows[0]) {
          await media.uploader.destroy(uploadedId, { resource_type: "raw", type: "authenticated" }).catch(() => {
            console.error("Recruitment CV cleanup failed; check orphaned authenticated assets.");
          });
        }
      } catch {
        console.error("Recruitment CV cleanup skipped because database status could not be verified.");
      }
    }
  }
});
