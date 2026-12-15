# A11 Payments queue — source-level pass notes

Implemented the queue in `src/AdminPayments.tsx` and `src/a11-payments.css`; extended `server/payments.ts`, `src/api.ts`, and added migration `supabase/migrations/202612110006_payment_queue.sql`.

## Delivered
- Status chips and counts (Waiting, Provisional, Verified, Rejected, All), normalized reference/name search, channel and duplicate-flag filters, 25-row pagination.
- Desktop table, tablet compact table, mobile payment cards; expected amount/plan, reference, received time, age warnings, access/payment state and available duplicate-file warning.
- Loading skeleton, waiting/filtered empty states, retry/error reference, offline cue, >24-hour overdue banner, 60-second/focus refresh and polite new-row announcement without moving existing rows.
- Per-order soft review locks with owner identity and 10-minute expiry/renewal, new locks created when opening waiting payments and released on close/decision.
- Proof download continues through existing protected/audited storage endpoint. Queue captures a SHA-256 fingerprint for new uploads to flag repeated files.
- Keyboard J/K row focus, focus to H1 on load, Escape close, mobile filters sheet and status-aware Check/View actions.

## Validation
- `npm run check` passed.
- `npm test` passed: 50 tests.
- `npm run build` passed; existing large-chunk advisory remains. `dist/` removed.
- No PostgreSQL migration/integration run and no browser/device visual review were performed.

## Data/product constraints
- Apply migration `202612110006_payment_queue.sql` before the revised proof upload/list/lock routes are used.
- Only upload proof is supported today. Email channel is shown as unavailable; channel filtering for Email is disabled rather than inventing email receipts.
- The payment reference has a database UNIQUE constraint, so a duplicate-reference warning cannot occur through current order creation; the API returns false. Repeated-file detection applies only to proofs uploaded after the SHA-256 column is added.
- The existing queue's review dialog remains in place as the current interaction. The richer A12 payment detail workflow is a separate next-page pass.
- Current list endpoint returns the order set to the client and the UI paginates locally; the 25-row presentation is delivered, but server-side paging is not implemented.
