# LM Legal — MVP

A greenfield implementation of the LM Legal Phase 1 pilot, built against the supplied product requirements, UI specifications, page skeletons, and coding standards in [`uploads/`](uploads/).

## What is included

- Member-facing account, membership, practical-task, submission, feedback, progress, and account-privacy flows, including queued data-export request/history/download links and deletion requests. Account privacy paths remain pending database/browser and operator/legal verification. Student work views carry a persistent simulated-work and no-real-client-data notice.
- Six-stage practical workflow, seven-block task authoring, scheduled publication, typed response fields, autosave/final submission, late tracking, task-level marker assignment, assignment-scoped marker queues/access with pseudonymous learner labels, human marking with a server-recorded elapsed review timer, rubric scoring, and controlled model-answer/feedback release.
- Manual EFT orders and proof review, private proof storage adapter, malware-scanning integration, provisional access, and audited verification/rejection.
- Session-based authentication, email verification and password reset, Argon2id password hashes, CSRF checks, PostgreSQL-backed sessions and rate limits, owner-managed staff roles, append-only hash-chained audit events with a scheduled integrity check, and encrypted transactional email outbox.
- Owner bootstrap CLI, membership-plan administration, member/staff directory, privacy-request queue, scheduled reminders, and a production-configuration preflight.
- Registration collects first/last name, degree, year, and institution; required Terms and Privacy consent is version-stamped. Public Privacy, Terms, Cookies, Contact, and pricing pages use responsive navigation and a persistent System/Light/Dark preference. Policy text remains draft pending operator and South African legal review; production registration/order creation remains blocked until approved policy versions are configured.
- Account password change and reset revoke existing and pending MFA sessions, write audit events, and queue a security notification. Integration assertions cover successful/invalid password changes and reset session revocation; they require the disposable PostgreSQL test database to run.
- Vite/React/TypeScript frontend, Express API, PostgreSQL schema intended for Neon, Cloudflare Pages deployment workflow preparation, private ClamAV gateway, GitHub Actions CI, and Dependabot configuration.

Tutoring, events, career hub, and automated/AI feedback are intentionally outside this MVP.

## Technology and intended providers

- **Frontend:** React, TypeScript, Vite.
- **API:** Express/TypeScript server with same-origin `/api` calls. Cloudflare API hosting and routing are not implemented yet.
- **Database and sessions:** PostgreSQL through `DATABASE_URL`, intended for Neon. Live Neon configuration has not been verified.
- **Payment proofs:** private Supabase Storage and a private authenticated ClamAV gateway remain in use while storage migration is deferred.
- **Email:** encrypted PostgreSQL outbox and SMTP templates/worker, intended for Brevo.

The repository does not contain configured provider credentials. Neon, Cloudflare, GitHub environment protections, Brevo, SMTP delivery, private bucket/scanner, and live production behavior must be configured and tested by the deployment owner. The Cloudflare Pages workflow remains gated until an API is deployed at the same origin. See [`docs/deployment.md`](docs/deployment.md) for current deployment status and launch gates. Environment variable names and local defaults are in [`.env.example`](.env.example).

## Requirements

- Node.js **22.x recommended** for local development and GitHub Actions. Cloudflare Pages builds the static frontend; the API hosting runtime is still to be selected and verified.
- npm shipped with the selected Node version. The lockfile supports `npm ci`; `package.json` explicitly approves the reviewed `argon2` and `esbuild` install scripts required for the native password-hashing/build dependencies.
- PostgreSQL for running the API, migrations, and integration tests.

## Local setup

```sh
npm ci
cp .env.example .env
```

Set `DATABASE_URL` to a local development PostgreSQL database and set `SESSION_SECRET` (at least 32 characters) plus `EMAIL_TOKEN_ENCRYPTION_KEY` (32 random bytes encoded as 64 hex characters). Apply the schema:

```sh
npm run db:migrate
```

### Important: the frontend preview is not the full MVP

`npm run dev` starts **only the Vite frontend**. It is a UI preview, not a working full-stack app by itself. The MVP also needs the Express API, a migrated PostgreSQL database, and configured provider services. In local development, keep both processes running in separate terminals:

```sh
# Terminal 1 — API (requires DATABASE_URL and SESSION_SECRET in .env)
npm run dev:api

# Terminal 2 — frontend; proxies /api to the API on port 3001
npm run dev
```

Before starting them, configure a PostgreSQL database and run `npm run db:migrate`. Use Neon for production and a dedicated disposable database for tests. Payment proof review, outgoing email, and scanning also need their respective external services/configuration; without those, those flows intentionally fail closed or remain unavailable. `npm run build` builds the frontend bundle only and does not launch the API or provision services. Cloudflare Pages deployment is prepared but gated until the same-origin API runtime and routes are ready.

The email worker is separate from the API and frontend. To run it locally, configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `EMAIL_FROM`, and `PUBLIC_APP_URL` in `.env` (see [`.env.example`](.env.example)), then start it in another terminal:

```sh
npm run dev:email
```

It polls and sends queued transactional email; it does not create SMTP credentials or send a test email on its own. Without valid SMTP configuration, delivery will fail. Local filesystem proof storage is development-only; production requires the configured private storage and scanner services. Do not put real member, payment, or banking data in local/demo environments.

## First Owner and demo data

Create the first production Owner only from a trusted machine, using the one-time CLI documented in the deployment guide:

```sh
npm run bootstrap:owner
```

It requires a restricted `DATABASE_URL` and secure `BOOTSTRAP_OWNER_NAME`, `BOOTSTRAP_OWNER_EMAIL`, and `BOOTSTRAP_OWNER_PASSWORD` inputs. It refuses if an Owner already exists. Never expose these values in shell history or a committed file. In PowerShell, set the name and email with `$env:BOOTSTRAP_OWNER_NAME = '...'` and `$env:BOOTSTRAP_OWNER_EMAIL = '...'`; enter the password securely using the PowerShell example in [`docs/deployment.md`](docs/deployment.md), then run the command and clear the temporary environment values. The demo seed is for non-production use only:

```sh
npm run seed:demo
```

The npm script sets the explicit demo-only flag portably on Windows PowerShell, Command Prompt, macOS, and Linux. It still refuses to run with `NODE_ENV=production`. The seed creates or refreshes three local accounts and prints a newly generated password for each **once**; rerunning it rotates all three passwords. Default logins are `musa@example.test` (MEMBER), `admin@example.test` (ADMIN), and `thandi.marker@example.test` (MARKER). Use the passwords printed by the command. To keep stable local identities, set optional `DEMO_MEMBER_EMAIL`, `DEMO_ADMIN_EMAIL`, and `DEMO_MARKER_EMAIL` in `.env` before seeding. The seed publishes a sample labour task and assigns the marker; sign in as the member and submit the task to put it in the marker's queue. Seed data is disposable and must never be used in production.

## Checks and build

```sh
npm run check                 # frontend and API TypeScript checks
npm test                      # unit tests
npm run build                 # production frontend build
npm audit --audit-level=high  # dependency audit
npm run preflight:production  # checks production environment settings; does not print values
```

`npm run test:integration` runs a destructive API/database integration suite: it truncates the schema in its target database. For a local `.env.test` workflow, copy `.env.test.example`, set its local disposable `DATABASE_URL`, run `npm run prepare:test-env` to generate valid secrets, then use `npm run db:migrate:test` and `npm run test:integration:test`; these commands load the ignored `.env.test` file. Follow the safe [ZIP test guide](docs/ZIP_TEST_GUIDE.md) for step-by-step local PostgreSQL setup, secret generation, migration, test, and cleanup. It requires `NODE_ENV=test`, a database name with a distinct `test` segment (for example `lm_legal_test`), and a local database host by default. For a verified remote disposable test database only, additionally set `ALLOW_REMOTE_TEST_DATABASE=YES`. Use only an empty, disposable database; never point it at a shared or production database. The user has reported a successful Windows run of the disposable PostgreSQL migrations and API integration suite; this is not a production-database or deployment verification.

## CI

[`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs on pull requests and pushes to `main`/`master`. It installs from the lockfile, audits dependencies, type-checks, runs unit tests, applies the schema to an ephemeral PostgreSQL 16 service, runs API integration tests, builds the frontend, and performs a secret scan. Protect the default branch and require the CI check before merging. CI uses disposable test data and does not require production provider secrets.

## Current readiness

Latest local checks after the deployment preparation: TypeScript checks, 95 unit tests, production frontend build, and `npm audit --audit-level=high` (0 vulnerabilities). The API integration suite requires a disposable PostgreSQL service; no local PostgreSQL service was listening during this pass, so the GitHub Actions run must confirm migrations and integration tests. The user also reports S15 is complete and registration verification email delivery works. Production preflight remains fail-closed without deployment configuration (database/session/app URL, encryption and cron secrets, SMTP, Supabase/private storage and malware scanner, bank instructions, and approved legal-document versions). Live production services, private storage/scanner, production cookies/pooling, and operational backup/restore are not verified. Formal privacy/retention and accessibility/security review, incident-response readiness, visual route acceptance, and reliable production email-worker operation remain launch gates. Do not use real member or payment data until the deployment gates in [`docs/deployment.md`](docs/deployment.md) have been completed.

## Handy project paths

- `src/` — React application and views.
- `server/` — API, email worker, bootstrap, policies, and tests.
- `migrations/` — PostgreSQL schema migration.
- `scanner/` — private ClamAV gateway container.
- `docs/deployment.md` — provider setup, deployment, operational guidance, and launch gates.
- `uploads/` — supplied product requirements and UI/coding references.
