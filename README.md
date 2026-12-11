# LM Legal — MVP

A greenfield implementation of the LM Legal Phase 1 pilot, built against the supplied product requirements, UI specifications, page skeletons, and coding standards in [`uploads/`](uploads/).

## What is included

- Member-facing account, membership, practical-task, submission, feedback, progress, and account-privacy flows.
- Six-stage practical workflow, seven-block task authoring, scheduled publication, typed response fields, autosave/final submission, late tracking, human marking, rubric scoring, and controlled model-answer/feedback release.
- Manual EFT orders and proof review, private proof storage adapter, malware-scanning integration, provisional access, and audited verification/rejection.
- Session-based authentication, email verification and password reset, Argon2id password hashes, CSRF checks, PostgreSQL-backed sessions and rate limits, owner-managed staff roles, audit events, and encrypted transactional email outbox.
- Owner bootstrap CLI, membership-plan administration, member/staff directory, privacy-request queue, scheduled reminders, and a production-configuration preflight.
- Vite/React/TypeScript frontend, Express API, PostgreSQL/Supabase schema, Vercel handlers/config, private ClamAV gateway, GitHub Actions CI, and Dependabot configuration.

Tutoring, events, career hub, and automated/AI feedback are intentionally outside this MVP.

## Technology and intended providers

- **Frontend:** React, TypeScript, Vite.
- **API:** Express/TypeScript on Vercel Node functions (`/api`).
- **Database and sessions:** PostgreSQL via Supabase, server-side `pg` connection.
- **Payment proofs:** private Supabase Storage and a private authenticated ClamAV gateway.
- **Email:** encrypted PostgreSQL outbox and SMTP templates/worker, intended for Brevo.

The repository does not contain configured provider credentials. Supabase, Vercel, Brevo, GitHub repository settings, SMTP delivery, private bucket/scanner, and live production behavior must be configured and tested by the deployment owner. See [`docs/deployment.md`](docs/deployment.md) for the detailed setup, operational steps, and launch gates. Environment variable names and local defaults are in [`.env.example`](.env.example).

## Requirements

- Node.js **22.x** (see `.nvmrc` and `package.json` engines).
- npm version shipped with Node 22.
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

Run the API and frontend in separate terminals:

```sh
npm run dev:api
npm run dev
```

The Vite dev server proxies same-origin `/api` calls to the local API on port 3001. The email worker is separate (`npm run dev:email`) and requires SMTP configuration. Local filesystem proof storage is development-only; production requires the configured private storage and scanner services. Do not put real member, payment, or banking data in local/demo environments.

## First Owner and demo data

Create the first production Owner only from a trusted machine, using the one-time CLI documented in the deployment guide:

```sh
npm run bootstrap:owner
```

It requires a restricted `DATABASE_URL` and secure `BOOTSTRAP_OWNER_NAME`, `BOOTSTRAP_OWNER_EMAIL`, and `BOOTSTRAP_OWNER_PASSWORD` inputs. It refuses if an Owner already exists. Never expose these values in shell history or a committed file. The demo seed is for non-production use only:

```sh
SEED_DEMO_DATA=true npm run seed:demo
```

## Checks and build

```sh
npm run check                 # frontend, API, and Vercel TypeScript checks
npm test                      # unit tests
npm run build                 # production frontend build
npm audit --audit-level=high  # dependency audit
npm run preflight:production  # checks production environment settings; does not print values
```

`npm run test:integration` runs a destructive API/database integration suite: it truncates the schema in its target database. It refuses to run unless `NODE_ENV=test` and the database name contains a distinct `test` segment (for example `lm_legal_test`). Use only an empty, disposable database; never point it at a shared or production database. PostgreSQL integration tests were not run as part of the latest local validation because no local server was available.

## CI

[`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs on pull requests and pushes to `main`/`master`. It installs from the lockfile, audits dependencies, type-checks, runs unit tests, applies the schema to an ephemeral PostgreSQL 16 service, runs API integration tests, builds the frontend, and performs a secret scan. Protect the default branch and require the CI check before merging. CI uses disposable test data and does not require production provider secrets.

## Current readiness

Latest local checks passed: TypeScript checks, 13 unit tests, production frontend build, and `npm audit --audit-level=high` (0 vulnerabilities). The PostgreSQL integration suite, live Supabase/Vercel/Brevo, SMTP delivery, private storage/scanner, production cookies/pooling, and operational backup/restore have **not** been verified here. MFA, formal privacy/retention and accessibility/security review, incident-response readiness, and reliable email-worker operations remain launch gates. Do not use real member or payment data until the deployment gates in [`docs/deployment.md`](docs/deployment.md) have been completed.

## Handy project paths

- `src/` — React application and views.
- `server/` — API, email worker, bootstrap, policies, and tests.
- `api/` — Vercel Node function entrypoints.
- `supabase/migrations/` — PostgreSQL schema migration.
- `scanner/` — private ClamAV gateway container.
- `docs/deployment.md` — provider setup, deployment, operational guidance, and launch gates.
- `uploads/` — supplied product requirements and UI/coding references.
