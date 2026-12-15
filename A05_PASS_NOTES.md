# A05 Model answer editor — source-level page pass (2026-12-11)

Implemented dedicated `/admin/tasks/:id/model` route in `src/AdminTaskModelAnswer.tsx`, with route dispatch in `src/routes.ts`/`src/App.tsx`; A02 draft rows link to both Model and Rubric editors.

- Loads task/version/model answer/release rule; draft-only saves use existing protected API. Published versions are read-only.
- Student release options reflect existing API semantics accurately: after member submission, after due date, or immediate/manual release. Helper says markers can always read it. Empty answer warning and locked-from-students banner are present.
- Responsive editing card, loading skeleton, saved/unsaved/saving/error, offline/retry, 1.5-second debounced autosave, Ctrl/Cmd+S, manual Save model answer, preview-as-marker dialog with visibility explanation, Escape close and focus return.

Validation: TypeScript check, 50/50 tests including dynamic model route match, and production build passed; dist removed. Build reports a chunk-size advisory. No browser/device visual acceptance performed.

Constraint: the current model-answer API/member display is plain text, not a rich-text schema or sanitizer/renderer. The editor explicitly labels plain text rather than displaying formatting controls that would not persist. Current backend release policy doesn't support exactly “after mark published”; UI uses the actual supported after-submission/after-deadline/manual behaviors.
