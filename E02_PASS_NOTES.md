# E02 Reminder — source-level full pass

## Implemented
- Dedicated responsive HTML email and plain-text twin with the E02 reminder copy, subject/date values, progress bar and text equivalent, late-work statement, and stage-specific CTA.
- Hourly cron queues one reminder per member/matter only in the 47–49-hour-before-deadline window; SQL de-duplicates by task/member.
- Reminder payload carries task/member IDs, while the email worker rechecks eligibility immediately before SMTP: active member account, active/provisional entitlement, published/open task, future deadline, no final submission, and account-level reminder preference. It refreshes title, due time, and progress at delivery time; ineligible queued messages are cancelled.
- `Deadline reminders` now persists on the account through `/api/account/email-preferences`; other notification preferences retain their existing device-local behavior and the page explains the difference.
- Draft/stage progress is stored with submissions and restored when reopening a matter. Reminder CTA deep-links to `/app/matters/:id`; direct route detection opens that matter and the authenticated return path returns to it after sign-in.
- Added hourly cron configuration, deployment documentation, reminder preference/current-stage/outbox-cancellation migration, integration-test expectation updates, and unit/route/template coverage.

## Validation
- `npm run check`: passed.
- `npm test`: 62/62 passed.
- `npm run build`: passed; existing large-chunk advisory remains.
- PostgreSQL migration/integration execution and browser/email-client visual review were not performed. No ZIP was created or updated.

## Deployment caveat
Apply `supabase/migrations/202612110010_task_reminder_preferences.sql` before deploying the hourly cron or email worker changes. Vercel Cron supports the hourly schedule only on plans/configurations that permit hourly jobs; verify the deployment plan and monitor the authenticated cron route and outbox worker.
