# UI Skeleton and Screen-Spec Parity Audit

**Status:** Audit in progress; no 1:1 visual parity or design-complete claim. This compares source indexes/routes and implementation structure, not rendered screenshots. The static production preview is available on port 4173; browser/device comparison remains pending.

## Sources reviewed

- `uploads/LM_Legal_MVP_UI_and_Screens_Specification.md` — design tokens, shells, component recipes, accessibility, and screen index P01–P18, M01–M05, S01–S18, K01–K04, A01–A15, emails and overlays.
- `uploads/LM Legal MVP Page Skeletons.html` — first visual skeleton set (public, member, marker/admin overview, mobile).
- `uploads/LM Legal MVP Page Skeletons Part 2.html` — matters, account/security, task/admin, calibration and email skeletons.
- `uploads/LM_Legal_Frontend_and_UI_Requirements.md` — frontend and interaction requirements.
- Current SPA route map: `src/routes.ts`; page composition: `src/App.tsx` and its screen components.

## High-confidence structural gaps

The current router has **37 configured page-to-URL mappings** (including query-specific lockout and expired-session variants), plus `/signin` as an alias and explicit not-found handling. The screen specification indexes substantially more states and parameterized destinations than these mappings. Remaining routes/states not recognized as such include:

- Public/auth: `/invite/:token`; and error-boundary state. `/signin/code` now maps to MFA verification, with `/mfa/verify` retained as an alias. `/register/sent` now resolves to the Check email state; parameterized `/verify/:token` and `/reset/:token` resolve to their existing flows and scrub tokens from the address bar after capture. `/signin` is aliased to `/login`, and `/signin?expired` / `/signin?locked` are implemented with in-flow states.
- Payment: `/app/payment/:orderId` plus done, pending, and issue states.
- Matter lifecycle: parameterized matter detail routes for stages/documents/questions/decision/memo/submit/done/feedback.
- Marker: `/marker/review/:id` (including specified mobile review).
- Admin task authoring: task-specific builder/rubric/model/schedule/preview routes; cohorts; users/invites; security/two-factor.
- Email and overlay specifications are not ordinary page routes and require separate interaction/state verification.

Some current screens may provide parts of these flows in-page or under different routes (for example `/login` is the canonical sign-in path with `/signin` alias; `/admin/members` instead of `/admin/users`; `/admin/marking` instead of `/marker/review/:id`). That is **not yet confirmed as intentional spec mapping**; record this as a route/flow parity decision, not assume equivalence.

### Findings confirmed in `src/App.tsx`

- Marker calibration is currently a placeholder that explicitly says the workflow is not implemented.
- Unknown admin page states render a generic “Page not implemented” fallback; `/admin/tasks` is a combined task-management screen rather than separate spec routes for blocks, rubric, model answer, release schedule, and student preview.
- Member `/app/matters` renders `MemberTasks` as a matters list plus an in-page selected-task six-stage workspace. The stage content is implemented within one component, but there are no matter identifier/stage URLs; receipt/feedback destinations remain separate list/in-page states rather than the spec's parameterized routes.
- `/app/submissions` and `/app/feedback` are list-style screens; the matter detail itself has an inline submit state, but no direct route per S03–S10.
- `/app/membership` is the membership/plans page; the four explicit order-payment states M01–M04 are not separately routed in the current map.
- `src/routes.ts` resolves only exact paths (apart from trailing slashes and `/index.html`); parameterized spec paths currently resolve to not found unless handled by an unregistered in-page state.
- Authentication flows include the Check email state at `/register/sent` and an in-flow MFA recovery-code state (no direct route). Verify registration, token handling, and the MFA code-save/continue sequence in browser before calling those equivalents complete.
- `/signin?expired` and `/signin?locked` now resolve to dedicated session-expired and sign-in-paused views. The expired state avoids claiming that drafts are safe unless persistence is guaranteed; authenticated API 401s preserve the return path and redirect to reauthentication. Login, password-reset, and MFA API 429s retain Retry-After and are not confused with session expiry. Full browser flow and direct-link acceptance are still pending.
- `main.tsx` now wraps `<App/>` in `AppErrorBoundary`. The app-level auth-unavailable shell covers a failed session check separately. The P15 render-failure state is partial: it has safe copy, retry/home/contact actions and no stack trace, but no server-linked reference ID/logging contract; rendered fallback review remains pending.

These are verified source findings. Whether the missing screens are approved scope reductions is an unresolved product/design decision; until resolved, mark as parity gaps, not completed.

## Initial route crosswalk

| Spec group | Current implementation match | Audit status |
|---|---|---|
| Public landing/pricing/legal/contact/cookies | `/`, `/pricing`, `/privacy`, `/terms`, `/contact`, `/cookies` | Routes exist; compare layout/content/states to P01/P02/P10–P13 skeleton/spec visually. |
| Registration/login/recovery/verification | `/register`, `/login`, `/forgot`, `/verify`, `/reset`; MFA setup/verify | Base routes exist; `/signin` is aliased to `/login`, expired/locked query states are implemented, and parameterized verification/reset token paths resolve with token scrubbing. Registration-sent, staff invite and recovery-code state still need flow-level comparison. |
| Payment onboarding | `/app/membership`, `/admin/payments` | Member payment/proof states M01–M04 and payment detail are not represented by explicit routes in `src/routes.ts`; establish whether intentionally folded into membership or missing. |
| Member dashboard/account | `/app`, `/app/account` and account subroutes | S01, S11–S16 have likely page counterparts. S02 matters list exists; S03–S10 matter-stage/review/receipt flow is not represented by parameterized routes. S17/S18 need explicit empty/lapsed state verification. |
| Marker | `/marker`, `/marker/calibration` | Queue/calibration exist; individual review route and mobile review parity unresolved. |
| Administrator | `/admin`, `/admin/tasks`, `/admin/members`, `/admin/audit`, `/admin/payments`, `/admin/settings`, `/admin/privacy`, `/admin/marking` | Overview/list/settings/payment/privacy/audit counterparts exist. Cohorts, task-specific authoring subviews, invites and staff security screens require crosswalk or implementation. |

## Confirmed design-system parity risks (static CSS comparison)

These are code/spec mismatches visible without browser judgment and should be treated as priority design gaps:

- Workspace legacy styles in `src/styles.css` still set the app palette to `#f7f8f6/#183642` and dark palette `#132a32/#1b353e`; the spec token palette is ivory/navy `#F7F3EC/#0B1726` and dark `#0B1017/#ECE7DB`. `ui-spec.css` defines the spec tokens, but legacy `.app` variables override the corresponding app variables used by many legacy components.
- Legacy workspace typography still uses DM Sans plus Playfair Display, with many 8–12 px labels/body copy. The specification calls for Geist and a 12 px minimum, with 15–17 px body text and specific display/heading scales. This needs a measured migration rather than a global blind override.
- Legacy component shapes/dimensions use 5–13 px control/card radii and 39 px buttons in places where the spec calls for 12 px controls, 16 px cards, 44 px minimum touch targets, and 48 px primary actions on key flows.
- Legacy status pills are solid-filled (`.gold-pill`, `.green-pill`, etc.); the spec says status pills should be outlined with a transparent fill. A later theme override changes status colours/fills but still uses a mixed surface fill, so it does not match that spec rule exactly.
- Authenticated shell structure is closer than the initial audit suggested: `App.tsx` selects role-specific navigation arrays, and `ui-spec.css` defines the 64 px top bar, active underline, account menu, and mobile bottom tabs. Remaining checks include exact items/labels and desktop/mobile dimensions per R2–R4. The administrator shell now labels its Members destination “Users” on desktop and mobile while retaining the internal Members route. The shared shell now checks member orders on authenticated route changes and shows the spec's full-width provisional-access warning beneath the top bar while a provisional order has a future platform-access end date. This is API-driven; failure to fetch orders does not fabricate a banner. Browser verification of timing, role scope, and responsive wrapping remains pending. `SimulationNotice` remains a separate fictional-material notice.

These findings establish that semantic-token work alone has not delivered 1:1 parity. A first incremental migration step binds the authenticated workspace's legacy surface/text/border/accent variables to the approved light/dark spec tokens in `src/theme-a11y-overrides.css`. Common workspace headings, body introductions, form labels/inputs, buttons, and panel radii now use the spec's semantic type and control metrics (with mobile type/button sizing). Common workspace status pills now use transparent fills and semantic warning/success/info/brass outlines as specified. Component-specific hard-coded colors, dense labels, navigation, overlays, and page-specific measurements remain to be migrated and visually checked. No blanket CSS replacement has been made, because that could break established layouts and would not be evidence-based without per-screen comparison.

## Design comparison checklist (not yet passed)

For each screen/variant in the specification and skeleton HTML:

1. Compare hierarchy, labels, copy, controls, shell, column/grid arrangement, spacing, card dimensions, and responsive reflow.
2. Compare semantic light/dark tokens, status colours, contrast, borders, elevation, type scale, and focus/hover/disabled/selected states.
3. Verify loading, empty, success, error, and permission-denied variants; dialogs/sheets; mobile adaptations; reduced-motion behavior.
4. Compare direct URL, refresh, back/forward, keyboard/touch, and expected role gates.
5. Record screenshot/evidence, viewport, role, route, pass/fail, and remaining discrepancy in `MVP_REMAINING_WORK.md`.

## Screen-ID crosswalk (source-level; rendered parity still untested)

| Spec IDs | Current component/state | Status |
|---|---|---|
| P01 | `LandingPage` | Present; visual comparison pending |
| P02 | `MembershipPage` public plans | Present; compare against pricing board |
| P03 | `AuthScreen` Register | Present; degree choices now match four spec radio cards, year is a fixed select. Still lacks searchable institution combobox, full custom validation/error summary, 60-second resend behavior for P04, and browser interaction acceptance |
| P04 | `AuthScreen` Check email | Present in-flow and directly at `/register/sent`; masks the in-memory address when available, clears the password before returning to registration, and gives a Contact action. Resend remains unavailable without a backend endpoint; browser refresh/registration acceptance remains pending |
| P05 | `AuthScreen` Verify email | Accepts `/verify/:token` and query-token flow, removes token from the address bar, and now shows a success state with “Continue to payment” without signing the visitor in. New-link resend flow is absent because no resend API was found; invalid/used/expired errors now offer Contact support rather than promising a resend. Browser expiry/error and signed-in return behavior remain unverified |
| P06 | `AuthScreen` Login | Present; current route `/login` instead of spec `/signin` |
| P07 | `AuthScreen` MFA verification | Present at specified `/signin/code`; legacy `/mfa/verify` remains an alias. Browser challenge/return flow remains unverified |
| P08 | `AuthScreen` Forgot password | Present |
| P09 | `AuthScreen` Reset password | Present; accepts `/reset/:token` and query-token flow, then removes the token from the address bar. Browser invalid/expired token flow remains unverified |
| P10–P11 | `LegalPage` privacy/terms | Present; compare legal content/layout |
| P12–P13 | `PublicInfoPage` cookies/contact | Present; visual/content review pending |
| P14 | `App` not-found state | Present; compare `/404` design and role actions |
| P15 | `AppErrorBoundary` root render-failure card | Partial; has safe generic copy, retry, home/contact actions and no on-screen stack trace. It does not claim unsaved work is preserved; no server-linked reference ID/logging contract exists yet |
| P16 | `AuthScreen` session-expired state | Partial: `/signin?expired` and `/login?expired` resolve to a reauthentication form; unauthenticated protected-route visits retain the return URL in session storage. Copy does not claim drafts were saved. Focus moves to the password field. Prior email from the current App memory is prefilled on authenticated-session expiry; the return action is generic (“Sign in and return to your work”), not page-specific, and 401s redirect to the session-expired screen rather than a reauthentication sheet |
| P17 | `AuthScreen` sign-in paused | Present structurally: `/signin?locked` and `/login?locked`, server `Retry-After` countdown persisted in session storage, reset route. Visual/device acceptance pending |
| P18 | accept staff invite | Missing |
| M01 | `MembershipPage` creates order, shows reference/instructions, accepts proof | Partial; lifecycle states are embedded, not screen-specific |
| M02 | `MembershipPage` proof-success notice | Partial; inline status, no dedicated receipt view |
| M03 | `MembershipPage` provisional access notice | Partial; inline status, no dedicated waiting state |
| M04 | Payment needs attention | Partial: rejected orders remain in history and now expose the administrator review note, with safe generic contact-support fallback when no note exists. No resubmission/reconciliation flow is enabled because the backend only accepts proof for `AWAITING_PROOF`; a product/API contract is still needed for resolution. Browser acceptance pending |
| M05 | `MembershipPage` plans/access | Present in broad form; compare inactive state to board |
| S01 | `MemberOverview` | Present |
| S02 | `MemberTasks` list | Present |
| S03–S08 | `MemberTasks` selected-task workspace, six stage buttons and content blocks | Present in-page; no parameterized stage URL. Mobile stage navigation opens as an Escape-closeable bottom sheet. Response editing is now in stage 5 (Draft memo) with a 2-second autosave and word count, and stage 6 is a read-only review/confirm state with Keep editing and Submit memo; however it uses structured response fields rather than the spec's single memo editor, has no task-configured word-range guidance, and omits the documents/decision summary. Visual/device parity remains to verify |
| S09 | `MemberTasks` submission notice/status and list row receipt label | Partial; no dedicated receipt screen or route |
| S10 | `MemberFeedback` list | Partial; no per-matter feedback destination |
| S11 | `MemberProgress` | Present |
| S12 | `MemberNotifications` | Partial; current items are derived from submissions/orders, with no read/unread state, “Mark all read”, or four email-preference switches. No preference endpoint/schema was found in the searched `src`, `server`, or migrations, so controls need a real backend contract rather than cosmetic toggles |
| S13 | `AccountSettings` | Present |
| S14 | `AccountPasswordPage` | Present |
| S15 | `AccountExportPage` | Present |
| S16 | `AccountDeletionPage` | Present as request flow; irreversible action remains gated on legal/Information Officer approval |
| S17 | `MemberTasks` empty state | Likely in component; verify exact no-matter copy/layout and permissions |
| S18 | No matching lapsed-task component/state identified | Missing or not mapped |
| K01 | `MarkerWorkspace` queue | Present |
| K02 | `MarkerWorkspace` submission review interaction | Present in-page; now uses the R9 two-column work/score layout, with responsive single-column/tablet and sticky mobile scoring actions. Releasing feedback requires a focus-managed confirmation dialog; after release it stays on a read-only review with a Published pill. Still lacks the `/marker/review/:id` route, five-criterion 0–4 rubric model, full publish states, and visual/device acceptance |
| K03 | Marker calibration placeholder in `App.tsx` | Explicitly incomplete |
| K04 | Responsive marker review | Not verified; no distinct mobile variant identified |
| A01 | `AdminOverview` | Present |
| A02 | `AdminTaskManager` task list | Present |
| A03 | `AdminTaskManager` combined builder form | Partial; blocks, model answer and release policy, dates are present in one long form |
| A04 | Rubric editor | Missing; no rubric editor or rubric controls identified in `AdminTaskManager` |
| A05 | Model answer editor | Partial; model answer is a field inside the combined builder |
| A06 | Release schedule | Partial; open/due date fields are inside the combined builder; no separate schedule view identified |
| A07 | Student preview mode | No matching view identified |
| A08 | Cohorts | No matching view identified |
| A09 | `AdminMembers` | Partial; member list exists, but no invite/resend controls were found in the component |
| A10 | `AdminAudit` | Present |
| A11–A12 | `AdminPayments` queue and in-page review modal | Present/partial; payment detail is modal, not direct route |
| A13 | `AdminSettings` plus membership plans | Present/partial; compare banking details/plan settings against full board |
| A14 | Staff MFA exists in shared `AuthScreen` | Partial; recovery-code step now has copy/download and explicit saved-confirmation gating, but no dedicated admin security screen/route or full spec MFA QR/box layout |
| A15 | `AdminPrivacy` | Present |
| E01–E12 | Server email templates and notification workflows | Not part of the browser screen crosswalk; email design parity needs separate template comparison |
| O01–O08 | Shared overlays/states | Partially represented by modal/menu/status components; needs overlay-by-overlay crosswalk and keyboard/device verification |

Statuses mean implementation structure only, not visual acceptance. “Present” does not mean it matches the skeleton or is functionally accepted.

## Next actions

1. Resolve product/technical contracts for confirmed gaps that cannot be cosmetic: member matter deep links and receipt state, payment rejection/attention state, notification read/unread plus four preference toggles and backend persistence (marketing default-off), marker calibration, and task rubric/preview/cohort/invite/security views.
2. Complete the remaining component-level crosswalk for uncertain flows and decide which parameterized routes are required versus intentional in-page interactions. Do not add fake controls or placeholder data to simulate absent APIs.
3. Prioritize high-traffic member matter and payment flows, then marker review and admin authoring. Keep deletion behind legal approval.
4. Run visual comparisons against the supplied skeletons on desktop and mobile, then both themes; fix measured discrepancies iteratively.
4. Keep account deletion behind legal/Information Officer approval. UI copy/appearance review does not constitute approval to enable deletion or retention behavior.

### Authentication rate-limit states
Registration, login, password-reset, and MFA flows handle their API 429 codes with Retry-After countdowns; where specified, actions are disabled during the active wait. Registration, password-reset and MFA deadlines persist per tab and are recalculated from absolute deadlines; login retains its expiry state for the paused view. MFA code entry is disabled and cleared during a challenge lock. Server thresholds remain unchanged (registration 5/hour, login 8/15 minutes, password-reset 5/hour shared across request/reset, MFA 5/15 minutes). API-client tests verify 429 codes and Retry-After parsing without dispatching session expiry. Auth error mapping now gives human-readable guidance for invalid/expired verification, reset, and MFA challenge codes rather than exposing raw machine codes. TypeScript, 49 tests and production build pass. Rendered browser, device and assistive-technology acceptance remains pending.

### Sign-in paused view
`/login?locked` and `/signin?locked` resolve to the paused state; `/signin` aliases login. The visible timer updates every second; a polite live-region update is made at entry and every ten seconds, with focus moved to the H1. Known-duration lockout disables or removes sign-in shortcuts; Reset password is the primary action, with a secondary return/wait action. A no-deadline direct lockout URL returns to sign-in rather than inventing a countdown; if throttling remains active, the server supplies the actual Retry-After on the next attempt. A known expired deadline displays the informational “You can sign in again” state. Browser/device/screen-reader acceptance is still outstanding.

### Matter workflow reliability and focus handoff (source-level update)
- `MemberTasks`, `MemberFeedback`, `MemberSubmissions`, and `MarkerWorkspace` ignore stale detail responses when a user changes selection or returns to their list before requests finish. Marker review timing is best-effort stopped when a detail request becomes stale.
- Keyboard focus moves to the newly rendered matter/review/submission heading on selection and stage change, and returns to the original list button when exiting (with a queue-heading fallback when a refresh removes the marker row).
- Source checks, all 49 automated tests, and production build pass. These interactions still require manual keyboard/screen-reader and browser verification; they do not satisfy the pending rendered/device acceptance.

### Admin list/builder reliability (source-level update)
- `AdminMembers` and `AdminAudit` ignore out-of-order search/filter responses; member role filtering retains the current search term. `AdminPrivacy` similarly guards overlapping refreshes.
- `AdminTaskManager` blocks opening a new builder during an in-flight edit/save, separates marker-list errors from task errors, and guards marker retries against stale results. `AdminSettings` prevents refresh during a plan save.
- These are state-management/interaction safeguards from source inspection, not rendered or browser acceptance. Manual admin-role, keyboard, and responsive review remains open.
- `AdminMembers` search, role filter, and submit controls now stack full-width below 600px to reduce narrow-screen overflow risk; source-level change only, verify at 320px and 375px widths.
- `AdminAudit` search/filter controls now reflow for narrow screens and the refresh icon control has an explicit accessible name. Verify visually at 320/375px and with a screen reader; source checks are not acceptance.
- `AdminTaskManager` header actions now stack at narrow widths; `AdminAudit` filter controls reflow and refresh has an accessible name. Verify on small mobile widths and assistive technology; no visual acceptance is claimed.
- Admin Members, Admin Payments, and Task Library row layouts now reflow below 600px: details and selectors avoid fixed-width overflow, and action controls remain touch-sized. This is CSS/source-level work; visually verify on actual narrow viewports and both themes.
- Admin Task Builder focus now enters the editor heading on open and returns to its trigger on close/save. Confirm keyboard and screen-reader behavior manually; no browser acceptance is claimed.
- `.review-btn`, `.icon-btn`, and `.filter-chip` controls in the authenticated workspace now have a 44px minimum target (icon buttons minimum width too), aligning with the screen-spec touch metric. Verify visual density, overlap, and focus rendering across breakpoints/themes.
- Auth inline actions, sign-in footer actions, and Terms/Privacy consent links now meet a 44px minimum touch height. Verify mobile wrapping and focus presentation manually.
- Account deletion request-status loads and Account Settings membership-order loads now ignore stale out-of-order replies. The legal/Information Officer approval gate for actual deletion remains unchanged. Verify retry behavior in browser; source validation only.
- Account export history loads now apply only if they are the latest request; downloads are serialized to keep per-item busy feedback accurate. Test under slow network and repeated clicks in browser.
- Admin Task Library Refresh is now unavailable during task save/publish/assignment operations to avoid overlapping list snapshots; confirm in the browser with slow API responses.
- Admin Privacy request buttons now serialize updates while a request is busy, avoiding overlapping actions under a single busy-state model. Verify with rapid clicks in browser.
- Account profile editing now reuses the fixed five study-year options from registration and surfaces an existing nonstandard value as a preserved current option, avoiding destructive migration. Verify legacy-value selection and mobile rendering.
- Auth email/password inputs explicitly disable autocapitalization and autocorrection; email spellcheck is disabled. Verify mobile keyboard behavior across target browsers.
- Member Tasks refresh and Member Notifications fetches now apply only the latest concurrent response. Browser/slow-network response-order checks remain required.
- Member Feedback and Member Submissions list fetches now use latest-request guards; verify retries and delayed response ordering in browser.
- Added latest-request guards for Admin Payments, Admin Overview, and Admin Settings data reloads; Admin Members and Admin Audit already guard search/filter loads. Verify stale response handling in browser under throttled network.
- Admin Task Library task reloads and Marker Workspace marking-queue reloads now apply latest-request results only; Admin Privacy request list already used a sequence guard. Verify with rapid refresh and delayed server responses.
- Payment proof download has explicit loading feedback and duplicate-click protection distinct from review-save state; verify authenticated download and error recovery in browser.
- Added a member-facing refresh action for pending/in-review account-deletion status so officer updates can be checked in place. The legal approval gate remains unchanged; verify loading/focus transitions and status updates in browser.
- Member Tasks now serializes explicit save/submit behind an in-flight autosave so delayed draft writes cannot arrive after the final submit. Verify with network throttling while editing and submitting.
- Autosave requests are serialized as well as awaited by explicit final saves/submissions, avoiding out-of-order persistence during prolonged network latency.
- Privacy and payment admin list refresh controls now disable during their in-flight row mutation/download operations to avoid disrupting active workflows; verify by rapid clicks in browser.
- Account deletion status refresh control is disabled while offline, avoiding a knowingly failing request; confirm online/offline transitions and accessible status feedback in browser.
- Generated account export downloads now use an attached temporary anchor before click; verify download completion and URL cleanup across supported desktop/mobile browsers.
- Account Password credential fields now disable autocapitalization, autocorrection, and spellcheck to avoid mobile keyboard alterations; verify keyboard/password-manager behavior on target devices.
- Admin Members directory controls now prevent refresh/filter changes during role/status mutations; validate role changes and directory refresh under slow responses.
- Muted status pills now map to the muted text token rather than brass, distinct from warning/success/info pill semantics. Review contrast in both themes and on all surfaces before acceptance.
- Global `prefers-reduced-motion: reduce` rule now disables CSS animations in addition to transitions/smooth scrolling, including the public pricing skeleton pulse; verify all routes in OS reduced-motion mode.
- Account Password form now has accessible independent show/hide toggles for all three password inputs; verify toggle names, focus retention, and masking behavior manually.
- Account Password form reports and prevents an unchanged password before sending a request; server-side password/session policy remains unchanged.
- Added a clearly labeled local-only member membership simulation in Account. It is exposed only in Vite dev when the API is run through `npm run dev:api`; server routes require `NODE_ENV=development` plus `ENABLE_DEV_MEMBERSHIP_SIMULATION=true`, set a session-only flag, and bypass only practical-access middleware. No payment/order/entitlement records are written. Production output omits the control and server middleware cannot honor the flag in production. End-to-end local verification remains pending.
