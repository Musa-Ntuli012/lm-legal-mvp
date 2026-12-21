# Hosting on Cloudflare

This document explains how to put this application on Cloudflare with a Supabase PostgreSQL database. It is written to be worked through in order. Nothing here has been executed against a live Cloudflare or Supabase account, so treat the steps as a plan to verify, not as proof that the deployment works.

## 1. What the server needs at runtime

The API is a single Node process built with Express 5. These are the parts that decide which Cloudflare product can run it.

| Requirement | Where it is used | Consequence |
| --- | --- | --- |
| Argon2id hashing through the native `argon2` module | Sign up, sign in, invite accept, password change, MFA | Cloudflare Workers cannot load native Node addons. A container can. |
| Outbound SMTP through the `nodemailer` transport | Verification, password reset, invitations, reminders, receipts | Cloudflare blocks port 25 and SMTP over a Worker is unreliable. A container can send normally. |
| `pg` connection pool plus `connect-pg-simple` sessions | Every authenticated request | Works on Workers through Hyperdrive, or directly from a container. |
| Uploads up to 8 MB, scanned before storage | Payment proofs, rubrics, matter documents | Workers can accept the upload, but the scanner must be reachable over HTTPS or TCP. |
| ClamAV gateway image in `scanner/` | Malware scanning | A container image already exists for this. It needs somewhere to run. |
| Continuous outbox worker | Email delivery retries | Needs a long lived process or a scheduled trigger. |
| Cron routes `/api/cron/task-reminders` and `/api/cron/audit-integrity` | Scheduled maintenance | Bearer `CRON_SECRET`, callable from a Cloudflare Cron Trigger. |
| Static React build | Browser client | Same origin as `/api` so cookies and CSRF keep working. |

Two facts shape every option below. The first is that Express itself does run on Workers, through `httpServerHandler` from `cloudflare:node` with the `nodejs_compat` flag and a compatibility date of `2025-09-01` or later. The second is that the native Argon2 module and SMTP are the two dependencies that cannot make that move unchanged.

## 2. Three ways to host it

### Option A. Cloudflare Containers for the API, Worker for the front end, Supabase for data

The existing Node server runs as a container image, unchanged, so Argon2, SMTP, the filesystem scratch space and the scanner all behave as they do locally. A Worker sits in front: it serves the built React files from Workers Assets and forwards `/api/*` to the container, which keeps the browser on one origin.

The scanner image in `scanner/` deploys beside it as a second container, so `MALWARE_SCAN_URL` and `MALWARE_SCAN_TOKEN` point at a private gateway you control.

Scaffolding for this option now exists: `Dockerfile.api`, `worker/index.ts`, `wrangler.jsonc` and an `api-image` CI job, with the ordered setup in [`docs/deploy-cloudflare-containers.md`](deploy-cloudflare-containers.md). Nothing is deployed yet.

This is the shortest honest path. It costs the Workers Paid plan, which starts at 5 US dollars a month and includes container memory, CPU and disk allowances. Containers became generally available in April 2026 and scale to zero when idle, so a low traffic legal training platform will sit inside the included allowance. The trade off is that built in autoscaling for stateless apps is not offered yet, so a cold start of a few seconds is possible after quiet periods.

### Option B. Port the whole API to Workers

Express runs, but four things must change first:

1. Argon2 must move from the native module to a WebAssembly build that produces the same Argon2id hashes with the same cost parameters. The parameters must not be reduced. This is a change to a security critical dependency and needs its own correctness test against existing hashes.
2. `nodemailer` over SMTP must be replaced with the Brevo HTTP API. The outbox table and worker already isolate sending behind one place, so the change is contained, but every template needs a real delivery test.
3. The email outbox worker becomes a Cron Trigger, which sets a floor on retry latency of one minute.
4. Sessions and queries must go through Hyperdrive, with a small pool per isolate.

File storage already uses Supabase over HTTPS, which is fine on Workers. The scanner must be the HTTP gateway, never a raw ClamAV socket.

This is a real port, not a configuration change. It buys you no servers to patch and very low idle cost, at the price of touching password hashing, email delivery and background work all at once.

### Option C. Node host elsewhere, Cloudflare in front

Run the API on any Node host and put Cloudflare DNS and proxy in front. Simplest operationally, but it puts compute outside Cloudflare, which goes against the hosting decision already made.

Recommendation: Option A now, and revisit Option B only if container cost or cold starts become a real problem.

## 3. Database

1. Create a Supabase project in the region closest to where the container will run. Note the region, because Cloudflare containers and the database should not sit on opposite sides of the world.
2. Save the database password. Connect as the `postgres` role that owns the tables, because row level security is enabled on every table with no policies, so any other role would be denied. The reasoning is in `docs/database-supabase.md`.
3. Copy the direct connection string, of the form `postgresql://postgres:PASSWORD@db.PROJECTREF.supabase.co:5432/postgres?sslmode=verify-full`. Use the direct route for the container and for migrations, not the transaction pooler on port 6543.
4. The production preflight requires verified TLS. The URL must carry `sslmode=verify-full`, and `DATABASE_SSL` must not be set to `disable` or `require`.
5. Decide how you will back up. The free plan has no automated backups and pauses a project after a week of inactivity, so either add a scheduled dump and a keep alive request, or use the paid plan.

Keep `DATABASE_URL` server side only. It must never reach the browser bundle or a `VITE_` variable.

## 4. If you choose Workers with Hyperdrive

Hyperdrive is only used when the API runs on Workers. A container connects to the database directly, from either Supabase or Neon.

1. Decide which connection string Hyperdrive will use. On Supabase this is the direct connection string for the `postgres` role.
2. Copy the connection string with the pooling checkbox cleared, of the form `postgres://USER:PASSWORD@HOST/dbname?sslmode=verify-full`.
3. Create the configuration:

```
npx wrangler hyperdrive create lm-legal \
  --connection-string="postgres://postgres:PASSWORD@db.PROJECTREF.supabase.co:5432/postgres?sslmode=verify-full"
```

4. Add the binding to `wrangler.jsonc`:

```jsonc
{
  "compatibility_date": "2026-01-01",
  "compatibility_flags": ["nodejs_compat"],
  "hyperdrive": [{ "binding": "HYPERDRIVE", "id": "<YOUR_HYPERDRIVE_ID>" }]
}
```

5. In the Worker entry, set `DATABASE_URL` from `env.HYPERDRIVE.connectionString` before the app module reads it. The `pg` version must be 8.16.3 or newer, which this project already satisfies.
6. Keep the pool small. Hyperdrive holds the real pool, so the per isolate pool should be one or two connections, matching `PG_POOL_MAX`.

## 5. Secrets and variables

These names come from the production preflight, which refuses to report a pass until each one is present:

`DATABASE_URL`, `SESSION_SECRET`, `PUBLIC_APP_URL`, `EMAIL_TOKEN_ENCRYPTION_KEY`, `MFA_SECRET_ENCRYPTION_KEY`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, `EMAIL_FROM`, `SUPPORT_EMAIL`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `PAYMENT_PROOF_BUCKET`, `MALWARE_SCAN_URL`, `MALWARE_SCAN_TOKEN`, `CRON_SECRET`, `BANK_ACCOUNT_NAME`, `BANK_NAME`, `BANK_ACCOUNT_NUMBER`, `BANK_BRANCH_CODE`, `LEGAL_DOCUMENTS_APPROVED`, `TERMS_VERSION`, `PRIVACY_VERSION`.

Plus `NODE_ENV=production`, `PAYMENT_STORAGE_PROVIDER=supabase`, and `PG_POOL_MAX` sized to the runtime.

Storage settings point at the same Supabase project as the database, with a private bucket, and `MALWARE_SCAN_URL` must be reachable from wherever the API runs. See `docs/storage-supabase.md`. Set secrets with `wrangler secret put NAME` for a Worker, or as container secrets for a container. Never as repository variables and never in the client bundle. Run `npm run preflight:production` with the intended values before launch. It prints names, never values.

## 6. Migrations

Run the numbered SQL files in `migrations/` from a trusted machine or from the existing protected GitHub workflow, using the direct connection string with verified TLS. Finish with `npm run db:doctor`, which reports the schema state and whether the connecting role bypasses row level security. Do not run migrations at container boot or from a Worker request. Apply them before the first deploy of a new image.

## 7. Scheduled work and email

`/api/cron/task-reminders` and `/api/cron/audit-integrity` are already authenticated with `CRON_SECRET`. On Cloudflare, a Cron Trigger in the Worker can call them with that bearer token on a schedule. The email outbox is a separate concern: it needs either a long lived loop inside the container image or a one minute Cron Trigger that drains it. Do not leave it dependent on a request happening to arrive.

## 8. Verification before calling it live

1. `/api/health` responds on the production origin, and the browser and API share that origin.
2. Sign in, sign out, email verification, password reset, staff MFA, and an expired session behave correctly with production cookies.
3. Role checks hold: an anonymous request, a suspended account, a member calling a staff route, a marker opening an unassigned task.
4. CSRF rejection, rate limits, and request size limits behave as they do locally.
5. An upload is refused when the scanner is stopped, and accepted and stored privately when it is running.
6. A payment proof can be reviewed and downloaded, a released rubric can be downloaded by the member, and an unpublished one cannot.
7. Email arrives from the production sender: verification, invitation, receipt, reminder.
8. The audit chain verifies, and both cron routes return success with the bearer token and refusal without it.
9. Backups and restore have been exercised once.

Do not set any readiness flag, and do not invite real users, until these pass against the deployed stack.

## 9. What this document does not claim

No Cloudflare account, Supabase project, domain, or credential was available while writing this, so none of the steps above have been executed. There is no live deployment, no verified container build, no measured cold start, and no end to end test against a hosted database. Local tests passing says nothing about the deployed runtime.
