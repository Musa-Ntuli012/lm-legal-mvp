# Hosting decision sheet

You already have a Supabase project. This sheet compares the three realistic ways to run the API for this application, so the choice is made on cost, effort and risk rather than on preference. Figures are indicative and must be confirmed against current pricing before you commit money.

## Side by side

| | A. Cloudflare Containers | B. Full Workers port | C. Node host, Cloudflare in front |
| --- | --- | --- | --- |
| Code changes to the API | None. The Express server runs as it does today. | Native Argon2 replaced with WebAssembly Argon2id, SMTP replaced with the Brevo HTTP API, outbox moved to Cron Triggers, sessions and queries through Hyperdrive. | None. |
| Password hashing | Unchanged | Rewritten dependency, same parameters, needs hash compatibility tests | Unchanged |
| Email | Unchanged, if outbound SMTP from a container is permitted | Brevo HTTP API, every template retested | Unchanged |
| Malware scanner | `scanner/` image runs as a second container | Must run somewhere over HTTPS anyway, still not on Workers | `scanner/` image runs beside it |
| Where the browser and API meet | Same origin, one Worker | Same origin, one Worker | Same origin, through the Cloudflare proxy |
| Compute inside Cloudflare | Yes | Yes | No |
| Rough monthly compute cost | 5 US dollars base, likely 5 to 20 dollars at MVP volumes | 5 US dollars base, low usage often inside included limits | 5 to 7 dollars for a small Node host, or more for a managed platform |
| Database | Supabase direct | Supabase through Hyperdrive | Supabase direct |
| Set up effort | About one day of configuration, plus testing | Several days, spread over security, mail and background work | About half a day |
| Main risk | Cold starts, and two unverified assumptions listed below | Regressions in authentication and delivery, which are the two areas you can least afford to get wrong | Compute sits outside Cloudflare, against the hosting decision already made |
| Idle behaviour | Container sleeps, first request after quiet periods is slower | Fast | Depends on the host |

## The two things to verify before committing to option A

1. Outbound SMTP from a Cloudflare container. If port 587 is not permitted, the fallback is the Brevo HTTP API, which keeps the same Node process and touches only the send step.
2. Memory for ClamAV. The signature database needs roughly one to one and a half gigabytes of memory, which rules out the smallest container sizes. If the scanner container has to sit awake for that, the cost rises and it is worth considering running the scanner on its own small host and pointing `MALWARE_SCAN_URL` at it.

Both are testable in an hour once a Workers Paid plan exists, and both change the cost, not the architecture.

## What option A would involve, concretely

1. A `Dockerfile` for the API that installs dependencies, builds the server, and runs it with `NODE_ENV=production`.
2. A `wrangler.jsonc` declaring two containers, the API and the scanner, plus Workers Assets for the built React files.
3. A small Worker entry that serves the static files and forwards `/api/*` to the API container on the same origin.
4. Secrets set as container secrets, using the names already enforced by `npm run preflight:production`.
5. A GitHub Actions job that builds and deploys on merge, after the existing quality job passes.
6. A Cron Trigger that calls the two authenticated cron routes, and a decision on where the email outbox loop runs: inside the container, or on the same schedule.

## What option B would involve, concretely

1. Replace the `argon2` dependency with a WebAssembly Argon2id implementation, keep memory cost 19456, time cost 2, parallelism 1, and prove existing hashes still verify.
2. Replace `nodemailer` with a Brevo HTTP transport behind the existing outbox.
3. Move the outbox drain and the two cron routes onto Cron Triggers.
4. Wire Hyperdrive, set `DATABASE_URL` from the binding, and keep the pool at one or two connections.
5. Recreate the Express entry point with `httpServerHandler` and `nodejs_compat`.
6. Retest the full authentication path, uploads, scanner failure behaviour and email delivery on the deployed runtime before letting anyone in.

## Recommendation

Option A. It keeps the two most sensitive parts of this system, password hashing and email delivery, exactly as they are today and already verified. It keeps everything inside Cloudflare as you asked, and at MVP volumes it should cost about the same as a small Node host.

Option B is the right end state if container cost or cold starts become a problem later, but doing it now means changing security critical code at the same time as learning a new hosting platform, which is how small projects lose a week.

Option C is the fastest route to something live, but it gives up the Cloudflare compute decision.

## Setup order once the shape is chosen

1. Cloudflare account with a domain added, or a `workers.dev` subdomain while testing.
2. Workers Paid plan if choosing A or B.
3. Supabase database password and direct connection string, with verified TLS, connecting as the role that owns the tables.
4. Secrets generated: `SESSION_SECRET`, `CRON_SECRET`, both 32 byte keys, `MALWARE_SCAN_TOKEN`.
5. Migrations applied to Supabase from your machine or the protected workflow, then `npm run db:doctor` passing.
6. Owner account bootstrapped from a trusted machine.
7. Deploy, then run the verification checklist in `docs/hosting-cloudflare.md`.
