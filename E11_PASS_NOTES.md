# E11 Practical tasks ending — source implementation status

## Implemented
- Added `PRACTICAL_ENDING` multipart responsive/dark-mode email for the 30-day and 7-day notices, with exact end date in SAST, matters remaining, days left, 7-day warning, no-matters-left variant, EFT renewal copy, pricing and progress links, and no hard-coded prices.
- The existing hourly authenticated task-reminders cron now queues ending notices transactionally using unique outbox dedupe keys. It requires verified, active, non-provisional practical access; excludes suspended users and verified renewals; and selects only one timing variant when the current end date is within the 7-day window.
- Email worker rechecks the entitlement, member status/role, renewal state, and remaining time before send, then recalculates matter count at send time. Stale/renewed/suspended notices are cancelled.
- Added integration-test assertions for the 30-day outbox payload and dedupe. Added three isolated rendering tests covering 30-day, 7-day, zero matters, no-price copy and payload validation.

## Validation
- `npm run check`: passed.
- `npm test`: 86/86 passed.
- `npm run build`: passed; existing >500 kB advisory remains; `dist/` removed.
- Disposable PostgreSQL integration test not run: no `.env.test`, `DATABASE_URL` or local PostgreSQL service is present. Real email-client rendering and cron/provider delivery remain unreviewed.

## Acceptance notes
- The cron uses the existing hourly `/api/cron/task-reminders` schedule, so no new cron schedule is required. Ensure deployment keeps that scheduled task enabled and `CRON_SECRET` configured.
- Remaining-matter count is computed from scheduled or future-opening published tasks with `opens_at` before the member's practical entitlement end.
- E08 and E09 external acceptance remains paused/open per user direction; E10 source implementation is in `E10_PASS_NOTES.md`.
