# E12 Submission receipt — source implementation status

## Implemented
- Added multipart responsive/dark-mode submission receipt with submitted timestamp in SAST, anonymous stable `S` reference derived from the marker-visible anonymized submission ID, matter title, word count, On time/Late status, safe feedback-ready expectation and exact matter `/done` route.
- Late submissions explicitly state that late work is accepted and marked late. Reopened/resubmitted attempts reuse the same receipt reference and append “again” to the subject. Email includes no memo body, mark or marker identity.
- Receipt outbox is queued transactionally only once per submission attempt, uses `submitted_at` rather than send time, and is skipped when the member opts out. Worker rechecks submission timestamp/state, member role/status and current receipt preference, cancelling stale or opted-out mail. In-app submission data remains available.
- User selected an account-level Receipts toggle. Added it to Notifications with server persistence and default-on behavior, plus migration `202612110015_submission_receipt_preference.sql`.
- `FEEDBACK_TARGET` is optional; left blank by default, with neutral fallback wording so the email does not promise an unapproved turnaround time.
- Added word-count/reference unit tests, three E12 template tests, route test, and API integration assertions for receipt metadata and preference persistence.

## Validation
- `npm run check`: passed.
- `npm test`: 92/92 passed.
- `npm run build`: passed; existing >500 kB advisory remains; `dist/` removed.
- PostgreSQL integration test and mail-client review not performed: no disposable DB/provider available in this workspace.

## Remaining acceptance checks
- Apply migration `202612110015_submission_receipt_preference.sql` after prior preference migrations and run `npm run test:integration:test` against a disposable PostgreSQL DB.
- Review E12 email in desktop/mobile and dark-mode mail clients. Confirm owner-approved turnaround text before setting `FEEDBACK_TARGET`.
- E08–E11 external integration and rendering checks remain open/paused per earlier direction.
