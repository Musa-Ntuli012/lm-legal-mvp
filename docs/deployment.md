# Deployment setup: Supabase, Vercel, Brevo, and GitHub

This app uses **Express + PostgreSQL** behind same-origin `/api` routes. Supabase is the database and private proof-storage provider; Vercel serves the Vite SPA and Node serverless functions; Brevo supplies SMTP delivery. All application tables have RLS enabled and no client-facing Supabase policies; the app uses only a private server database connection, not the Supabase anon key. The Supabase service-role key, database URL, session secret, email encryption key, SMTP credentials, and scanner token are server-only secrets.

## 1. Supabase

1. Create a Supabase project. Choose a region suitable for your users and data-residency commitments.
2. In **Project Settings → Database**, copy the connection string for the **Transaction pooler** for Vercel runtime (`DATABASE_URL`). Use the pooler hostname, port, username, password, and database shown for your project. Encode special characters in the password as URL-encoded characters. If your provider requires TLS without exposing a CA certificate, set `DATABASE_SSL=require`; otherwise keep certificate verification enabled and validate the pooler's TLS settings.
3. Apply the schema from a trusted machine with the cross-platform Node migration runner (this also records the applied version):

   ```sh
   npm run db:migrate
   ```

   Put the migration connection string in `.env` as `DATABASE_URL` (or set `$env:DATABASE_URL = '...'` in PowerShell). The runner applies all pending, versioned SQL files transactionally, records each applied file in `schema_migrations`, serializes concurrent runs with a PostgreSQL advisory lock, and does not require `psql`, so it also works on Windows. Use the same runner in every environment; do not reapply SQL manually after a version has been recorded. For migrations, use the direct database connection where available. Do not run schema DDL from a Vercel function. The migration is `supabase/migrations/202612110001_initial_schema.sql`.
4. Create a **private** Supabase Storage bucket named `payment-proofs`, with a 4 MB maximum object size. Keep it private and do not add public read policies. The API accesses it with the service-role key only.
5. In **Project Settings → API**, copy the project URL and the `service_role` secret. Put these only in Vercel server environment variables. Never use the service-role key in frontend code or a `VITE_` variable.
6. Keep database network access and database credentials restricted. Backups and PITR depend on the Supabase plan; enable and test them before any real member data is stored.
7. Bootstrap the first production OWNER from a trusted machine over the restricted database connection. This command refuses to create an owner if one already exists and does not expose an owner-creation web endpoint. Load the password from a secure secret manager or prompt securely; never put it in shell history, CI, or a committed file:

   ```sh
   export DATABASE_URL='restricted-migration-connection'
   export BOOTSTRAP_OWNER_NAME='LM Legal Owner'
   export BOOTSTRAP_OWNER_EMAIL='owner@your-domain'
   read -s BOOTSTRAP_OWNER_PASSWORD; export BOOTSTRAP_OWNER_PASSWORD
   npm run bootstrap:owner
   unset BOOTSTRAP_OWNER_PASSWORD
   ```

   PowerShell 5.1 alternative (type the password into a hidden secure prompt; the database URL can be loaded from `.env` or set in the current shell):

   ```powershell
   $env:BOOTSTRAP_OWNER_NAME = 'LM Legal Owner'
   $env:BOOTSTRAP_OWNER_EMAIL = 'owner@your-domain'
   $secure = Read-Host 'Owner password' -AsSecureString
   $ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
   try {
     $env:BOOTSTRAP_OWNER_PASSWORD = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr)
     npm run bootstrap:owner
   } finally {
     [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr)
     Remove-Item Env:BOOTSTRAP_OWNER_PASSWORD -ErrorAction SilentlyContinue
     Remove-Item Env:BOOTSTRAP_OWNER_NAME, Env:BOOTSTRAP_OWNER_EMAIL -ErrorAction SilentlyContinue
     $secure.Dispose()
   }
   ```

   Confirm the owner can sign in and then remove the temporary environment values. Bootstrap is disabled once any OWNER exists.

Runtime connections use `pg` with a small per-function pool (`PG_POOL_MAX=2` by default). Sessions and per-action login, registration, token, password-reset, and proof-upload rate-limit counters are stored in migrated PostgreSQL tables; rate limiting does not rely on per-instance memory. Authenticated sessions have an 8-hour absolute lifetime; staff sessions also expire after 30 minutes of inactivity, even though the browser cookie is refreshed during active use. Admins can assign active, verified Marker accounts to each task; Marker queues, task details, submission lists, and marking writes are all scoped to those assignments. Admin/Owner roles retain oversight access. Expired rate-limit buckets are pruned by the scheduled maintenance request. Do not point Vercel at a local Supabase address.

## 2. Vercel

1. Push this repository to GitHub, then import it into Vercel. The checked-in `vercel.json` configures the Vite build and SPA fallback. `/api` and `/api/*` are served by the Express functions in `api/index.ts` and `api/[...path].ts`.
2. Set the project Node.js version to **22.x**. Keep the default build command `npm run build` and output directory `dist`.
3. Add these variables separately for **Development**, **Preview**, and **Production** as appropriate:

   - `NODE_ENV=production` for Preview and Production
   - `DATABASE_URL` = Supabase transaction-pooler connection string
   - `PG_POOL_MAX=2`
   - `SESSION_SECRET` = at least 32 random characters, unique per environment (`openssl rand -base64 48`)
   - `PUBLIC_APP_URL` = the canonical HTTPS URL for this environment
   - `EMAIL_TOKEN_ENCRYPTION_KEY` = 32 random bytes as 64 hex characters (`openssl rand -hex 32`); keep it stable for the lifetime of queued email messages
   - `MFA_SECRET_ENCRYPTION_KEY` = a separate 32-byte hex key for encrypting staff TOTP seeds. Store and back it up securely; rotation requires a planned MFA-secret re-encryption procedure.
   - `SMTP_HOST=smtp-relay.brevo.com`, `SMTP_PORT=587`, `SMTP_SECURE=false`, `SMTP_USER`, `SMTP_PASSWORD`, `EMAIL_FROM`
   - `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `PAYMENT_PROOF_BUCKET=payment-proofs`, and `PAYMENT_STORAGE_PROVIDER=supabase`
   - `MALWARE_SCAN_URL` and `MALWARE_SCAN_TOKEN` for the private scanner service (see section 5)
   - `CRON_SECRET` = a strong random bearer secret for the scheduled reminder endpoint (set the same Vercel Cron secret so scheduled calls send `Authorization: Bearer <secret>`)
   - `BANK_ACCOUNT_NAME`, `BANK_NAME`, `BANK_ACCOUNT_NUMBER`, `BANK_BRANCH_CODE`, `BANK_ACCOUNT_TYPE`
   - `LEGAL_DOCUMENTS_APPROVED=true`, `TERMS_VERSION`, and `PRIVACY_VERSION` only after an authorised South African legal adviser and Information Officer approve the exact published text. The app blocks production registration while approval is false or versions remain marked as draft.

   Do not define `VITE_` variables for any secret. Frontend variables are embedded in the browser bundle.
4. Set the custom domain and TLS in Vercel, set `PUBLIC_APP_URL` to that HTTPS origin, redeploy, then test `/login`, `/api/health`, and the browser Network panel. Vercel Preview deployments need their own `PUBLIC_APP_URL` if you want verification/reset links to return to the Preview deployment.
5. Add a Vercel project build that can import the Node API function and test a Preview deployment before Production. Do not expose actual member records in Preview.
6. Before pointing the production domain at the app, run `npm run preflight:production` from a trusted environment holding the intended production configuration. It reports missing/unsafe setting names only and never prints secret values.

The current local filesystem proof adapter is for development only. Vercel's filesystem is ephemeral; production must use the Supabase private Storage adapter and the private malware scanner. A proof upload intentionally fails closed when scanning or storage is not configured.

### Staff MFA operations

In production, Marker, Admin, and Owner sign-ins must complete TOTP MFA setup or verification before the API grants an authenticated staff session. Setup and login challenges expire after 10 minutes; MFA setup, confirmation, and login verification share a persistent limit of five requests per client IP per 15-minute window. TOTP seeds are encrypted at rest with `MFA_SECRET_ENCRYPTION_KEY`; recovery codes are shown once at setup and only their keyed hashes are stored. Staff must store recovery codes in an approved password manager or equivalent secure location. A recovery code is consumed on successful use.

Before launch, test setup, sign-out/sign-in verification, invalid and expired challenges, recovery-code single use, and staff reset using test accounts. An Owner can reset MFA for a Marker or Admin via the owner-only `/api/admin/members/:id/mfa/reset` endpoint; this invalidates that staff member's sessions and requires MFA enrollment at their next login. Record the reset in the security incident/access log and verify the staff member's identity through a separate trusted channel. Do not reset the Owner account through this endpoint. Back up the MFA encryption key separately from the database; losing it makes enrolled authenticator seeds unrecoverable and requires staff MFA resets.

## 3. Brevo SMTP

1. Verify the sending domain in Brevo and publish its requested SPF/DKIM DNS records. Set a monitored sender such as `LM Legal <no-reply@your-domain>` as `EMAIL_FROM`.
2. Create a Brevo SMTP key in the Brevo SMTP settings. `SMTP_USER` is the SMTP login shown by Brevo; `SMTP_PASSWORD` is the generated SMTP key. Do not substitute a Brevo API key unless you deliberately implement the API transport.
3. Use host `smtp-relay.brevo.com`, port `587`, and STARTTLS (`SMTP_SECURE=false`). The transport upgrades to TLS; port 465 would instead use `SMTP_SECURE=true`.
4. Configure the same variables for the Vercel API and the outbox worker. The worker is a long-running process and should **not** be run as an infinite loop inside a Vercel serverless function. It requeues sends stuck in `SENDING` for over ten minutes; SMTP delivery is at-least-once, so a crash after SMTP acceptance but before the `SENT` update can produce a duplicate. Deploy it as a scheduled/always-on worker (or convert it to a scheduled batch) with the same Supabase database and Brevo credentials. `vercel.json` schedules `/api/cron/task-reminders` hourly and `/api/cron/audit-integrity` daily at 10:00 UTC; configure Vercel Cron with `CRON_SECRET` so scheduled requests are authenticated. The reminder endpoint queues one deduplicated reminder per eligible member/task when its deadline is 47–49 hours away; it does not send email directly. The email worker rechecks task, submission, account, entitlement and account-level reminder preference immediately before delivery and refreshes the due date/progress data. Audit events are hash-chained and append-only at the database trigger layer; the daily check verifies the full chain and returns HTTP 503 plus a security log if integrity fails. Route/cron logs must be monitored and alerts configured in the hosting platform.
5. Run a controlled SMTP acceptance pass using only an inbox owned by the operator (or the provider's sandbox), synthetic account data, and a non-production database. Start the API and the separate email worker with that environment's SMTP settings. Trigger registration verification, password reset, password-change notice, feedback-ready notice, and a queued data-export notice; verify the message arrives, sender/domain authentication is valid, links use that environment's canonical HTTPS URL, and the templates render correctly on desktop/mobile and in plain text. Confirm each corresponding `email_outbox` row moves from `PENDING` to `SENT` and records `sent_at`; never query or paste encrypted payloads, tokens, credentials, or real member data into tickets. In a sandbox only, test a temporary rejected recipient/provider failure: confirm retry scheduling and eventual `FAILED` after five attempts, then restore delivery and verify a new message succeeds. Check spam placement, bounce/complaint handling, and provider-side logs. Record provider, environment, test date, template names, message IDs (if non-sensitive), and pass/fail without recording message bodies or secrets. Do not mark S15 operationally accepted until an operator has recorded this evidence.

## 4. Email templates

Email is rendered server-side with inline CSS and plain-text alternatives. Templates must remain readable without remote assets, use the canonical URL, escape user-provided values, include the purpose and expiry, and avoid exposing credentials or account-existence information. Add an explicit template and integration test before queueing a new notification type.

## 5. Private proof scanning and storage

Payment proof contains financial/personal information. The Vercel function validates PDF/JPEG/PNG signatures, enforces a 4 MB cap, and calls a scanner **before** storing the file. Task level reusable rubrics and submission specific completed rubrics use the same private storage and malware scanner controls. They accept PDF and DOCX files up to 8 MB, and remain available only through authenticated, authorization checked download routes after the member's feedback is released. Do not send proof to a public malware-scanning service. Deploy a private, authenticated ClamAV gateway close to the API; it should accept a raw upload over HTTPS, stream it to ClamAV, retain no request body, and return `{ "clean": true }` only after a clean scan. The API sends `Authorization: Bearer <MALWARE_SCAN_TOKEN>` and fails closed on a timeout, non-2xx response, malformed response, or infected file. Restrict the scanner network route and rotate the shared token.

Proofs go to the private Supabase bucket. The API stores only the opaque object key and metadata in Postgres. The review endpoint checks staff role, logs access, and returns an attachment rather than a public URL. Configure retention and deletion with the Information Officer before production.

## 6. GitHub Actions

`.github/workflows/ci.yml` runs on pull requests and pushes to `main`/`master`: clean install from `package-lock.json`, npm audit, TypeScript checks, unit tests, migration against an ephemeral Postgres 16 service, API integration tests, and production build. Dependabot is enabled for npm and GitHub Actions. Protect `main`: require the CI check, review changes touching auth/payments/PII, and disallow force pushes. Configure GitHub secret scanning / push protection in repository settings too; workflow scanning is an extra check, not a substitute.

CI uses throwaway local Postgres values and does not need Supabase, Vercel, Brevo, banking, or malware-scanner secrets. Never put production secrets in Actions variables for this test suite.

## 7. Local development

```sh
cp .env.example .env
# Fill local Postgres and email-token encryption variables
npm ci
npm run db:migrate
npm run dev:api
npm run dev
```

The Vite dev server proxies `/api` to port 3001. To test SMTP delivery, run `npm run dev:email` with a local/dev Brevo configuration. The API requires a reachable Postgres database. For integration tests, create a separate empty database such as `lm_legal_test`, apply the migration, then run the suite. PowerShell example:

```powershell
$env:DATABASE_URL = 'postgresql://postgres:password@localhost:5432/lm_legal_test'
npm run db:migrate
npm run test:integration
Remove-Item Env:DATABASE_URL
```

`npm run test:integration` sets `NODE_ENV=test` portably and is destructive: it truncates its target test schema. It requires the database name to contain a distinct `test` segment and, by default, a local host. For a verified remote disposable test database only, additionally set `ALLOW_REMOTE_TEST_DATABASE=YES`. Use only an empty, disposable database, never a shared or production database. For local proof upload, run an authenticated ClamAV daemon and configure `CLAMD_HOST`, `CLAMD_PORT`, and an external private `PAYMENT_PROOF_DIR`; this filesystem mode is not a production Vercel setup.

## 8. Known deployment gate

Before using actual member or payment data, deploy and exercise the Supabase private bucket and authenticated ClamAV gateway, run the outbox worker reliably with Brevo credentials, exercise the admin payment queue and proof-download/review flow, test against the selected Supabase pooler and Vercel runtime (including function/request limits), verify session cookie behavior on the canonical domain, and have security/privacy review the retention, POPIA, backup, access-control, and incident-response setup. This repository contains setup scaffolding; it is not a production launch certification.

## Brevo inbound proof mailbox (E08)

- Apply `supabase/migrations/202612110012_proof_email_tracking.sql`, `supabase/migrations/202612110013_brevo_inbound_payment_proofs.sql`, and `supabase/migrations/202612110014_brevo_email_bounces.sql` before deploying the payment API/UI, inbound route and delivery-event handler.
- Set `BREVO_INBOUND_WEBHOOK_TOKEN` to a long random secret in the API deployment and set the same value as the custom header `x-brevo-webhook-token` when creating Brevo's `inbound` webhook for `inboundEmailProcessed`. Do not put the token in a webhook URL or logs.
- Configure Brevo inbound parsing on a receiving subdomain distinct from the transactional sending domain (for example, `reply.example.co.za`). Publish the Brevo-provided MX records (priorities 10 and 20) and route the proof inbox address to `/api/webhooks/brevo/inbound`. Keep the owner-managed organization setting `proof_email` aligned to the inbound address.
- Brevo inbound parsing posts a JSON `items` array. The app validates the custom header, recipient, message ID, sender, subject, attachment metadata and spam score; message IDs are idempotent. An unambiguous order-reference match plus at least one attachment and acceptable score marks the order `PROOF_RECEIVED` without granting provisional entitlement. The member remains without access until an administrator verifies the payment. A11 lists inbound messages, match state and attachment names; staff must inspect the original email/attachments in the secured proof mailbox before approving payment. Unmatched or suspicious messages are retained for manual triage and do not update an order.
- Create a separate transactional webhook for `hardBounce`, `softBounce`, `blocked`, `invalid`, and `delivered`, using the same custom authentication header and URL `/api/webhooks/brevo/email-events`. SMTP message IDs are stored against outbox rows; bounce events set the member's M03 delivery warning, while a later delivered event clears it. Deduplicate provider callbacks and monitor Brevo logs; the app never stores inbound message bodies or attachment contents.
- For better separation, set `BREVO_EMAIL_EVENTS_TOKEN` and configure the outbound Brevo webhook with `x-brevo-email-events-token`; if unset, the inbound webhook token/header is reused.

## Submission receipt preference (E12)

- Apply `supabase/migrations/202612110015_submission_receipt_preference.sql` after the previous preference migrations. Existing accounts default to submission receipts on.
- The member Notifications screen now exposes an account-saved `Submission receipts` toggle. The submission remains in the app regardless of this preference. If `FEEDBACK_TARGET` is set, its value is included in E12; leave it empty until the owner approves a turnaround statement, and the email uses neutral copy rather than inventing a target.
