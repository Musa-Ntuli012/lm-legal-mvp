# LM Legal MVP ZIP — safe local test guide

This guide runs the source from `lm-legal-mvp.zip` through migrations, API integration tests, unit checks, and a frontend build. It does **not** configure production providers or certify the MVP for launch.

## 1. Unpack and install

1. Save `lm-legal-mvp.zip` to a development machine.
2. Extract it to a new folder, for example `lm-legal-mvp`.
3. Open a terminal in that extracted project folder.
4. Install the supported runtime: Node.js 22.x is recommended (Node 20.19–24 supported), with npm.
5. Install the locked dependencies:

   ```sh
   npm ci
   ```

## 2. Create a disposable PostgreSQL test database

The API integration suite **truncates data in its target database**. Never point it at a production, shared, or valuable database.

Create a fresh local database whose name has a distinct `test` segment. Example using `psql`:

```sh
createdb -h localhost -U postgres lm_legal_test
```

If `createdb` is unavailable, connect to your local PostgreSQL instance and run:

```sql
CREATE DATABASE lm_legal_test;
```

Use the connection string for that database in the next step. The integration test guard requires `NODE_ENV=test`, a local database host by default, and a database name containing `test`. It refuses remote databases unless an additional override is explicitly set; do not use that override for ordinary testing.

## 3. Set test-only values once in a separate env file

The ZIP includes `.env.test.example`. Copy it to `.env.test` and set `DATABASE_URL` to your disposable local test database. The real `.env.test` file is git-ignored; never commit or send it.

macOS/Linux:

```sh
cp .env.test.example .env.test
# Edit DATABASE_URL if your local PostgreSQL credentials differ from the example.
npm run prepare:test-env
```

PowerShell:

```powershell
Copy-Item .env.test.example .env.test
# Edit DATABASE_URL in .env.test if your local PostgreSQL credentials differ.
npm run prepare:test-env
```

`prepare:test-env` verifies that the database URL is local and has a distinct `test` name, then generates fresh 32-byte `SESSION_SECRET` and `EMAIL_TOKEN_ENCRYPTION_KEY` values directly into the ignored `.env.test` file. It does not print the secret values. The migration/test scripts load `.env.test` automatically, so no per-terminal environment exports are needed.

## 4. Apply the migrations

```sh
npm run db:migrate:test
```

Expected: each versioned migration reports `Applied: ...`; if it says already applied, verify that this is the intended fresh test database before continuing.

## 5. Run PostgreSQL API integration tests

```sh
npm run test:integration:test
```

The suite truncates application tables in `lm_legal_test`, seeds temporary test accounts, and exercises API behavior including data-export request limits, download ownership/expiry, admin privacy queue visibility, and deletion-request status transitions. Expected: the integration test reports pass with no failures. It checks the exported file and encrypted email-outbox record; it does not deliver real email.

If anything fails, save the error and failing assertion. Before sharing output, redact usernames/passwords, database URLs, email addresses if real, tokens, and secrets. Do not share the contents of exported personal data.

## 6. Run local quality checks

```sh
npm run check
npm test
npm run build
npm audit --audit-level=high
```

Expected: TypeScript check passes, unit tests pass, Vite production build succeeds, and audit reports no high/critical vulnerabilities. These checks do not replace the PostgreSQL integration test or browser/device testing.

## 7. Optional UI/API preview

A frontend-only preview is not the complete app. To run the API, ensure the local test/development database is migrated, then use two terminals:

```sh
# Terminal 1
npm run dev:api

# Terminal 2
npm run dev
```

The Vite server proxies `/api` to the API on port 3001. The API requires a reachable PostgreSQL instance and `SESSION_SECRET`; email delivery additionally requires the separate worker and SMTP settings. Never use real student or payment data in a local preview.

## 8. Close down and report results

1. Stop both development processes with `Ctrl+C`.
2. Remove temporary environment variables when finished (`unset ...` in macOS/Linux; `Remove-Item Env:NAME` in PowerShell).
3. Keep the test database isolated or drop it when finished (`dropdb -h localhost -U postgres lm_legal_test`, after confirming the database name carefully).
4. Report pass/fail summaries and redacted error messages only. Do not share secret values.

## Important status

The export request and email queue are implemented, but a passing local unit/build run is not enough to close the S15 section. It still needs the disposable-PostgreSQL integration suite, confirmation of actual SMTP delivery in a safe test environment, and browser QA. The larger P0 release gates (approved Information Officer and legal/privacy process, deletion/retention procedure, production operations, security review, and payment/pilot decisions) also remain open.
