<div align="center">

# LM Legal

### Practical legal learning, built around realistic matters and considered feedback

A full stack learning platform for legal students and their markers. The product combines practical matter work, structured submissions, human marking, membership access, and careful account security.

</div>

## About the project

LM Legal is an MVP for a South African legal learning pilot. Members work through practical matters, save structured responses, submit work, and receive feedback from assigned markers. Administrators manage tasks, membership, staff, payments, cohorts, and privacy requests.

The product is designed to support learning through practice. It is not a law firm, legal advice service, or substitute for professional legal advice. Demo data is fictional and must not be used for real client matters.

## Product capabilities

### Practical learning

* Six stage matter workflow with structured member responses
* Task authoring with seven configurable content blocks
* Scheduled task publication and opening dates
* Draft saving, final submission, late tracking, and progress views
* Task and cohort marker assignment
* Assignment scoped marking queues with pseudonymous learner labels
* Human feedback, rubric scores, review timing, and controlled release of feedback and model answers
* Private task documents and reusable or completed rubrics, subject to file scanning and release rules

### Membership and payments

* Membership plan selection followed by a separate checkout step
* Manual bank transfer orders and payment proof review
* Provisional access, audited payment decisions, and member notifications
* Card payments are not connected to a payment gateway and are not available

### Accounts and administration

* Member accounts, profile settings, password changes, exports, and deletion requests
* Email verification, password reset, staff invitations, and role management
* Roles for Member, Marker, Admin, and Owner
* Staff multi factor authentication with recovery codes
* Cohort management, task administration, member access controls, payment review, and privacy request handling
* Append only hash chained audit events with an integrity check

### Public information and communication

* Responsive public pages for Privacy, Terms, Cookies, Contact, and pricing
* System, Light, and Dark appearance preferences
* Contact messages are routed to the support email configured by the operator
* Transactional email is queued in PostgreSQL and sent by a separate worker
* Production policy documents remain blocked until approved versions are configured

## Technology stack

### User interface
React, TypeScript, and Vite build the browser application and production assets.

### API
Express and TypeScript provide authentication, task, membership, payment, and account endpoints.

### Database
PostgreSQL with the `pg` driver stores application records, audit events, rate limits, and sessions. Supabase Postgres is the intended hosted database provider. The code accepts a server side `DATABASE_URL`, and local use with a Supabase connection string has been reported to work.

### Authentication and security
Express sessions, a PostgreSQL session store, and Argon2id support account security. Zod validates API request data. Helmet, CSRF tokens, persistent rate limits, and staff multi factor authentication protect sensitive operations.

### Email
An encrypted PostgreSQL outbox and Nodemailer SMTP support queued account and product notifications.

### Private files and scanning
Supabase Storage holds payment proofs, matter documents, and rubric files in a private bucket beside the database. A private ClamAV gateway scans permitted uploads before storage. Uploads fail closed if scanning is unavailable.

### Hosting and automation
The hosting shape is decided and scaffolded: a Cloudflare Worker serves the built site and forwards `/api/*` to the Express server in a container, with Supabase for the database and private files. The code exists and type checks, but nothing has been deployed and no container has run on Cloudflare. GitHub Actions runs checks, migrations, tests, image builds, dependency auditing, and secret scanning.
The system uses a server side PostgreSQL connection. The browser does not connect directly to Supabase. Database credentials and other service secrets must never be exposed through frontend build variables.

## Hosting status

The runtime is chosen, not proven. `Dockerfile.api`, `worker/index.ts` and `wrangler.jsonc` exist, `wrangler deploy --dry-run` accepts the configuration, and the compiled server has been booted locally. Three things are still unverified: an actual container start on Cloudflare, outbound SMTP on port 587 from that container, and the ClamAV scanner under Cloudflare's memory limits. The API has never served `/api` on a public hostname, so `CLOUDFLARE_API_READY` stays unset. Hosting the static interface alone will not make sign in or data backed features work.

The application connects to PostgreSQL through `DATABASE_URL`. Local use with a Supabase connection string has been reported to work. The production migration workflow is separate from the application runtime and uses the protected `PRODUCTION_DATABASE_URL` secret. Review the deployment guide before configuring any production environment.

Private file storage runs on Supabase Storage as well, so the database and the private buckets live in one project with one set of credentials. Payment proofs, rubrics and matter documents sit in a private bucket and are served only through authenticated API routes. Storage is scanned before every write and refuses uploads when scanning is unavailable.

See [Deployment guide](docs/deployment.md), the [Cloudflare Containers setup](docs/deploy-cloudflare-containers.md) and [Security and deployment audit](SECURITY_RBAC_DEPLOYMENT_AUDIT.md) for current readiness, outstanding work, and operational safeguards.

## Requirements

* Node.js version 22 is recommended for local development and GitHub Actions. The `.nvmrc` and `.node-version` files both pin 22
* npm
* PostgreSQL for the API, migrations, and integration tests
* A working C++ build toolchain on Windows. The native `argon2` module compiles from source when no matching prebuilt binary is available, so a newer Node.js release or an ARM device may need the Desktop development with C++ workload and a Windows SDK. See [Local install troubleshooting](docs/local-install-troubleshooting.md)

## Local setup

Install the locked dependencies and copy the example configuration:

```sh
npm ci
cp .env.example .env
```

If `npm ci` fails while building `argon2` on Windows, the C++ build toolchain is incomplete or no prebuilt binary matches your Node.js version or chip architecture. [Local install troubleshooting](docs/local-install-troubleshooting.md) lists the confirmations and fixes. Do not skip the error or replace the password hashing library to work around it.

Set `DATABASE_URL` to a development database. Set `SESSION_SECRET` to a random value of at least 32 characters. Set `EMAIL_TOKEN_ENCRYPTION_KEY` to 32 random bytes represented by 64 hexadecimal characters. The API also requires a valid database connection before it can start.

Apply the database schema:

```sh
npm run db:migrate
```

Start the API and interface in separate terminal windows:

```sh
npm run dev:api
```

```sh
npm run dev
```

The Vite development server forwards `/api` requests to the local API on port 3001. Running the interface alone gives a visual preview and does not provide a working full stack application.

The email worker is a separate process. Configure the SMTP settings, `EMAIL_FROM`, and `PUBLIC_APP_URL` in `.env`, then run:

```sh
npm run dev:email
```

Without valid SMTP settings, queued email will not be delivered. The API only queues mail in PostgreSQL, so the worker must stay running for anything to arrive. If delivery stops, run `npm run email:doctor` for configuration, outbox, and SMTP checks, and see [Email troubleshooting](docs/email-troubleshooting.md). Payment proof, matter document, and rubric uploads require the malware scanner and private storage configuration. Incomplete storage or scanning configuration intentionally prevents uploads.

## Owner setup and demo accounts

Create the first production Owner only from a trusted administrative environment. Use the one time command below with a restricted database connection and secure environment input for the Owner name, email, and password:

```sh
npm run bootstrap:owner
```

The command refuses to create an Owner if one already exists. Never put bootstrap credentials in source control or shell history. The [Deployment guide](docs/deployment.md) includes secure shell examples.

Demo data is for local development only. Set `NODE_ENV` to a non production value and run:

```sh
npm run seed:demo
```

The command creates or refreshes a sample Member, Marker, Admin, and labour matter. It prints newly generated passwords once. Running it again rotates those passwords. Optional `DEMO_MEMBER_EMAIL`, `DEMO_MARKER_EMAIL`, and `DEMO_ADMIN_EMAIL` settings can set the demo identities before seeding. Never run the demo seeder against production or with real member data.

## Quality checks

Run the local checks with:

```sh
npm run check
npm test
npm run build
npm audit
```

The integration suite connects to PostgreSQL and truncates its target database. Use only a fresh, disposable test database with a distinct test name. Never point the suite at production or a shared database. The GitHub Actions quality workflow provisions its own temporary PostgreSQL service, applies all migrations, and runs the API integration suite.

Email delivery checks are:

```sh
npm run email:doctor
npm run email:doctor -- --send you@example.com
```

The first command reports configuration presence, outbox state, and an SMTP connection test. The second also sends one direct test message. Neither prints secret values. See [Email troubleshooting](docs/email-troubleshooting.md).

The production configuration check is:

```sh
npm run preflight:production
```

It reports setting names only and does not print secret values. It is a configuration check, not proof that external services are reachable or correctly configured.

## Repository map

### `src/`
React application, pages, shared interface components, and client API helpers.

### `server/`
Express API, authentication, payment routes, email worker, bootstrap tools, and tests.

### `migrations/`
Versioned PostgreSQL schema changes.

### `scanner/`
Private ClamAV gateway configuration and container files.

### `.github/workflows/`
Continuous integration, database migration, and staged hosting workflows.

### `docs/`
Deployment guide, test guide, and operational documentation.

### `uploads/`
Supplied product requirements, interface specifications, and reference material.

### `.env.example`
Every variable the server and the Worker read, grouped by area, with notes on which ones are Cloudflare Worker secrets, which are plain Worker vars, and which are local only. It contains no production credentials. `npm run check:env` fails when the file and the code drift apart, including when a variable the API container needs is missing from the Worker's forwarding list.
## Deployment and security

Before serving real member or payment data, complete the hosted API design, configure Supabase and protected GitHub environments, verify migrations and backups, test role permissions, and confirm email, private storage, scanning, scheduled work, and monitoring in staging.

Never commit `.env` files, database connection strings, session secrets, mail credentials, scanning tokens, or production account data. Keep the database URL on the server side. Use a separate development database and synthetic accounts for testing.

The deployment guide describes known provider settings and launch checks. The audit document records work completed and issues that remain open. Local test success does not certify a live deployment.

## Project scope

Tutoring, events, career services, automated marking, and AI feedback are outside the current MVP scope.
