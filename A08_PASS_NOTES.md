# A08 Cohorts — source-level page pass (2026-12-11)

Implemented dedicated `/admin/cohorts` page in `src/AdminCohorts.tsx`, route and Users navigation in `src/routes.ts`/`src/App.tsx`, data APIs in `server/app.ts`, and migration `supabase/migrations/202612110004_cohorts.sql`.

- Cohort list with live student/marker counts, loading two-row skeletons, empty state, errors/retry, offline state, responsive cards/table.
- New cohort and Manage drawer/sheet; 2–60-character name; active verified marker add/remove and save; student count/list; no delete option; active submitted/in-review work warning and Marking queue link; focus/escape/cancel return behavior.
- Audited create/update endpoints, lower-case unique names, protected admin/owner access, transactional marker assignments, and one optional cohort per user (`users.cohort_id`). Tasks can now target a cohort via A06 schedule; member task list/detail/submission access is cohort-filtered, and cohort markers receive task/submission queue authorization. A06 schedule was updated to select cohort.

Validation: TypeScript check, all 50 tests, production build passed; `dist/` removed. Build reports a chunk-size advisory. No browser/device visual acceptance or PostgreSQL integration/migration execution was performed.

Current product limitation: the A09 Members page still needs a UI control to place a student into a cohort; until then existing accounts have no cohort unless assigned through an authorized operational process. Cohort marker removal warns when the cohort has submitted/in-review work, but the current task schema has no per-submission marker claim, so it cannot identify a particular learner/marker pair. Cohort removal is intentionally unavailable; database prevents deleting a cohort with assigned students or tasks.
