# Deploying on Cloudflare Containers

This is the concrete version of option A in `docs/hosting-cloudflare.md`. Supabase Postgres holds the data, Supabase Storage holds the private files, a Cloudflare Worker serves the built React site and forwards `/api/*` to the Express container, and a second container runs the ClamAV gateway.

Nothing in this document has been deployed. The sandbox this was written in has no Cloudflare account, no Supabase project, and no Docker daemon, so every step below is written to be run by you, and the checks that were run locally are listed separately under "What was verified".

## What was added

| File | Purpose |
| --- | --- |
| `Dockerfile.api` | Builds the API image: compiles `server/` to `dist-server/`, prunes dev dependencies, runs as `node`, port 3001. |
| `tsconfig.server.build.json` | Compiles the server to ESM JavaScript in `dist-server/`, tests excluded. |
| `docker/start.sh` | Container entrypoint. Runs the API in the foreground and the email outbox worker beside it. |
| `worker/index.ts` | The Worker: serves `./dist`, forwards `/api/*` to `ApiContainer`, forwards `/internal/scan` to `ScannerContainer`, runs the two cron routes. |
| `wrangler.jsonc` | Worker, assets, both containers, durable object bindings, migration tag, cron triggers. |
| `tsconfig.worker.json` | Type checks the Worker against `@cloudflare/workers-types`. |
| `.dockerignore` | Keeps `node_modules`, builds, tests and docs out of the image context. |
| CI job `api-image` | Builds the image, proves it refuses to boot without `SESSION_SECRET`, and proves it serves `/api/health` and fails closed when the database is unreachable. |

Scripts added to `package.json`: `build:server`, `deploy:dry`, `deploy`. `npm run check` now also type checks the Worker.

## Why the Worker sits in front

The session cookie is `sameSite: 'lax'` and `secure` in production, and the API validates the `Origin` header. If the front end were on `pages.dev` and the API on `workers.dev`, every login and every write would be a cross origin request and would fail. One hostname, one origin, no CORS.

The Worker also has to set `X-Forwarded-Proto: https`. Express runs with `trust proxy` 1, and without that header `req.secure` is false inside the container, so the `secure` session cookie is issued in a way the browser will not store over HTTPS. That single missing header is the classic way this setup produces a login that "does nothing".

`wrangler.jsonc` sets `assets.run_worker_first` for `/api/*` and `/internal/*`. Without it the static asset layer answers those paths with `index.html` and the Worker never runs.

## Compatibility problems, named

1. **SMTP on port 587 out of a container is not verified.** This is the largest unknown. If Cloudflare blocks outbound 587 the email outbox worker cannot deliver, and the fix is an HTTP email API (Brevo has one) rather than SMTP. Test this before you migrate real users: deploy, then send one invitation and read the worker logs.
2. **ClamAV needs memory.** The signature database resident set is roughly 1 to 1.5 GB, which is why the scanner uses `instance_type: standard-1` and not `basic`. It also takes 60 to 120 seconds to load signatures after a cold start. The gateway answers `503` until `clamd` accepts connections, and `proof-storage.ts` fails closed on that, so a proof uploaded in the first two minutes after a cold start is rejected with `scanner_unavailable` rather than accepted unscanned. `sleepAfter` is 10 minutes for the scanner to keep cold starts rare.
3. **Cold starts.** Both containers sleep (`15m` for the API, `10m` for the scanner). The first request after a sleep waits for the container to start. The front end serves instantly from the asset layer, so the visible symptom is a slow first API call, not a broken page.
4. **Sessions survive restarts** because `connect-pg-simple` keeps them in Postgres, not in container memory. Uploads are streamed through the Worker, so a container restart mid upload fails that upload only.
5. **Images must be `linux/amd64`.** `wrangler deploy` builds with the local Docker daemon. On an Apple Silicon Mac pass `--platform linux/amd64` or set `DOCKER_DEFAULT_PLATFORM=linux/amd64`.
6. **Database connections.** The API talks to `db.<ref>.supabase.co:5432` directly, not the transaction pooler on 6543, with `PG_POOL_MAX=2`. Sessions plus small pools mean a container restart does not exhaust connections.
7. **`wrangler` is not a dependency.** `wrangler` currently drags in transitive advisories that fail the `npm audit --audit-level=high` gate in CI (esbuild, sharp, undici). The scripts call `npx wrangler@4` instead, so the gate keeps working and the deploy tool is still version pinned.
   `@cloudflare/containers` and `@cloudflare/workers-types` stay as dev dependencies for the same reason: they are needed when typing and bundling the Worker, not inside the API image.
8. **`deploy-pages` still exists.** Two front ends on two origins is exactly the split described above. Once the Worker deployment is live, delete the `deploy-pages` job from `.github/workflows/ci.yml` and stop setting `CLOUDFLARE_API_READY` for Pages.

9. **Each image builds from its own folder.** wrangler uses the Dockerfile's directory as the build context, so a path written from the repository root breaks. This actually happened: the first Workers Builds run built the API image and then failed on `COPY scanner/gateway.mjs` inside `scanner/Dockerfile`, because that context is `scanner/`. The file now uses relative paths and `npm run check:docker` verifies every `COPY` and `ADD` source in every Dockerfile against its own directory. CI runs it.
10. **The Worker name must match the connected project.** Workers Builds passes its own Worker name to `wrangler deploy`. When `wrangler.jsonc` said `lm-legal` and the project was `lm-legal-mvp`, Cloudflare overrode the name and said it would open a pull request to fix the mismatch. The config now says `lm-legal-mvp`; keep the two in step if you rename either.

## Setup order

Run these in order. Steps 1 to 3 can be done today without touching Cloudflare.

### 1. Supabase project

1. Create the project. Region: closest to your users outside South Africa, or `eu-central-1` for latency reasons, whichever your plan offers.
2. Save the database password.
3. Build the connection string: `postgresql://postgres:PASSWORD@db.PROJECTREF.supabase.co:5432/postgres?sslmode=verify-full`. URL encode the password.
4. Run `npm run db:migrate` with `DATABASE_URL` set to that string, or run the `Migrate production database` workflow.
5. Run `npm run db:doctor`. Every box must pass. See `docs/database-supabase.md`.

### 2. Supabase Storage

1. Create a private bucket `payment-proofs` with a file size limit of at least 8 MB.
2. Copy the service role key. It stays server side and never reaches the browser.
3. Set `PAYMENT_STORAGE_PROVIDER=supabase`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `PAYMENT_PROOF_BUCKET`.
4. Run `npm run storage:doctor`. It uploads, reads back, checks the checksum, proves the public URL is refused, and deletes the object. See `docs/storage-supabase.md`.

### 3. Environment surfaces

`.env.example` is the full list, grouped by area, and says for each name whether it is a Worker secret, a plain Worker var, or local only. `npm run check:env` keeps that file, the server code and the Worker forwarding list in sync, and CI runs it.

For the deployment itself there is a dedicated file, `.env.cloudflare`, copied from `.env.cloudflare.example`. Every line ends with `# SECRET` or `# VAR`, and `npm run cloudflare:push` reads that marker: secrets are pushed with `wrangler secret put` when you add `--apply`, variables are never pushed and are compared against the committed `vars` block instead. Without `--apply` it only prints the plan, so it is safe to run first. It also refuses to push anything still holding a `REPLACE_ME` placeholder, prints secret lengths instead of values, and fails when a name is marked with the wrong kind.

Pushed with `npx wrangler@4 secret put NAME`, because the value is a credential:

`DATABASE_URL`, `SESSION_SECRET`, `SUPABASE_SERVICE_ROLE_KEY`, `SMTP_USER`, `SMTP_PASSWORD`, `EMAIL_TOKEN_ENCRYPTION_KEY`, `MFA_SECRET_ENCRYPTION_KEY`, `MALWARE_SCAN_TOKEN`, `CRON_SECRET`, `BREVO_INBOUND_WEBHOOK_TOKEN`, `BREVO_EMAIL_EVENTS_TOKEN`

Plain Worker vars, already listed in the `vars` block of `wrangler.jsonc` where they have safe defaults, or left blank there for you to fill in: `SUPABASE_URL`, `NODE_ENV`, `PAYMENT_STORAGE_PROVIDER`, `PAYMENT_PROOF_BUCKET`, `PG_POOL_MAX`, `DATABASE_SSL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `EMAIL_FROM`, `SUPPORT_EMAIL`, `PROOF_EMAIL_ADDRESS`, `FEEDBACK_TARGET`, `EMAIL_WORKER_POLL_MS`, `PUBLIC_APP_URL`, `MALWARE_SCAN_URL`, `COMPANY_NAME`, `COMPANY_ADDRESS`, the five bank detail names, `TERMS_VERSION`, `PRIVACY_VERSION`, `LEGAL_DOCUMENTS_APPROVED`

`SUPABASE_URL` is a variable and not a secret on purpose: it is public project information. Only the service role key is a credential. Never set in the container: `BOOTSTRAP_OWNER_NAME`, `BOOTSTRAP_OWNER_EMAIL`, `BOOTSTRAP_OWNER_PASSWORD`, `SEED_DEMO_DATA`, `ENABLE_DEV_MEMBERSHIP_SIMULATION`, `ALLOW_REMOTE_TEST_DATABASE`, `PAYMENT_PROOF_DIR`, `CLAMD_HOST`, `CLAMD_PORT`. The check script enforces that list, so a name cannot silently vanish from the container.

### 4. Secrets for the Worker

Every name in `CONTAINER_ENV` in `worker/index.ts` is copied from the Worker into the API container. Put the real values in the Worker, not in `wrangler.jsonc`:

```bash
cp .env.cloudflare.example .env.cloudflare   # fill in the values
npm run cloudflare:push                      # prints the plan, changes nothing
npm run cloudflare:push -- --apply           # pushes the SECRET lines
```

That replaces typing `wrangler secret put` seven times. Variables are not pushed, because they belong in `wrangler.jsonc`: when the file and the committed block differ, the script names the variable and both values so you can edit the block.

`MALWARE_SCAN_TOKEN` must be at least 32 characters, because the scanner gateway refuses to start otherwise. Set `MALWARE_SCAN_URL` to `https://YOUR-HOST/internal/scan` once the hostname exists.

### 5. First deploy

```bash
npm ci
npm run build
npm run deploy:dry    # bundles and validates the config, builds neither image
npm run deploy
```

`deploy:dry` needs a Docker daemon for the two images. Without one it stops at "The Docker CLI could not be launched", which is expected.

### 6. Point the domain at the Worker

Uncomment the `routes` block in `wrangler.jsonc`, set your hostname, and deploy again. Then set `PUBLIC_APP_URL` and `MALWARE_SCAN_URL` to the real hostname via `wrangler secret put` and `[vars]`.

### 7. Verify in the deployed environment

1. `curl https://YOUR-HOST/api/health` returns `{"status":"ok","database":"connected"}`.
2. Open the site, sign in, confirm the cookie `lm.sid` is present, `Secure`, `HttpOnly`, `SameSite=Lax`.
3. Upload a payment proof and download it again. Storage goes through the API, never a public URL.
4. Send one invitation and check the email worker logs for a successful SMTP send. This is the port 587 test.
5. Trigger an audit chain check: `curl -H "Authorization: Bearer $CRON_SECRET" https://YOUR-HOST/api/cron/audit-integrity`.
6. Only then set the repository variable `CLOUDFLARE_API_READY` to `true`.

## What was verified here, and what was not

Verified:

- `npm run check` type checks the Worker and the server, and passes.
- `npm run build:server` compiles `server/` to `dist-server/` and passes.
- The compiled output boots: `node dist-server/index.js` with a production environment and an unreachable database listened on its port and answered `/api/health` with `{"error":"internal_error","reference":"..."}` and status 500. That proves the Dockerfile's build and start path runs real code, not just that a file exists.
- `node dist-server/email-worker.js` refuses to start without SMTP configuration and says which variables are missing.
- `wrangler deploy --dry-run` accepted `wrangler.jsonc`: the two durable object bindings, the `v1` migration tag, both container definitions and the cron triggers all parsed and bundled. To get past the image step in a sandbox without Docker the two `image` values were temporarily pointed at a published registry reference, which validates the rest of the configuration.
- `npm audit --audit-level=high` is clean with the added dev dependencies, which is why `wrangler` is called through `npx`.
- `npm run check:env` reports 47 documented variables, 37 forwarded to the container, 11 deliberately container local, with no drift.
- `npm run cloudflare:push` was tested against a filled file. It separated 2 secrets from 11 variables, printed secret lengths rather than values, reported a variable that differed from `wrangler.jsonc`, and refused a name marked with the wrong kind. Nothing was pushed, because there are no Cloudflare credentials here.
- `npm run check:docker` resolves all 10 `COPY` sources across both Dockerfiles against their own directories, and fails when the old `scanner/...` path is put back.
- The production preflight was run against a Supabase shaped environment. It rejects a `DATABASE_URL` without `sslmode=verify-full` (verified that `pg` sets `ssl` to `false` in that case, which means plaintext), a `SUPABASE_URL` from another project, a scan URL on the application host that is not `/internal/scan`, and two secrets holding the same value. Twelve preflight tests pass.

Not verified:

- A real Cloudflare Workers Builds run on 21 December built the API image end to end: `npm ci`, `tsc -p tsconfig.server.build.json`, `npm prune --omit=dev`, and the runtime layer, which exported as manifest `sha256:df1c75d1`. So the API image does build on Cloudflare's builder. It has still never been started.
- That same run failed on the scanner image because of the build context problem in item 9. The path is fixed and `npm run check:docker` now catches it, but the scanner image has not been rebuilt since, so treat it as unbuilt until the next deploy shows it exporting.
- No Docker daemon in this sandbox, so neither image can be built or run here.
- Nothing has been deployed. No container has started on Cloudflare. `CLOUDFLARE_API_READY` is unset.
- Outbound SMTP on 587 from a container, cited above as the main unknown.
- The scanner image under Cloudflare's memory limits, and the real cold start window.
- Real Supabase bucket round trip and real TLS to `db.<ref>.supabase.co`.
