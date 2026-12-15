# A06 Release schedule — source-level page pass (2026-12-11)

Implemented dedicated `/admin/tasks/:id/schedule` page in `src/AdminTaskSchedule.tsx`, route dispatch in `src/routes.ts`/`src/App.tsx`, and draft task list navigation.

- Opens/Due date-time inputs convert explicitly to/from Africa/Johannesburg (SAST, UTC+02); validates future opening and due-after-open, focuses first invalid field.
- Confirmation dialog clearly states version lock and unschedule window; publish sends existing API request and announces scheduled/published result. Scheduled tasks show read-only dates and unschedule action; new protected endpoint allows unscheduling only a future SCHEDULED task and records an audit event transactionally.
- Responsive page, loading skeleton, error/retry, offline, overlap warning, preview-as-student dialog, schedule success and working states.
- Cohort selection is now supported through the A08 cohort API/schema; A06's cohort select is integrated and member/marker access is cohort-scoped. Configurable grace periods remain unsupported; UI shows the fixed zero-minute grace. Preview does not mutate real data.

Validation: TypeScript check, all 50 tests including route match, and production build passed; `dist/` removed. Build retains chunk-size advisory. No browser/device visual acceptance performed.
