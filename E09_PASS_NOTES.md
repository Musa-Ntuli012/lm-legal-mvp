# E09 Payment verified — source implementation status

## Implemented
- Added a dedicated responsive multipart verification receipt email with light/dark colour-scheme handling, accessible success indicator, receipt rows (plan, amount, SAST practical-period dates, reference), dashboard CTA, support/footer copy, and plaintext equivalent.
- Subject varies for first activation vs renewal. Copy distinguishes a member who had provisional upload access from email-proof members who had no access before verification.
- A12 payment-verification flow now queues complete receipt values only after writing VERIFIED state and the entitlement record in the same database transaction; it associates the queued message with its order and formats ZAR as `R0.00`.
- Email worker rechecks verified order state, active member and extant platform/practical entitlement periods before sending; obsolete messages are cancelled. Worker loads related order id from outbox.
- Added three E09 rendering tests and extended the database API integration test to check queued receipt payload/order linkage.

## Validation
- `npm run check`: passed.
- `npm test`: 79/79 passed.
- `npm run build`: passed; existing >500 kB chunk advisory remains; `dist/` removed.
- Database integration test not run: this workspace has no `.env.test`, `DATABASE_URL`, or running PostgreSQL service.

## E09 acceptance still needs integration review
- `email_outbox.related_order_id` is introduced by E08 migration `202612110014_brevo_email_bounces.sql`; apply that migration before deploying the updated queue/worker.
- Run `npm run test:integration:test` against a disposable staging test DB after migrations are applied; it now asserts receipt values and order linkage.
- Review rendered messages in representative desktop/mobile and dark-mode email clients.
- User confirmed to keep the exact-match policy. A12 verifies statement lines whose reference, amount and date match; it does not accept a different received amount. E09 uses the order amount and must not imply mismatched amounts can be verified.
- E08 remains paused/incomplete by user's direction to proceed to E09; see `E08_WORK_NOTES.md`.
