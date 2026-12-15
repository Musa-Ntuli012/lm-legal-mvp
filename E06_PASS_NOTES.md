# E06 Order created — source-level pass

## Implemented
- Purpose-built responsive 640px multipart order email with subject/preheader, order identifier, plan/amount/order rows, readable reference well, all configured bank fields, proof instructions, payment CTA, safety footer, and light/dark colors.
- Current order amount and plan are used, with Rand formatted to two decimal places. Banking fields come from organization settings at send time; create/resend refuses delivery if required details are missing. No card/PIN/authentication requests are included.
- CTA links to `/app/payment/:orderId`; the existing membership/payment route is used. Member can request “Email me these details again” for the same pending order/reference; backend restricts resend to the authenticated owner and AWAITING_PROOF orders, applies an hourly rate limit and audits the resend.
- Automated template coverage checks content, responsive/dark styles, missing-bank fail-closed behavior and payment link.

## Validation
- `npm run check`: passed.
- `npm test`: 68/68 passed.
- `npm run build`: passed; existing >500 kB advisory remains; `dist/` removed.
- PostgreSQL integration and browser/email-client visual review were not run. No ZIP was created or updated.

## Deployment / remaining acceptance
Set banking configuration in the organization settings and configure `SUPPORT_EMAIL`, `COMPANY_NAME`, and `COMPANY_ADDRESS`. Validate plan-change/cancel behavior and the complete end-to-end order flow against a deployed database; browser/email-client visual acceptance remains outstanding.
