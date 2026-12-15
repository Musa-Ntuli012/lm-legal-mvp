# A04 Rubric editor — source-level full page pass (2026-12-11)

Implemented a version-scoped rubric page in `src/AdminTaskRubric.tsx`, route handling in `src/routes.ts`/`src/App.tsx`, and APIs in `server/app.ts` using the existing `task_versions.rubric` JSONB column (no migration needed). Draft rows in A02 link to the rubric route.

- Five fixed criteria, weight 4 each (20 total), five descriptor levels 0–4, 400-character limits and per-level completion state.
- Inline criterion editor, focus entry/restore, Escape close, discard confirmation, native keyboard flow, and phone full-screen editor sheet with sticky Save.
- Draft-only writes use optimistic `expectedVersion`, audit event, admin/owner authorization; published/scheduled/closed versions are read-only. Loading skeleton, empty/incomplete/success, error/retry, offline and working states included.
- Integrated rubric route is `/admin/tasks/:id/rubric`; Tasks is active in shell; A02 draft rows expose the route. The other tabs are marked disabled until their own pages exist.

Validation: `npm run check`, 49 tests (including the direct rubric route match), and `npm run build` passed; `dist/` removed. Build reports only the existing chunk-size advisory. Browser/device/visual review was not performed.
