# E07 Proof uploaded — source-level pass

## Implemented
- Dedicated multipart responsive/dark-mode confirmation email with exact E07 subject/preheader/meta, provisional notice (including label), reference/amount/plan/upload-time/file-name receipt rows, dashboard CTA, and support/company footer. Uploaded proof content is never attached; only the client file name is displayed.
- Proof upload now queues the email only after the file is stored, order is set to PROVISIONAL and the provisional entitlement is created; it passes current order/reference/amount/plan/file metadata and SAST upload time.
- Outbox worker rechecks that the order remains PROVISIONAL with stored proof and active provisional entitlement, member is active and recipient matches immediately before send; otherwise the message is cancelled. An administrator-verified or suspended member does not receive a stale proof-received message.
- Duplicate proof-received notices for the same order are suppressed within five minutes. Repeat submissions are identified in the subject and copy.
- Member membership screen's provisional notice now uses the same withdrawal warning sentence as the email.
- Added E07 email tests for receipt fields, warning copy, repeat-submission variant, and no proof attachment.

## Validation
- `npm run check`: passed.
- `npm test`: 70/70 passed.
- `npm run build`: passed; existing >500 kB advisory remains; `dist/` removed.
- PostgreSQL integration and rendered browser/email-client visual review were not run. No ZIP was created or updated.

## Deployment / acceptance
Set `SUPPORT_EMAIL` (fallback to configured proof inbox) and company details; verify actual uploaded filename, SAST time, provisional entitlement and queued cancellation behavior in the deployment database/worker. Browser/mobile and email-client review remains required.
