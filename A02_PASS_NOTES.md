# A02 Tasks list — source-level pass (2026-12-11)

Implemented the A02 task-library list in `src/AdminTaskManager.tsx` and responsive rules in `src/ui-spec.css`.

- Reframed page as the plain “Tasks” list with New task action; retained the existing task-builder workflow.
- Added All/Draft/Open/Archived count filters, newest Week N first ordering, linked task titles, version/release/status/action columns, state labels and the published-version helper copy.
- Added responsive phone cards and full-width Open/Edit buttons, tablet table widths, three-row loading skeleton, empty/error/retry and offline handling.
- Task title opens a read-only detail dialog; archived tasks include “Start a new draft from this”. Draft rows retain Edit and publishing actions. Scheduled items are included in Open filter and shown as Scheduled status.

Validation: `npm run check`, all 49 tests, and `npm run build` passed; generated `dist/` removed. No browser/device visual acceptance was performed. A02 list source pass is recorded complete; rendered admin review remains pending. Do not infer visual acceptance from these checks.

Known scope limitation: the existing task detail/editor implementation remains integrated rather than a complete A03/A04/A05/A06/A07 route-based builder. A02’s Open behavior is represented by an in-page read-only detail dialog pending those later page passes.
