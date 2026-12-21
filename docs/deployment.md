# Deployment guide

## Current status

The chosen database is Supabase Postgres. The static frontend target is Cloudflare Pages. See `docs/database-supabase.md` for the database steps and `docs/hosting-cloudflare.md` for the runtime options. GitHub Actions now runs quality checks, has a protected manual production migration workflow, and includes a Cloudflare Pages deployment job after successful CI.

**The complete application is not ready to deploy yet.** The frontend sends same origin requests to `/api`, while the current API is an Express server and has not been deployed or adapted to Cloudflare. Do not set `CLOUDFLARE_API_READY=true` until a compatible API is available on the same origin and the end to end checks below pass. A static deployment without the API will not support sign in or application workflows.

Private file storage is settled on Supabase Storage, in the same project as the database, behind the authenticated malware scanner. Payment proofs, rubrics and matter documents all live in one private bucket and are served only through API routes that check access. See `docs/storage-supabase.md` for bucket setup and `npm run storage:doctor` for the end to end check. Do not disable that bucket or remove its credentials.

## GitHub configuration

Protect the default branch and require the `quality` job to pass before merging. Configure a GitHub Environment named `production` with required reviewers and deployment branch restrictions. Use environment secrets for credentials, never repository files or frontend variables.

### Database migrations

Add `PRODUCTION_DATABASE_URL` as a secret in the protected `production` environment. It must be the direct Supabase Postgres connection URL with `sslmode=verify-full`. The workflow refuses any host outside the approved providers, and finishes by running the database doctor, which reports the schema state and whether the connecting role can read the tables. The workflow checks the hostname without printing the URL, then uses verified TLS and runs the numbered SQL files under `migrations/`.

To apply migrations, manually run the `Production database migrations` workflow and enter `APPLY` when prompted. Confirm a recoverable database backup exists and review pending migration SQL before approval. This workflow does not run automatically on pushes. It does not migrate existing data from another database.

### Cloudflare Pages frontend

Configure these values:

- Environment secret `CLOUDFLARE_API_TOKEN` with only the required Pages deployment permissions.
- Environment secret `CLOUDFLARE_ACCOUNT_ID`.
- Repository variable `CLOUDFLARE_PAGES_PROJECT` with the existing Pages project name.
- Repository variable `CLOUDFLARE_API_READY=true` only after the API is deployed and reachable at the frontend origin.

The Pages job uses the build artifact from the successful CI quality job. It deploys only from `main`. Until the API is ready, leave the readiness variable unset or set it to `false`.

### CI database

The quality job provisions an ephemeral local PostgreSQL 16 service, applies migrations, and runs API integration tests against that disposable database. It does not require hosted database credentials, Cloudflare credentials, storage credentials, mail credentials, or real account data. Never change its `DATABASE_URL` to a production database. The integration suite truncates tables and is destructive.

GitHub secret scanning and push protection should also be enabled in repository settings. The Gitleaks workflow check is an additional control, not a replacement for repository level protection.

The chosen runtime is Cloudflare Containers: the existing Express image behind a Worker on one hostname, with Supabase Postgres and Supabase Storage. The ordered setup, the compatibility problems and the list of what is and is not verified are in [`docs/deploy-cloudflare-containers.md`](deploy-cloudflare-containers.md). Nothing is deployed yet and `CLOUDFLARE_API_READY` stays unset until the API answers `/api/health` on the real hostname.

Before enabling Cloudflare Pages deployment for users, select and implement a supported backend runtime and route `/api/*` to it on the same origin. The present server uses Express, PostgreSQL sessions through `connect-pg-simple`, the Node `pg` driver, SMTP delivery, and Node networking and filesystem APIs. Validate each dependency in the chosen Cloudflare architecture rather than assuming Node server compatibility.

The API must connect to Supabase using TLS certificate verification. Connect as the role that owns the tables, because row level security is enabled on every table and there are no policies. The server side `DATABASE_URL` must never be included in the frontend bundle. Confirm database connection limits and pool size for the selected runtime. Test session persistence, cookies, CSRF, rate limiting, file uploads, scanner calls, email delivery, webhook authentication, and scheduled maintenance from the actual deployed runtime.

Scheduled task reminders and audit integrity checks currently have API routes. Configure equivalent authenticated Cloudflare scheduled triggers only after those routes are deployed. Keep `CRON_SECRET` server side and monitor failures. The email outbox worker also needs a reliable runtime; it must not depend on a short lived request process to run continuously.

## Private files and malware scanning

Keep Supabase Storage buckets private. Never expose service credentials in frontend code or `VITE_` variables. The API must authorize each file view and download. Payment proof accepts PDF, JPEG, or PNG up to 4 MB. Matter and rubric documents accept PDF or DOCX up to 8 MB. The API verifies file content, scans before storage, and fails closed when scanning is missing, unavailable, timed out, or reports an infected file.

Use a private authenticated ClamAV gateway configured by `MALWARE_SCAN_URL` and `MALWARE_SCAN_TOKEN`. Do not send payment or legal documents to a public scanning service. Local filesystem storage and direct ClamAV TCP mode are for development only, not Cloudflare production.

## Server side configuration

Use `.env.example` as the variable name reference. Typical runtime settings include:

- `NODE_ENV=production`
- `DATABASE_URL` for Supabase Postgres, with certificate validation enabled
- `SESSION_SECRET` with at least 32 random characters
- `EMAIL_TOKEN_ENCRYPTION_KEY` and `MFA_SECRET_ENCRYPTION_KEY`, each 32 random bytes encoded as 64 hexadecimal characters
- `PUBLIC_APP_URL` set to the canonical HTTPS origin
- SMTP settings and `SUPPORT_EMAIL`
- Current private storage and malware scanning settings
- `CRON_SECRET`
- Bank payment instructions and approved legal policy version settings

Never paste secrets into issues, logs, source control, or chat. Do not put server secrets in `VITE_` variables. The production preflight should be run with the intended server configuration before launch. It reports missing setting names without printing values.

`npm run preflight:production` also enforces the Supabase and Cloudflare specifics: `DATABASE_URL` must carry `sslmode=verify-full`, `SUPABASE_URL` must name the same project as `DATABASE_URL`, `MALWARE_SCAN_URL` must use the `/internal/scan` path when it points at the application host, and no two of the five secret values may be identical. `npm run check:env` keeps `.env.example` and the Worker forwarding list aligned with the code.

## Owner bootstrap and operations

Create the initial Owner account only from a trusted administrative environment with a restricted database connection. Use `npm run bootstrap:owner` and supply the owner name, email, and password through secure environment input. The command refuses to create another Owner after one exists. Do not include bootstrap credentials in CI or shell history.

Before production use, establish tested database backups and restore procedures. The free Supabase plan has no automated backups and pauses after a week of inactivity, so both need an explicit answer, session and encryption key backups, retention rules, incident response contacts, monitoring and alerting, and a process to revoke credentials. Review and approve the legal notices before enabling production registration.

## Verification checklist

1. CI passes type checking, all unit tests, vulnerability audit, migrations, API integration tests, secret scanning, and production frontend build.
2. Production migrations have been reviewed and `npm run db:doctor` passes against that database and applied through the protected workflow. Verify schema version and run a non destructive health check.
3. The API is available on the Cloudflare application origin. Verify `/api/health`, login, logout, email verification, password reset, MFA for staff, and role specific routes.
4. Exercise negative RBAC cases using synthetic accounts: anonymous requests, suspended accounts, Member attempting staff APIs, Marker attempting an unassigned task, cross account object identifiers, stale sessions, and expired entitlements.
5. Test CSRF rejection, session invalidation after password or role changes, rate limits, scanner outage behavior, malformed uploads, unauthorized file downloads, webhook authentication, and request size limits.
6. Verify payment proof review, private storage, released feedback and rubric downloads, contact mail delivery, export and deletion paths, audit log integrity, and scheduled job authentication.
7. Confirm Cloudflare cache rules never cache authenticated API responses or private downloads. Confirm cookies are Secure, HttpOnly, and SameSite appropriate for the production origin.
8. Use only synthetic staging data until the complete path has been exercised and operational recovery has been tested.

Local checks passing is not production certification. No live Cloudflare, Supabase, storage, mail, scanner, backup, or restore verification is implied by this guide.
