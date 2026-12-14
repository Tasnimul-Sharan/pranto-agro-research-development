# Pranto Agro Recruitment Setup (NeonDB)

Recruitment data and administrator authentication run on **Neon PostgreSQL** (`@neondatabase/serverless`) with private CV storage in **Cloudinary**.

## 1. Environment variables

Use `.env.example` as the reference. Add these four settings to `.env.local` (and your hosting provider's environment settings):

```dotenv
DATABASE_URL=postgresql://USER:PASSWORD@HOST/DATABASE?sslmode=require&channel_binding=require
CLOUDINARY_CLOUD_NAME=YOUR_CLOUD_NAME
CLOUDINARY_API_KEY=YOUR_API_KEY
CLOUDINARY_API_SECRET=YOUR_API_SECRET
```

- `DATABASE_URL`: Neon PostgreSQL connection string (pooler or direct). `@neondatabase/serverless` connects over HTTPS/WSS so it works both locally and on Vercel serverless functions.
- Never expose `DATABASE_URL` or Cloudinary secrets with a `NEXT_PUBLIC_` prefix or commit `.env.local`.
- No unsigned Cloudinary upload preset is needed. The server uploads authenticated `raw` assets to `recruitment/cvs`.

## 2. Create or update the database schema

Run the repeatable setup script against `DATABASE_URL`:

```sh
npm run db:setup
```

This executes `database/neon-recruitment-setup.sql`, which creates and maintains:
- `public.recruitment_admins` (admin email + `scrypt` password hash)
- `public.recruitment_admin_sessions` (SHA-256 hashed session tokens with 7-day expiry)
- `public.recruitment_jobs` and `public.recruitment_open_jobs` view (deadlines evaluated in `Asia/Dhaka` timezone)
- `public.recruitment_applications` (one application per email per job, open-job trigger)
- `public.recruitment_rate_limits` and `public.recruitment_take_rate_limit(bucket_key)`
- `public.recruitment_cv_deletions` and `public.recruitment_permanently_delete_job(target_id, confirmation)`

## 3. Create or update an admin account

Use the built-in CLI script to create an admin user or reset a password (passwords must be at least 12 characters; existing sessions for that admin are automatically revoked):

```sh
npm run admin:set-password -- admin@prantoardi.com "YOUR_STRONG_PASSWORD_12+_CHARS"
```

Repeat for any additional authorized staff. To revoke access, remove the user's row from `public.recruitment_admins` (cascading deletes immediately invalidate all active sessions).

Signed-in staff can also change their password from the dashboard header (**Change password**), which verifies their current password and revokes other active sessions.

## 4. Run and use

Use Node.js 22 or newer:

```sh
npm install --legacy-peer-deps
npm run dev
```

- `/admin/login`: sign in with an admin account stored in `public.recruitment_admins` (sets an `HttpOnly`, `SameSite=Lax` session cookie).
- `/admin`: administration dashboard with Overview, Jobs, Applications, and Trash.
- `/career-opportunities` and `/career-opportunities/[id]`: public open positions.
- Accepted CVs: PDF, DOC, DOCX up to 3 MB, validated by magic bytes on the server, stored privately in Cloudinary, and served via 5-minute signed download URLs.

## 5. Automated verification

```sh
npm run test:recruitment
npm run build
npm run test:recruitment
```

The recruitment test suite runs end-to-end against an in-memory PostgreSQL database (`@electric-sql/pglite`) with zero live provider calls, and verifies the Next.js serverless file trace after `npm run build`.
