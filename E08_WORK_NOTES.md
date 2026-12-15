# E08 Proof by email expected — implementation status

## Implemented in source
- Responsive/dark-mode multipart instruction email with exact recipient/reference, 24-hour activation wording, accepted PDF/PNG/JPG guidance, registered-email guidance, one prefilled `mailto:` CTA, matching pending-order link, and no provisional-access promise.
- Member action and authenticated/rate-limited eligible-order endpoint; selection and request time persist, action is audited, and same-order repeat requests are throttled. Upload replaces email proof selection.
- Outbox worker rechecks order/member eligibility, selected proof method, existing upload, and bounce status before sending.
- Brevo inbound webhook with constant-time custom-header token validation, bounded JSON, recipient check, message-ID idempotency, unique reference matching, attachment/spam criteria, and no raw body/attachment persistence. Matched receipt moves order into A11 `PROOF_RECEIVED` queue without granting provisional entitlement; unmatched messages are retained for manual review. A11 includes secure notice list, pending order link, manual match and acknowledge actions.
- Separate authenticated Brevo transactional event endpoint captures delivery, hard/soft bounce, blocked and invalid callbacks; records idempotent delivery events and shows M03 delivery warning for bounced proof instructions. A later delivery callback clears the warning.
- Three unapplied migrations are required: proof selection tracking (`202612110012`), inbound queue (`202612110013`), and email event/outbox linkage (`202612110014`). Deployment steps and DNS/webhook requirements are in `docs/deployment.md`.

## Validation
- `npm run check`: passed.
- `npm test`: 76/76 passed, including inbound matching/recipient/bounce policy.
- `npm run build`: passed; existing >500 kB chunk advisory remains; `dist/` removed.

## Not yet a complete E08 acceptance pass
- Migrations are unapplied; PostgreSQL migration/integration test not performed. Rechecked continuation environment: no `DATABASE_URL`, `.env.test`, running local PostgreSQL, Brevo webhook tokens or SMTP credentials are available, so live migration/provider integration cannot be executed here.
- Brevo receiving subdomain, DNS/MX, organization proof address, webhook registration, secret configuration, and transactional bounce webhook are deployment/operator tasks and not verified live.
- No browser, real inbound payload, staff review, or email-client dark-mode/responsive acceptance review.
- Confirm Brevo webhook schema/event names and SMTP/provider message-ID correlation with a real test delivery before production. Do not move to E09 or claim E08 complete until deployment integration and acceptance checks pass.
- No ZIP was created or updated.
