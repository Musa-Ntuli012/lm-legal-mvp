# Remaining-work review (2026-12-11)

## Sequence decision
The administrator page index ends at **A15 Data requests**; there is no A16. The next numbered UI artifacts in the canonical specification are **E01–E12 email templates**, followed by **O01–O08 shared overlays and states**. For a literal “next page” pass, start at **E01 Invite** and work through the email sequence in order.

## A15 status / immediate caveats
The A15 page source now has filters, responsive rows, a detail drawer, owner-only completion, client identity/deletion checklists, and backend persistence/validation for those checklist values. It does not perform the irreversible work represented by the checklist. Export generation is not exposed from the drawer. The new migration `supabase/migrations/202612110008_privacy_review_checklist.sql` has not been run. Do not treat a checked box as proof the data action actually ran; before production, implement a real deletion/export workflow with legal retention approval and transactional audit.

## Email sequence inventory
Implemented email-template names in `server/email-templates.ts`: `STAFF_INVITE`, `TASK_REMINDER`, `FEEDBACK_READY`, `VERIFY_EMAIL`, `RESET_PASSWORD`, `ORDER_CREATED`, `PROOF_RECEIVED`, `PAYMENT_VERIFIED`, `PAYMENT_REJECTED`, `PASSWORD_CHANGED`, `DATA_EXPORT_READY`, `ACCESS_CHANGED`, and `PAYMENT_ACCESS_WITHDRAWN` (14 names). The spec has 12 E-sections; template-name coverage alone does not prove visual/content parity or delivery wiring.

Priority audit points for E01–E12:
- **E01 Invite:** `STAFF_INVITE` exists, but current template copy is staff-focused and not a general invite covering student/marker/admin roles. Check both text and HTML, expiry, recipient/inviter copy, and destination.
- **E02 Reminder:** `TASK_REMINDER` exists; verify trigger timing, SAST deadline, suppression after submit, and copy/layout against spec.
- **E03 Feedback ready:** `FEEDBACK_READY` exists; verify member-specific safe link and mark/comment exclusions.
- **E04 Verify email / E05 Password reset:** both exist; audit token URL shape, expiry and anti-enumeration behaviors against spec.
- **E06 Order created / E07 Proof uploaded / E09 Payment verified / E10 Payment not verified or access withdrawn / E12 Submission receipt:** corresponding templates exist; verify required data, exact payment references, safe member-facing notes, and all lifecycle triggers.
- **E08 Proof by email expected:** no dedicated template name is apparent. Confirm whether email proof is supported before implementing the template; current product functionality has documented email-proof limitations.
- **E11 Practical tasks ending:** no dedicated template name is apparent. Confirm trigger and whether platform/practical entitlement dates can truthfully be distinguished before promising expiry.
- Verify accessibility/plain-text twin, responsive mail-client layout, content escaping, and allowed claims for every template.

## Shared states after emails
O01–O08 are the next spec group after E01–E12: publish mark dialog, proof-by-email popup, delete-request confirmation, toasts, banners, re-auth sheet, account/mobile menu sheet, and page-type skeletons. Several are partly implemented in their owning screens, but there is no complete overlay-by-overlay parity audit. Particular gaps already known: in-app re-auth sheet is not implemented; email-proof popup depends on email-proof support; account/mobile menu and skeleton patterns need unified acceptance.

## Cross-cutting work still open
1. Apply and test migrations 202612110007 (A13 plan/settings history) and 202612110008 (A15 checklist fields) in PostgreSQL; none of the A13/A15 migration SQL has been integration-tested.
2. Implement actual A15 export-generation and deletion/anonymisation/retention operations only after approved legal and data-retention rules; current checklist gating is not execution.
3. A14 security board is partial: recovery-code rotation and security summary exist, but device-sign-in detail and a dedicated QR setup experience on `/admin/security` are not fully implemented; first-time setup currently runs in the sign-in flow. Last-code-check timestamps are not reliably populated by all code-verification paths.
4. A13 price/settings behavior needs production DB verification, especially current-settings bootstrap, settings writes, order price-version capture, and registration terms-version behavior.
5. UI/design acceptance is still not complete: no current browser/device visual acceptance of the recently edited A13–A15 pages, and the broader audit calls for route-by-route checks at 320, 390, 768, 1024, 1280 and 1600 px, keyboard/focus and assistive-technology passes, dark/light themes, reduced motion, and direct-route/refresh behavior.
6. A15 data requests have no server-side work queue/worker for exports or deletion. Checklist values are auditable but cannot certify that requested data actions occurred.

## Most useful next action
Continue with **E01 Invite** as a focused pass: compare the spec to `STAFF_INVITE` delivery, HTML/plain-text, role/inviter content and CTA URL; add any missing delivery data/tests; do not promise student invites if invitation API support is absent. Then proceed E02 through E12 in sequence, recording unsupported triggers and claims instead of faking them. Keep browser visual acceptance distinct from source-level/test validation.
