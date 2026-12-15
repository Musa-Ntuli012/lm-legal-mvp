# A07 Student preview mode — source-level page pass (2026-12-11)

Implemented `/admin/tasks/:id/preview` via `src/AdminTaskPreview.tsx`, route dispatch in `src/routes.ts`/`src/App.tsx`, and the A06 Schedule → Preview as student navigation.

- Loud sticky preview status banner; explicit Exit preview; return path stored on navigation and restored on exit. Escape does not exit.
- Preview reads task blocks and rubric/model answer only; it does not submit, save, or mutate student records. Six local stages group the task's seven supported block types; student and marker perspectives switch locally. Marker view can show model answer and rubric. Submit remains disabled with “Submit is off in preview”.
- Empty task, missing Submit, loading skeleton, error/reference/retry and offline states. Responsive desktop stage list, tablet horizontal stage strip, phone stage view/action bar and student-style bottom tabs. A07 route test included.

Validation: TypeScript check, all 50 tests including dynamic route match, and production build passed; generated `dist/` removed. Build has chunk-size advisory. No browser/device/visual acceptance performed.

Constraint: preview uses the platform's current generic block payload and plain-text renderer; it is not a full reproduction of all member workflow controls or unsupported rich text/branching.
