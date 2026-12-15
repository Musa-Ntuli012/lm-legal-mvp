# E10 Payment not verified or access withdrawn — source implementation status

## Implemented
- Dedicated responsive multipart issue notice with light/dark styling, escaped administrator reason (plain text only), checked timestamp in SAST, payment reference/amount, guidance, matching order issue deep link, support mailto subject prefilled with reference, and company footer.
- Separate rejected-proof and paused-access subjects/eyebrows. The access-paused sentence only appears when the member previously had provisional access; email-proof members do not see a false access claim.
- Payment-not-received rejection reason gets the specified fixed copy and "Send proof again" CTA. Missing reason falls back to the safe support explanation.
- A12 rejection action queues E10 and merges repeat rejection notices for the same order within 10 minutes. Email worker cancels stale E10 messages if the rejected/withdrawn state is resolved before delivery.
- The issue CTA route resolves to Membership and selects the correct order. Members may submit replacement proof for their rejected order; this returns the order to provisional review, records a separate audit event, clears old review metadata and replaces the old stored proof after transaction commit. Existing E07 proof-received notification is queued for the replacement.
- Existing provisional-access withdrawal action now uses the same E10 template with the paused-access variant.

## Validation
- `npm run check`: passed.
- `npm test`: 83/83 passed, including four E10 render-state/security tests and issue route.
- `npm run build`: passed; existing >500 kB chunk advisory remains; `dist/` removed.
- Database integration test and browser/email-client review not performed; staging database is not configured in this workspace.

## Remaining acceptance checks
- Run the disposable DB integration suite after migrations are applied; verify rejection, 10-minute dedupe, stale cancellation, reupload, audit trail, and prior proof replacement lifecycle.
- Inspect desktop/tablet/phone and dark mode in real mail clients.
- E08 and E09 still have unresolved external migration/provider/database acceptance; moving to E10 was explicitly requested. E09 source pass notes: `E09_PASS_NOTES.md`.
