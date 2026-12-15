# A10 Audit log — source-level pass notes

Implemented the A10 Audit log UI and protected API in `src/AdminAudit.tsx`, `src/a10-audit.css`, `src/main.tsx`, `src/App.tsx`, and `server/app.ts`.

## Delivered
- Newest-first audit ledger with search, actor/action/outcome/date filters, 50-entry pagination, and filter state reflected in the URL.
- Responsive desktop/tablet table and phone entry cards; detail drawer/sheet with SAST timestamp, actor/role, reference, reason when recorded, entry number, and shortened chain seal.
- Admin/owner read-only access; owner-only CSV export with an `audit.exported` chain event recorded for the export.
- Live chain verification using the database's existing `audit_events_verify_chain()` function, visible chain warning, offline status, polling/focus refresh, and a non-displacing “new entries” button.
- Loading skeleton, empty/error/retry, polite result count, keyboard row activation, Escape close and trigger focus restoration.

## Validation
- `npm run check` passed.
- `npm test` passed: 50 tests.
- `npm run build` passed; existing large-chunk advisory remains. `dist/` removed.
- No PostgreSQL migration/integration execution or browser/device visual acceptance was performed.

## Known limits / deliberate gaps
- Export downloads CSV immediately rather than emailing a link as the specification describes; the export is owner-only and auditable.
- Outcome is inferred from action names where actions encode failure/refusal; most existing audit producers record successful actions only. There is no complete outcome taxonomy yet.
- Existing event references are mostly UUID entity IDs, not the human-readable references shown in illustrative spec examples.
- UI reports the current chain check time, but a scheduled daily check/retention policy is not configured by this page. The footnote refers to the approved organization retention schedule rather than inventing a duration.
- No browser-rendered/device acceptance claimed. The API/database behavior requires a provisioned DB and should be integration-tested before deployment.
