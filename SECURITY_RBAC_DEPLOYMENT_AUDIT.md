# Security, RBAC, and deployment audit

Date: 2026-12-11
Scope: Initial static review of the current workspace. No live Cloudflare, Neon, mail, scanner, or object storage credentials were available or tested.

## Initial verdict

**Not yet verified end to end.** The codebase has meaningful security controls and local quality checks pass. Vercel hosting configuration has been removed and staged Cloudflare Pages and Neon migration workflows were added. The API runtime is not yet implemented for Cloudflare and Supabase Storage remains intentionally in place. Production readiness is not established.

## Confirmed positives

- The application server uses PostgreSQL through `pg` and `DATABASE_URL`, and session state is stored in PostgreSQL with `connect-pg-simple`.
- The schema is ordinary PostgreSQL SQL. No Supabase database client or Supabase Auth client was found in the application runtime search.
- API authorization is server side. `requireAuth` reloads current user status and role from the database rather than trusting the role alone from the session. Production staff requests require MFA.
- The app uses `requireRole`, CSRF tokens on state-changing requests, secure production session cookies, session age enforcement, Helmet headers, parameterized SQL, rate limiting, password hashing, and audit events in multiple sensitive flows.
- Migrations enable PostgreSQL row-level security on sensitive tables. The app API, not a browser database client, is the access layer in this repository.
- Upload flow checks file types and size, requires malware scanning, and fails closed when scanner configuration or service is unavailable.
- Local checks passed: `npm run check`, 94 unit tests, and `npm run build`. The build has an existing large JavaScript chunk advisory.

## Blocking deployment mismatches

1. **Cloudflare runtime and same-origin API are not ready.** Removed the Vercel config and function wrapper files. Added a Cloudflare Pages frontend workflow, gated by `CLOUDFLARE_API_READY=true`; it deliberately does not run until an API is available on the same origin. The current backend uses Express, Node `pg`, session middleware, Node crypto/filesystem/network modules, and Nodemailer SMTP. Neon access, session storage, scanner transport, email sending, uploads, and scheduled jobs still need a Cloudflare architecture and runtime tests.
2. **Supabase remains a production dependency for file storage.** `server/proof-storage.ts` sends private payment proofs, rubrics, and matter documents to Supabase Storage. `server/preflight.ts` requires Supabase credentials and insists on `PAYMENT_STORAGE_PROVIDER=supabase`. The user deferred the storage decision. Retain the private bucket and scanner until a separate migration is planned.
3. **Neon deployment is prepared but not live-tested.** Added a manual GitHub Actions migration workflow using `NEON_DATABASE_URL`, a host allowlist check, TLS certificate verification in production mode, and an `APPLY` confirmation. Production Environment reviewers, secret configuration, Neon migrations, pool sizing, and backup/restore remain unverified. Do not point CI integration tests at production.
4. **Database TLS hardening.** `server/db.ts` permits `DATABASE_SSL=require` with `rejectUnauthorized:false`; production preflight rejects `DATABASE_SSL=disable` but does not reject that weaker setting. The production migration workflow uses certificate verification, but runtime database configuration still needs the same policy enforced.
5. **Production integration tests were not run locally.** No local PostgreSQL service was listening in the workspace. The failing GitHub assertion was traced to privacy request validation ordering and fixed so invalid state transitions return 409 before completion checklist validation. CI must confirm the result.
6. **Secret scan false positive documented narrowly.** The fixed test encryption key in `server/mfa.test.ts` was replaced with a cryptographically random test key. Gitleaks then flagged the published RFC 6238 TOTP test vector used to validate known code vectors. That one fixture now has a line scoped `gitleaks:allow` comment explaining it is public test data, not a credential. Gitleaks was not available locally; the next GitHub run must confirm the finding is cleared.

## RBAC review status

The route inventory found role guards across admin and marking operations. Object scope checks were also present in member submission retrieval, marker queue/review, task document downloads, and released rubric access. Public registration, password recovery, contact, webhook, invitation acceptance, health, and cron endpoints are intentionally reachable without a logged-in session and rely on tokens, validation, rate limits, or a shared cron secret as appropriate. Invite acceptance is protected by a one-time invitation token and persistent rate limiting. Rubric attachment downloads now set `Cache-Control: private, no-store` as another protection for sensitive documents. This is still **not a complete route by route RBAC sign-off**: integration tests must cover allowed and denied requests for Member, Marker, Admin, and Owner, including suspended accounts, stale sessions, unassigned markers, cross-account IDs, and document access before feedback release.

## Next audit stages

1. Implement and test a Cloudflare API runtime with same-origin routing before enabling the Pages deployment gate. Define Neon connectivity, session storage, scheduled jobs, email transport, and scanner transport for that runtime.
2. Keep Supabase private storage unchanged until the user revisits the storage decision. When revisited, compare replacement choices against private access, malware scanning before persistence, safe deletion, and authenticated download authorization.
3. Complete route-by-route RBAC and object-level authorization review, then add/extend negative integration tests.
4. Review all security-sensitive flows: login/MFA/reset/invites, CSRF/session revocation, payments/proof upload, document uploads and downloads, contact mail, webhooks, exports/deletion, audit log, and rate limits.
5. Update production preflight and deployment config for Cloudflare, Neon, and the chosen file storage; remove stale provider configuration only after migration and data verification.
6. Verify a staging deployment with sanitized test accounts and a disposable database, then exercise complete end-to-end journeys and recovery/rollback.

## Evidence and limits

Files sampled include `server/db.ts`, `server/auth.ts`, `server/app.ts`, `server/payments.ts`, `server/proof-storage.ts`, `server/preflight.ts`, `server/migrate.ts`, `.env.example`, GitHub workflow files, and PostgreSQL migrations under `migrations/`.

A static audit cannot establish that secrets are configured correctly, Neon is reachable, storage is private, Cloudflare rules are correct, backups restore, or live RBAC paths behave as intended. No secrets should be pasted into chat; use deployment secret managers and provide redacted configuration or a safe staging target for those checks.
