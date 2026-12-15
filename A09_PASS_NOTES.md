# A09 Members — pass notes

Implemented the Members and staff directory across `src/AdminMembers.tsx`, `src/a09-members.css`, `src/StaffInvitePage.tsx`, `src/App.tsx`, `src/routes.ts`, `server/app.ts`, `server/auth.ts`, `server/email-templates.ts`, and migration `supabase/migrations/202612110005_admin_members.sql`.

## Scope delivered
- Search, role scope, access-status filters, 25-row client pagination, loading/empty/error/offline states, retry, result announcements, responsive table-to-cards layout.
- Staff invitation send/resend, seven-day expiry, resend cooldown, one-time hashed token, acceptance with 12-character password, and staff role assignment; staff onboarding remains subject to production MFA setup at sign-in.
- Manage drawer with platform/practical entitlements, latest two orders, cohort assignment, owner-only account disable/reactivation, and payment navigation.
- Access override dialog with active/suspended/inactive, date validation, mandatory 10–300 character reason, audit entry, notification email, and production 15-minute MFA reauthentication (authenticator or recovery code).
- Added entitlement override evaluation to access middleware and new schema tables for overrides and pending staff invites; RLS enabled.
- Escape closes the topmost dialog/panel; focus moves to the heading/input when opened and back to the trigger when the manage panel closes.

## Validation
- `npm run check` passed.
- `npm test` passed: 50 tests.
- `npm run build` passed (existing large-chunk advisory remains).
- No database migration was executed and no browser/device visual acceptance was performed. Apply the new migration before using the new directory endpoints. Runtime behavior against a provisioned database/email service remains unverified.

## Notes / known limits
- Directory reads up to 500 accounts and paginates those client-side in groups of 25; higher-volume server pagination is not added.
- Existing users with older entitlements retain fallback behavior unless an override exists. A newest override takes precedence, including a non-active override.
