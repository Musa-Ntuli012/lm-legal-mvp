# A12 Payment detail — source-level pass notes

Implemented the detail route `/admin/payments/:id` and deep-linked A11 row flow in `src/routes.ts`, `src/App.tsx`, and `src/AdminPayments.tsx`; panel styling is in `src/a12-payment-detail.css`. Protected order detail, decision, access withdrawal, review lock, and proof audit behavior live in `server/payments.ts`. Added member notification template `PAYMENT_ACCESS_WITHDRAWN` and testable statement matching in `server/statement-matching.ts`.

## Delivered
- Desktop slide-over, tablet drawer, phone full-screen detail with a sticky decision bar; direct URL load, back/close behavior, previous/next within the currently displayed queue, reference copy and A10 audit navigation.
- Order/member facts, current access, latest audit history, lock-owner warning, duplicate-file context/link when available, verified/rejected read-only state.
- Reference/amount/date-within-five-days statement-line checking, member-name confirmation, explicit no-pasted-line reason flow, optional notes, verify/reject/withdraw confirmation dialogs, server-side revalidation, member-facing rejection text, and audited decisions.
- Production MFA reauthentication after 15 minutes (authenticator or recovery code) for verify/reject/withdraw; reason is recorded for rejection/withdrawal; verification replaces provisional entitlements with the paid period.
- Withdraw provisional flow returns order to `AWAITING_PROOF`, clears its current file metadata, notifies the member, and permits a new proof upload; provisional access is restored when the new upload passes the existing synchronous scan.
- Proof download/view requests remain authenticated and audited. Safe image files may be displayed as passive `<img>` content; PDFs are downloaded, never embedded as active documents.

## Validation
- `npm run check` passed.
- `npm test` passed: 54 tests, including new route and statement-matching tests.
- `npm run build` passed; existing large-chunk advisory remains. `dist/` removed.
- No PostgreSQL migration/integration execution or browser/device visual acceptance was performed.

## Data/infrastructure limits
- The repository has no document rasterization/flattening service or short-lived signed preview links. To avoid embedding active PDFs, this page downloads PDFs for review and only previews raster image proofs. Do not claim spec-compliant PDF flattening or signed-link preview.
- Proof scanning is synchronous during upload, so there is no pending/failed-scan state stored for A12; a stored proof has already passed the configured scanner. If scanning is unavailable, upload itself fails.
- Payment-by-email/attach-proof flow, a historical price-version snapshot, and duplicate payment-reference matches are not supported by current schema/business rules. Existing reference is unique; file duplicate detection only covers proofs uploaded after migration 006.
- The detail endpoint reports the order terms version, not a historical plan-price version. Email proof attachment is not offered.
- Run PostgreSQL integration tests after applying `202612110006_payment_queue.sql`; runtime and rendered behavior remain unverified here.
