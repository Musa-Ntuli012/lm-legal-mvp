# A03 Task builder — source pass and remaining constraints (2026-12-11)

Current page is A03; no work has moved to A04. Changes are in `src/AdminTaskManager.tsx` and `src/ui-spec.css`.

This pass remains on A03; no A04 work has started.

Implemented in `src/AdminTaskManager.tsx` and `src/ui-spec.css`:
- Responsive three-column desktop palette/canvas/inspector and tablet/phone adaptations. Builder replaces the Tasks list heading while active.
- Seven ordered blocks, selected-card highlight, inspector edits for persisted title/content/options, reorder buttons and Space/arrow keyboard reordering with polite move announcements. Submit is kept last in UI controls and normalized last in saved payload.
- Preview-as-student dialog explicitly states nothing is saved. Published versions show a read-only notice and can seed a new separate draft task. Existing submission structure, model answer/release and schedule fields remain integrated.
- Publishing validates all seven content blocks and multiple-choice/decision option counts. Unsupported controls (e.g. MC correct-answer scoring, branching, uploaded documents) are not presented as if they save; current API limitations are disclosed in the inspector.

Validation after latest source edits: `npm run check`, all 49 tests, and `npm run build` passed; generated `dist/` removed. No browser/device/visual acceptance claimed. Existing ZIP was used read-only to restore CSS after accidental overwrite; it was not modified or refreshed.

Constraints for interpreting this source pass: current routes keep A03 integrated under Tasks rather than a dedicated `/admin/tasks/:id` route; A04–A07 routes are not yet implemented; the current task API stores generic text/options and has no rubric editor, rich-text/document upload, decision branching, answer key, or version-comparison APIs. Therefore the richer rubric-dependent publish gate and those unsupported block controls cannot be truthfully represented as functional. Continue one page at a time; do not move to A04 until the user requests it.
