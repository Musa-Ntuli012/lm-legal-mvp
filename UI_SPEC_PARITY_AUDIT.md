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

## Active member UI parity pass (priority reset)

User direction: prioritize the complete signed-in member UI, systematically finding and fixing mismatches against both skeleton HTML and the screen specification. This supersedes the earlier one-screen-at-a-time focus. Work may include member-facing markup and styling needed for visual parity, while backend policy/flows remain out of scope. No 1:1 acceptance claim until every applicable route/state and responsive variant is compared in a rendered browser.

### Member scope and known high-priority parity gaps

- S01–S02: page counterparts exist; mobile card/action refinements are source-only changes and still require screenshot review against the skeletons.
- S03–S08: currently consolidated into a generic six-stage workspace rather than their distinct specified stage compositions. `MemberTasks` renders task blocks as generic eyebrow/title/paragraph/list; document selection/viewer, question option-card UI, decision summary, memo editor details, and dedicated stage-specific visual patterns are not represented as specified. Existing CSS typography refinements do not close those structural gaps.
- S09: no dedicated submitted-receipt screen; submission is surfaced as inline notice/status and list state.
- S10: feedback list/detail is a partial counterpart, not the specified per-matter feedback route/state.
- S11–S18: source crosswalk and responsive/state comparison must be completed screen by screen, including account, notifications, export, deletion, no-matter, and renewal states.
- Member shell: verify top bar, provisional banner, mobile bottom navigation, account menu, and safe-area spacing against R2 and both skeleton sets at desktop/tablet/phone widths.
- Global authenticated UI: existing static audit records palette, typography, control-size, and status-pill mismatches in legacy selectors. Treat these as shared member-shell/component work, not as isolated local card tweaks.

### Required evidence for closure

Maintain per-screen and per-viewport pass/fail notes (desktop 1440/1024, tablet 768, phone 390/360/320 as applicable), inspect default/loading/empty/error/permission states, and compare against both the skeleton and written spec. Source checks/builds are not visual acceptance. If browser tooling remains unavailable, identify that limitation and leave rendered parity explicitly unaccepted.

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

## Design-only focus update (2026-12-14)
The current work phase is now UI design and specification parity only. Gap analysis and end-to-end functional testing are deferred to a later phase. First visual-system implementation from this phase adds preference-aware CSS variants for `prefers-contrast: more`, `prefers-reduced-transparency: reduce`, and Windows forced-colours mode across shared surfaces, controls, status pills, dialogs and focus rings. Source build/check/test pass, but no visual or browser acceptance is claimed; inspect these variants against the specification in high-contrast, reduced-transparency and forced-colour environments.
- S13 Account theme choices now use three equal raised option cards (48 px, 12 px corners, selected brass border) on desktop/tablet and stack as full-width cards on phones, matching the written screen spec more closely than the former pill controls. Source-only validation passed; visual comparison remains pending.
- S14 Change Password presentation now uses the spec's 480 px centred raised card and full-width primary action, with the secondary cancel action below; phone card padding and full-width 48 px actions align more closely to the screen description. This is CSS presentation only; verify desktop/tablet/phone layout visually.
- S15 export card now follows the spec's desktop 64 px and tablet 40 px top offsets and uses the specified 24 px desktop heading (26 px phone override remains). Source build/check/test passed; visual/device comparison is pending.
- S16 Delete Account card now follows the specified desktop 64 px and tablet 40 px offsets and 24 px desktop heading, retaining the phone-specific 26 px scale and bottom-sheet dialog treatment. Accurate legal copy remains as written rather than replacing it with unapproved deletion promises. Visual viewport comparison pending.
- S12 Notifications visual pass: transformed repeated standalone notification cards into one raised list card with hairline-separated 64 px rows, compact icon alignment, and 15 px title typography; mobile retains a single list surface and wraps action links below content. No unread/preferences behavior was added in this design-only pass. Rendered comparison pending.
- P02 Pricing responsive plan geometry now matches specification: two equal cards with 20 px gutters on desktop/tablet, 24 px tablet card padding and 36 px tablet price, then single-column 12 px-gap cards on phones with 34 px price. Source validation passed; compare rendered page at 320/390/768/1024+ widths.
- P01 Landing hero display headline now steps down to 34 px at 320–359 px, matching the specification's narrow-phone treatment and reducing wrap pressure. Visual check at 320 px remains pending.
- S13 Account page now uses consistent 24 px card padding and 22 px desktop section spacing, tightening to 16 px card padding and 14 px gaps on phones per the written page rhythm. Source checks passed; visual comparison pending.
- S01 Dashboard mobile refinement: informational-card actions stretch to full card width and center their labels, matching the phone layout specification. Source checks passed; rendered verification pending.
- S02 Matters mobile table cards now use the specified 15 px title scale and full-width centered 44 px action button, preserving the stacked card treatment and narrow-width readability. Source checks passed; rendered verification pending.
- S03–S08 shared matter-stage card: progress track refined to 6 px with 3 px corners; brief body measure capped at 680 px and line-height set to 1.5. Source checks passed; visual verification pending.
- Shared S03–S08 rich-text brief spacing: paragraphs now have 12 px separation and lists use 24 px indent, 6 px item spacing, and the same 1.5 line measure. Source validation passed; visual check pending.
- S07–S08 response panels use a consistent 14 px internal content rhythm across autosave status, answer fields, review state, and actions. Source checks passed; rendered review pending.
- S12 empty state refinement: the caught-up state now uses the specified 56 px brass-outline bell, centered hierarchy, and spec copy. This addresses only the empty-state visual; unread/read rows, preferences, and notification persistence remain parity gaps. Source checks passed; rendered comparison pending.
- S11 Progress responsive stat grid: third actual-data metric now spans both columns at tablet and phone widths; at <=359 px the metrics stack one column, matching the specified reflow. The screen remains partial: marks-by-week chart, average/on-time metrics, matter-row links, and portfolio export are not implemented by the current data/UI contract. Source checks passed; rendered comparison pending.
- S17 no-matter dashboard state: added a brass-outline document icon, spec headline/copy, “See past matters” action, and desktop/tablet/phone card minimum heights/padding. Trigger remains “no currently published task” rather than entitlement/schedule-aware holiday states; timed release refresh and S18 renewal state remain open. Source checks passed, visual comparison pending.
- S10 Feedback detail visual pass: published rubric scores now lead with a dynamic total card, criterion meters expose labelled values and show per-criterion comments, followed by marker comments and the member submission. Responsive score/card spacing follows desktop/phone sizing. Still partial: no mark date/late pill, marker-summary headline, memo anchors, model-answer release block, or ask-a-question dialog; score denominator reflects current rubric length rather than being forced to 20. Source checks passed; rendered comparison pending.
- S03–S08 stage workspace pass: stage H1 labels now follow the screen-specific spec (associate email, source documents, questions, choose your path, draft your memo, ready to submit). S04 source blocks now render as an accessible tablist with one document viewer panel at a time and responsive chip/panel styling. This does not yet deliver read-count tracking, PDF page handling, single-question radio cards, decision locking/branch reply, rich memo editor/tooling, submit checklist/deadline panel, or dedicated stage routes. Source validation passed; rendered comparison pending.
- Follow-up S05/S06 visuals: builder-provided question and decision options now display as responsive raised choice cards with numbered markers. They remain informational only, not selectable radio groups; answers/decision locking are still gaps. TypeScript, 49/49 tests, production build passed; rendered comparison pending.
- S07/S08 form presentation: memo-stage textareas now have larger reading/writing geometry and type; final-review answer fields render as distinct raised subcards. This improves input/review hierarchy but does not replace the required single rich-text memo editor or submit checklist. Source validation passed; rendered comparison pending.
- S04 Documents follow-up: selected document counts as opened after 2 seconds; opened tabs show a check; the viewer reports “Opened x of n”, has next/wrap-to-first navigation, and shows a non-blocking reminder before continuing. This aligns with the specified reading affordance; keyboard arrow/Home/End tab navigation, PDF page rendering, and offline persistence remain pending. Source checks passed; rendered comparison pending.
- S05 Questions interaction pass: now renders one task-builder question at a time, accessible radio-card choices, answered count, required-choice guidance, Back/Continue, and final transition to Decision. Answers are held only in current component state; they are not persisted/autosaved. “Continue” wording is used rather than claiming saved. This is a UI interaction scaffold, not accepted end-to-end parity. Source tests/build pass; rendered comparison pending.
- S06 Decision interaction scaffold: builder decision options now render as accessible radio cards, require a choice, offer the specified warning and confirmation dialog, then show a locked local summary and continue to Draft memo. This lock is only in component state and is not persisted; follow-up client branch content is not rendered. Escape/focus management and server persistence are not implemented, so this is not end-to-end parity. Source tests/build pass; visual comparison pending.
- S08 Submit review refinement: final review now includes a three-item status checklist (question count, locally locked decision, memo response completion/word count) and a deadline notice when due_at exists. Because question/decision values are component-local and no task word-range or remaining-time presentation contract exists, this is a visual/interaction approximation only; do not present its checklist as persisted state. The actual submission action and server behavior were not changed. Source checks passed; rendered comparison pending.
- S03 Brief refinement: task scenario content now presents inside an email-style panel with sender/subject metadata, capped reading width, paragraph treatment, and the helper line specified for stage 1. Sender text is a fixed generic “Senior associate”; task-configured sender metadata and richer content structure remain unavailable. Source checks passed; rendered comparison pending.
- S04 accessibility refinement: document tablist now uses roving tabindex and supports ArrowLeft/ArrowRight, Home, and End with focus moved to the activated tab. Focus/keyboard behavior still needs browser/assistive-tech verification. Source validation passed; rendered comparison pending.
- S06 confirmation accessibility improvement: decision dialog now reuses the Escape-close/focus-trap hook, moves focus into the dialog, restores focus to its trigger, and cycles Tab within it. Browser keyboard and screen-reader verification still required. Source tests/build pass; visual comparison pending.
- S09 submitted receipt UI: submitted members now get a centered receipt card with success mark, status-dependent next-step copy, submitted timestamp, current response word count, Back to matters, and expandable read-only response. It remains in-page (no dedicated route), lacks receipt reference/PDF download, and uses available fields only. Source tests/build pass; rendered comparison pending.
- S10 Model answer: feedback detail now loads the member-visible task model answer and shows the released reading block or locked-release treatment; a distinct load failure is shown rather than misrepresented as unreleased. Compare-with-memo dialog/tabs remain absent. Source checks passed; rendered comparison pending.
- Six-stage content mapping correction: Brief now shows both scenario context and the senior-associate email; Documents now contains document blocks only (rather than moving the email there). The 2-second opened counter likewise counts document blocks only. This better matches the S03/S04 responsibility split; source checks passed, rendered comparison pending.
- S07 memo references: Draft memo now surfaces the task's source-document chips and navigates back to the matching document tab; when a decision has been locally locked, a read-only decision summary appears. This is an in-page navigation approximation, not the specified document dialog; a locked decision remains ephemeral. Source validation passed; visual comparison pending.
- S05 question flow correction: radio group is labelled by the question; question number is announced politely; Back on question 1 now returns to Documents, while later Back controls move to the prior question. At <=359 px action buttons stack full-width to avoid narrow-label overflow. Answers remain local and unsaved. Source checks passed; rendered/keyboard comparison pending.
- S07/S08 stage content hierarchy: drafting and submission instruction blocks now receive separate sunken instruction-panel treatments with responsive typography, distinguishing guidance from editable/review content. Source checks passed; visual comparison pending.
- S02 Matters phone action affordance correction: the row is a single outer button, so the prior nested-button selector could never apply. Replaced it with a full-width, centered 44 px CTA-like span inside the tappable card, preserving valid non-nested interactive markup and the specified stacked hierarchy. Source checks passed; rendered comparison pending.
- S11 stat-card correction: desktop Progress now uses three equal columns (removing the inherited empty fourth column), spec-aligned 40 px stat figures and 24 px card padding; tablet/phone reflow remains two columns with the third spanning, then one column at narrow phones. H1 changed to “Your progress.” Source checks passed; rendered review pending.
- S07/S08 narrow-phone action fit: at <=359 px, response-panel actions now stack in full-width 48 px controls instead of compressing two labels into one row. Rendered 320 px check remains open.
- S07 word-count presentation: visible memo response word count now updates immediately; the polite screen-reader announcement remains debounced to reduce chatter. It does not yet apply configured 300–500 word guidance or within-range success/warning state. Source checks passed; rendered verification pending.
- S07 task word-range feedback: Draft memo reads an explicit “N to M words” or “N-M words” instruction from the task drafting block and displays live word count with within-range success or target guidance. It does not enforce the range on navigation/submission; editor remains structured textareas. Source validation passed; visual review pending.
- S09 receipt status messaging: distinguishes Received, In review, Marked-but-unreleased, and Feedback published using current submission state, so the closure card no longer implies all non-released work is awaiting its first review. Source checks passed; rendered review pending.
- S01 loading state: dashboard now skeletonizes the current matter, two half-cards, and recent-notifications list rather than showing one generic skeleton card. Skeleton shimmer falls back to static fill under reduced motion. Data/state parity still pending review in browser.
- S01 dashboard state copy: when feedback is absent the card now has no dead-end View feedback action, matching the specified no-feedback state. A due-soon banner and hour-based pill now appear under 24 hours before due_at; due-time behavior still needs live-clock/browser review.
- S02 open-matter hierarchy: the newest published task when still open now gets its own featured raised card above the historical table; it is removed from the table to avoid duplication. Desktop/tablet action pair and stacked full-width phone actions added. This uses API ordering and status, not a distinct current-week entitlement marker; rendered comparison pending.
- S11 loading hierarchy: replaces generic loading text with three stat skeletons, six 40%-height placeholder bars, and five activity-row skeletons; phone/tablet grid adapts and reduced-motion disables shimmer. Feedback score chart, export control, and empty-state CTA remain unimplemented.
- S10 detail loading: replaced plain “Loading your submission” text with a score-card, five criterion-row, and comment skeleton layout; mobile stacks criterion placeholders and reduced motion disables shimmer. Data-backed score headline/date, late pill, anchored comments, ask-question flow, and compare dialog remain open.
- S12 loading: notifications loading now sketches five list rows and four email-preference toggles, responsive for phone and static under reduced motion. The API-backed email preference controls and mark-read state are still absent; current notification data is synthesized from submissions/orders.
- S13 membership-row loading: replaced plain loading sentence with three-line value skeleton and reduced-motion fallback. Broader S13 gaps remain: email change, actual Information Officer contact, open-export status, and spec-aligned account grouping.
- S14 password page copy: heading now “Choose a new password”, helper uses the spec's memorable-phrase guidance, wrong-current-password error is specific, and submit action reads “Update password”/“Working…”. Existing strength meter/leak check are unavailable and were not fabricated; rendered comparison pending.
- S16 deletion request status loading now uses a form-card skeleton with warning-panel and action placeholders, responsive on phone and static under reduced motion. Existing Information Officer approval gate remains untouched; rendered review pending.
- S17 no-matter state copy now explicitly reassures “There is no matter open this week” and says the member will be emailed when the next matter is released. We intentionally do not assert a Monday release time because member task API currently exposes no future schedule data; timed refresh/open announcement remains unimplemented.
- S01 due-soon timing: deadline-hour pill and banner now recalculate once per minute while the document is visible, so an open dashboard transitions without manual refresh. This does not re-fetch task release changes; no 5-minute polling was added because it would be functional/network behavior beyond this UI pass.

## S01 Dashboard focused full-page pass (latest)
- Compared current member overview against S01 states and layout spec. Added visible offline status, differentiated active submitted/awaiting-mark matter with a brass state and receipt action (rather than inviting resubmission), aligned greeting summary to submitted status, extended recent activity to three desktop/two phone rows, and kept due-soon clock live per minute.
- Existing skeleton/current, no-matter, feedback/progress cards, provisional shell banner, responsive dashboard card rules reviewed at source level. Known data gaps remain: member API does not expose stage progress/autosave timestamp, scores/average, event notification feed/times, future schedule, entitlement end; therefore those exact visual data claims are not fabricated. S18 task-ended view is not inferable from current task payload.
- Source-level check/tests/build pass. No browser/device rendering acceptance claimed.

## S02 Matters focused full-page pass (latest)
- Added skeleton open-matter card plus four responsive row-card placeholders, and a specific first-matter empty state. Filtered-empty copy now includes Show all. Filter chip group now supports left/right arrow movement and politely announces visible matter count. Fixed open task card visibility so it appears only on All/Open filters, never alongside a contradictory zero-results state for Awaiting mark/Marked.
- Previously-added featured open matter is newest published open task (approximation; current-week flag absent), separated from history to avoid duplicates. Table/featured card/actions responsive styles are in place; statuses reflect submission state. No data for future hidden title/schedule or score columns is invented.
- Validation passes; browser rendering/device checks not performed.

## S03 Matter Brief focused page pass
- Replaced generic detail loading/error blocks with responsive stage-workspace/email-panel skeleton and an explicit retryable “We could not load this matter” state. Brief email/scenario text now splits blank-line-separated source copy into readable paragraph blocks while retaining authored inline newlines. Existing two-column desktop stage navigation, tablet strip, phone stepper sheet/sticky actions, email metadata/helper and stage-progress header were retained.
- Data limitations remain for rich text semantics (source block is plain text), future release state, and server-backed per-member stage progress; these are not fabricated. Source checks/tests/build pass; rendered review remains pending.

## S04 Documents focused page pass
- Made selected document tabs scroll into view automatically (supports the phone horizontal strip). Document viewer copy now splits blank-line-separated source text into readable paragraphs. Opened-all count gets success styling and tick; the incomplete reminder remains only while needed. Added connectivity notice. Read-only submitted submissions no longer show stage-advance navigation. Stage-2 action label now explicitly says “Back to brief”.
- The current task payload carries text blocks only (no PDF page assets or per-document load status), so PDF rendering/failure retry and offline persistence cannot be completed from member UI data alone. Source checks/tests/build pass; rendered review pending.

## S05 Questions focused page pass
- The active question number is now the stage H1, with a separate polite live announcement when moving questions. Native radio-card group now names itself from the prompt; prompt, answer cards, count and required guidance are visually distinct. Actions use spec labels (“Save and continue”, “Save and go to decision”); phone action controls stick above the bottom tab bar and stack cleanly at 320 px. Existing one-question-at-a-time sequence/back behavior retained.
- Important gap: choices remain component state only, not persisted/autosaved; we avoid false “Saved” claims because no dedicated answer persistence is implemented in this UI pass. Hint/document-link per-question schema also absent. Validation passes; browser rendering pending.

## S06 Decision focused page pass
- Aligns inner heading to “Your decision” under stage H1 “Choose your path”; explicit named radio group. Added required-path helper, Back action, disabled lock while offline, phone sticky actions and 320 px stacking. After confirmation, all choices remain visible/read-only, selected choice retains brass treatment and lock marker; unselected choices are muted and disabled. Read-only submitted matters suppress lock/advance actions.
- Decision persistence and client follow-up reply/timestamp are not available in member workflow payload; current lock remains in-memory only. No made-up client response or saved-time claim. Check, 49/49 tests and build pass; rendered review pending.

## S07 Draft memo focused page pass
- Review CTA now uses “Review and submit”, stays disabled at zero words with an explanatory reason, and Back to questions is available beside Save draft. Support cards are grouped and display side-by-side at tablet widths, stacked elsewhere. Offline banner now gives memo-specific sync guidance; range state and debounced accessible word count remain.
- Textareas remain structured/plain text rather than rich editor; no formatting toolbar, local offline draft guarantee, conflict dialog, or document-viewer dialog. Those require editor/state/schema work beyond visual-only UI. No hidden autosave data is claimed. Validation passes; rendered comparison pending.

## S08 Submit focused page pass
- Checklist now itemizes each unanswered question with a direct jump, decision state with a jump, and memo completion with a jump. Submit is gated on all visible questions answered, a locked decision, complete memo fields, online status, and no active submit; missing status has explanatory copy. Added “Read your memo again” expandable preview. Deadline banner now distinguishes past due and reports remaining hours/minutes, ticking once per minute through shared visible-page clock.
- Question/decision readiness still derives from ephemeral client state; block-specific policy for out-of-range submission is not exposed. In-app rendered checks pending; source validation passes.

## S09 Submitted receipt focused page pass
- Receipt date/time formatting now explicitly uses Africa/Johannesburg. Added a polite “Memo submitted” announcement, focused H1, late-on-time status pill derived from submitted_at vs due_at, late wording, and model-answer release guidance (distinguishes already available answer). CTA now goes to Dashboard.
- No receipt reference/copy/download exists in the current member submission payload, and offline receipt caching is not implemented; those elements remain unavailable and no fake identifier/PDF is presented. Check/tests/build pass; rendered review pending.

## S10 Feedback focused page pass
- Detail heading now labels feedback and uses explicit SAST submitted/published timestamps. Published detail shows a “Marked” pill and due-derived Late pill; pre-release text is specific and non-identifying. Added accessible, focus-trapped side-by-side memo/model answer comparison dialog with phone stacking. API response type now includes already-returned feedback_released_at timestamp.
- Ask-a-question flow, passage-anchored comments, marker summary headline, actual rubric aggregate semantics beyond sum-of-criteria, and robust offline retention remain unavailable/undefined. Check, all 49 tests, production build pass; rendered review pending.

## S11 Progress focused page pass
- Replaced generic activity feed with released-mark metric calculations, average normalized to /20, on-time denominator, accessible keyboard-focusable bar chart with textual data alternative, per-matter linked score/status rows, completion progress, print stylesheet and export action (browser print dialog lets member save to PDF). Added empty-mark CTA/state, offline notice with stale in-memory data, refresh/error handling and responsive stacked rows.
- Export currently uses browser print-to-PDF, not a generated downloadable PDF; it lacks criterion-level scores and published comments, and tasks-ended period state isn't exposed. Scores are loaded from member-visible submission/rubric endpoints; partial failures show unavailable metrics. TypeScript, 49/49 tests, build pass; browser/render/print review pending.

## S12 Notifications focused full-page pass
- Reworked the screen around a page-level notification list, conditional Mark all read, unseen “New” labels and brass dots, SAST time labels, responsive rows, preference switches, account link, empty state, responsive loading skeleton, offline disabling, and retryable errors. Read status is persisted locally by notice ID; preference display is persisted locally with Product news default false. Added honest notice that email choices are device-local only and do not yet alter actual delivery. Existing synthesized member notices from submissions/orders remain.
- Backend has no notification/read-receipt or email-preference API, so unread state is device-local, no nav badge sync, no server-side preference saving, and toggles do not change actual email sending. Thus UI pass is complete to current constraints, but end-to-end email preference behavior remains blocked. TypeScript, 49/49 tests, build pass; rendered review pending.

## S13 Account and your data — current pass
- Reviewed S13 spec and AccountSettings. Existing page covers profile/study detail editing, theme options, membership access dates, password route, export/deletion routes, and sign-out. Refined account cards/row hierarchy and small-screen stacking; added offline notice and disabled profile edit, export request navigation, and deletion navigation while offline. Updated Information Officer/30-day POPIA copy to avoid claiming a named officer is published. Existing email field is read-only with explicit support guidance; self-service verified email change is not implemented. Open export-request status on this page and true loading/saving state parity remain outstanding; verified Information Officer name/email remain blocked pending legal confirmation. TypeScript, 49/49 tests, build pass; rendered review pending. Not yet a completed full pass.
- Follow-up completion: added S13 open READY export-request detection via existing `/api/account/exports`; page now offers "View request" and shows a requested marker, with retry on lookup failure. S13 account UI pass is complete against available APIs. Backend/product limitations: no self-service email-change verification endpoint; Information Officer name/email await legal confirmation. Dialog focus trap and responsive behavior have source-level implementation only; rendered/browser review unavailable. All source-level checks pass.

## S14 Change password full source-level pass
- Reworked S14 into a centred R5 card matching specified copy/structure: current/new password only, password-manager autocomplete, in-field visibility toggles, minimum-length helper, inline strength meter/live message, full-width update action, signed-out note, and Back to account. Added phone/tablet responsive card sizing, 320px gutters, offline banner/action disabling, and countdown from API 429 retry metadata. Wrong-current errors are associated with and focus the current field; new-equals-current is called out explicitly; success uses the requested toast and existing server revokes other sessions/sends email.
- Limitation: there is no server-side known-password-leak check; meter is a local heuristic and discloses it is not a leak scan, so the spec's “not found in known leaks” claim is intentionally not made. Repeated lockout behavior is governed by the existing server policy; client displays returned retry interval. TypeScript, all 49 tests, production build passed; dist removed. Rendered/browser review unavailable.

## S15 Download your data full source-level pass
- Reviewed S15 route and current API-backed page. Refined card hierarchy/copy and phone header/back affordance; responsive history cards and 320px reference wrapping; success banner now announces requested/reference and the 30-day expectation, with loading focus; readiness rows show SAST expiry and audited signed-in download, seven-day validity. Existing offline handling, loading/error/retry states, backend 24h rate limit countdown, empty/history/expired/failed states retained. Server persists/audits the request, immediately marks export READY, queues email, and enforces once-per-24h; page accurately explains emailed secure link and sign-in requirement.
- Limitation: verified Information Officer identity/contact not yet supplied; page transparently notes this. Backend produces READY immediately so no distinct in-progress status exists. TypeScript, 49/49 tests, production build passed; dist removed. Rendered/browser review unavailable.

## S16 Delete my account full source-level pass
- Reviewed S16 and current privacy-request API. Preserved the critical approval gate: the member submits a request only; account deletion is not automatic. Refined warning and privacy-notice link, explicit paid-access/refund caveat, exact case-sensitive DELETE gate, two-step confirmation with Keep my account focused first, retry/rate limit/offline/loading states, and phone header/card/bottom-sheet layouts. Existing request states allow cancel only while PENDING, show review/completed/declined/cancelled states, and refresh status. Short D+8-character request reference shown; changes are audited server-side. Added 30-day review response copy as in the spec.
- Backend limitation: request creation does not currently queue a member confirmation email; page avoids promising one. Officer contact details/refund policy remain pending authorized company/legal confirmation. TypeScript, 49/49 tests, build passed; dist removed. Rendered/browser review unavailable.

## S17 No matter this week full source-level pass
- Completed the full dashboard empty-state comparison: greeting and intro, responsive 380/320/300 px state card with icon, past-matters action, latest feedback/progress cards, recent activity, offline/error/loading states, and initial H1 focus are present. Added five-minute visible-tab dashboard recheck and a polite "Heads up. Your matter is open." banner with primary Go to my matter action when the poll detects release. Kept copy truthful: matter list is refreshed and future release appears when published.
- Backend `/api/tasks` returns only already-PUBLISHED tasks for members, with no upcoming schedule/holiday calendar; no launch-notification mail is connected to publication. Therefore no scheduled Monday/time is shown and no email promise is made. Polling detects changes within five minutes while page is visible; browser is not claimed to be reviewed. TypeScript, 49/49 tests, production build passed; dist removed.

## S18 Tasks ended, renew source-level pass
- Added lapsed-entitlement detection to the signed-in dashboard from member order/entitlement dates (platform active while practical period ended). The notice uses actual plan length/end date and preserves feedback/progress/notifications; latest published feedback includes rubric-derived mark/comment when available. Added renewal actions (membership flow honors configured plans and existing open orders), pending-proof info/View my order state, non-interactive Tutorship/Career readiness Coming soon cards, and responsive/320px layout. No platform access redirects to membership (M05); provisional practical access continues through the existing shell banner.
- Added narrowly scoped read-only learning-history access middleware to GET `/api/tasks` and GET `/api/tasks/:id` for members with active platform entitlement. Submission/draft writes remain behind `requirePracticalAccess`, preserving practical task locks. No backend access policies were broadened for writes.
- Business limitation: current payment verification sets `platform_ends_at` and `practical_ends_at` to the same value, so ordinary paid orders do not yet produce S18's platform-only period. The UI supports distinct dates already represented in entitlements, but policy/checkout must define and issue that period before it appears for typical members. Renewal routes to Membership, where plan choice creates an order; no automatic default plan guessed. Source check, all 49 tests, production build passed; dist removed. Rendered review pending.

## Member dashboard/progress polish
- Removed the redundant dashboard "Due soon" alert because the matter card already displays a specific "Due in N hours" pill; corrected singular/plural hour copy.
- Added explicit vertical grid spacing between S11 progress dashboard panels and gap between phone matter cards, including empty-marks, matters list, and portfolio completion. Source check, tests and build pass; rendered review unavailable.

## Member UI acceptance checkpoint (user-confirmed)
- User reports the member UI has been checked and validated. Treat S01–S18 and the follow-up dashboard/progress/workflow/favicon corrections as visually reviewed and accepted by the user. Known business/API constraints remain as documented above; this does not convert those backend limitations into completed functionality.

## Admin UI phase
- Scope now moves to administrator screens, one page per full pass. A01 Overview and A02 Tasks list source-level passes are complete; rendered/admin acceptance is still pending.

## A03 Task builder source-level pass (current page)
- Continued the builder rather than moving to A04. Builder now has responsive palette/canvas/inspector, selected-block editor for persisted title/content/options, ordered block cards, mouse buttons and Space/arrow keyboard reordering with live announcements, locked published-version notice and start-new-draft seed, and explicit student preview dialog. Submit stays last; publish validates required block text and supported choice counts. Unsupported controls are not represented as saving.
- Validation after latest edits: TypeScript check, 49/49 tests, production build passed; dist removed. No rendered acceptance.
- API/route constraints: A03 remains integrated under Tasks, no task rubric builder/rich text/document upload/answer key/branching/version compare APIs exist; A04–A07 are separate upcoming pages. See `A03_PASS_NOTES.md`; do not imply those server capabilities are implemented.

## A08 Cohorts source-level page pass
- Added `/admin/cohorts`, responsive list/counts, create/manage sheet, name validation, verified-marker management, students list, no-delete policy and active-work warning. Added cohorts schema/API with protected audited mutations, and wired cohort targeting into A06 scheduling plus member/marker task/submission access.
- Validation: TypeScript check, 50/50 tests, production build passed; dist removed. Migration/PostgreSQL integration and visual review not run. A09 member management still needs a cohort assignment control for placing existing students. Current schema does not map individual submissions to assigned marker claims; warning is cohort-wide. See `A08_PASS_NOTES.md`.

## A07 Student preview source-level page pass
- Added `/admin/tasks/:id/preview`, launched from A06 Schedule. Sticky non-saving warning and Exit return behavior; preview loads task blocks and rubric/model answer without writing student data; six local stages, Student/Marker perspective toggle, disabled Submit, responsive stage rail/card/mobile student tabs. Includes empty/incomplete/loading/error/reference/retry/offline states and preview route coverage.
- Check, 50/50 tests, production build passed; dist removed. No browser/device visual acceptance claimed. Preview uses current plain-text generic block payload and cannot emulate unsupported rich-text/branch controls. See `A07_PASS_NOTES.md`.

## A06 Release schedule source-level page pass
- Dedicated `/admin/tasks/:id/schedule` with SAST-converted inputs, future-open/due-after-open validation and first-error focus, preview dialog, explicit publish confirmation/locked-version copy, scheduled read-only state and pre-open unschedule. Added protected transactional unschedule API with audit event. Draft list links to Schedule. Includes responsive skeleton/error/retry/offline/overlap/success states.
- A08 integration now adds cohort selection at schedule time and cohort-scoped member/marker access. Configurable grace period remains unavailable; UI shows fixed 0-minute grace. Validation: TypeScript, 50/50 tests, production build passed; dist removed. No browser/device visual acceptance claimed. See `A06_PASS_NOTES.md`.

## A05 Model answer source-level page pass
- Dedicated `/admin/tasks/:id/model` page uses the existing protected model-answer API; draft saves, published read-only state, accurate supported visibility rules, empty/locked states, responsive plain-text editor, debounced 1.5s autosave, Ctrl/Cmd+S, saved/working/error/offline states, preview-as-marker dialog and focus/Escape behavior. Draft task rows link to this page.
- API is plain text, so formatting toolbar/sanitization is not fabricated; policy labels reflect current API (after submission, after due date, immediate/manual), which differs from spec's “after mark published” option. 50/50 tests, check/build passed; dist removed. No visual acceptance claimed. See `A05_PASS_NOTES.md`.

## A04 Rubric editor source-level full pass
- Implemented draft rubric editing on dedicated `/admin/tasks/:id/rubric`, backed by existing `task_versions.rubric` JSONB: protected admin/owner GET/PUT, optimistic version check, published-version lock, and audited saves. UI has five fixed criteria at weight 4/20 total, level 0–4 descriptors capped at 400 chars, incomplete/completion counts, modal/drawer/sheet editing, keyboard escape and discard confirmation, focus movement, loading skeleton, error/retry, offline and saving states, responsive layouts, and active Tasks shell navigation. A02 draft rows link into this page.
- Validation: TypeScript check, 50/50 tests including route coverage, production build passed; dist removed. Build emits a chunk-size advisory. No browser/device visual acceptance claimed.

## A02 Tasks list source-level full pass
- Plain Tasks list with New task action, newest Week N first, All/Draft/Open/Archived filters/counts, title links, version/release/status/Open-or-Edit columns, helper line, phone card conversion/full-width action, tablet column widths, three-row skeleton, empty/error/retry/offline states. Archived details open read-only and offer “Start a new draft from this”. Existing builder remains integrated; A02 Open uses an in-page read-only dialog pending later A03–A07 builder page passes.
- Validation: TypeScript check, all 49 tests, production build passed; dist removed. No browser/device visual acceptance performed; user review pending.

## A01 Admin overview source-level full pass
- Reworked A01 around the specified four data-driven stat cards (active accounts, submissions this week, waiting for marks, late rate), SAST update time, Needs attention, and live/scheduled release rows. Added all-clear and loading skeleton states, responsive tablet/phone grids, offline banner, refresh/rate-limit affordance, H1 focus, row-level navigation, direct New task → task builder, Payments badge in desktop/mobile nav, and mobile Admin top title. Hides the duplicate legacy admin subnav on A01 so R4 remains the active shell.
- Expanded `/api/admin/overview` metrics: SAST week boundary, late ratio, payment-proof count, pending marking, submissions older than four weekdays, latest draft and two next live/scheduled tasks. Payment totals never expose amounts. Sorts live before upcoming scheduled work. Source check, 49 unit tests, and production build passed; generated dist removed.
- Backend gaps documented: no invitation table/API, so cannot truthfully show pending invite count/resend or offer an Invite people action (Manage users route remains); overview uses one aggregated API response so independent card-level failures/reference IDs aren't supported; weekday aging doesn't account for public holidays. The PostgreSQL integration suite and rendered/admin browser review were not run; user visual review is pending.

## A10 Audit log source-level page pass
- Replaced the basic recent-events list with a responsive append-only ledger: combined reference/action search, actor/action/outcome/date filters reflected in URL, 50-row pagination, SAST display, outcome pills, detail drawer/sheet, integrity check chip/warning, new-entry polling without moving rows, and owner-only CSV export that itself writes an audit event.
- Validation: TypeScript check, 50/50 tests, production build passed; generated dist removed. No PostgreSQL integration or browser/device visual acceptance claimed. Limits: export downloads directly rather than emailing a link; event outcomes and human references are constrained by existing audit producer data; daily integrity scheduling and retention duration remain deployment/business configuration. See `A10_PASS_NOTES.md`.

## A11 Payments queue source-level pass
- Replaced the bare order list with status chips/counts, reference/name search, channel and duplicate flags filters, 25-item paging, responsive table/cards, SAST times and expected-price amount, age/overdue treatment, loading/empty/error/offline states, 60s/focus refresh and new-row announcement. Added a 10-minute database-backed review lock and SHA-256 duplicate-file check for new proof uploads.
- Validation: check, 50/50 tests and production build pass; dist removed. Migration/integration and rendered review not run. Email proof is not supported; duplicate-reference checks are prevented by the unique reference constraint; legacy uploads have no stored fingerprint. The basic review dialog remains until the separate A12 pass. See `A11_PASS_NOTES.md`.

## A12 Payment detail source-level pass
- Added `/admin/payments/:id` as a deep-linkable A11 detail drawer/full phone page, order facts/history/locks/flags, safe raster-image preview and audited PDF/image download, statement line check (normalized reference + amount + date within 5 days), manual statement confirmation reason, payer-name confirmation, final verify/reject/withdraw dialogs, member notification/audit, and production stale-MFA reauthentication. Added full provisional-withdraw/new-proof lifecycle handling and statement-match unit tests.
- Validation: check, 54/54 tests and build passed; dist removed. PostgreSQL migration/integration and browser/device visual review not run. Limitations: no PDF rasterization/signed preview pipeline, no email-proof attachment path or historical price-version snapshot; reference-duplicate flag is impossible under current unique constraint. See `A12_PASS_NOTES.md`.

### Pricing and matter source files, implementation update
- P02 pricing layout now leads with the specified plan cards, orders them as 12 months then 6 months, replaces the plain loading message with two card shaped skeletons, uses the specified pricing unavailable message, and removes the pre plan callout. The existing EFT steps and provisional notice remain. A card checkout preview is available after the plan cards; it explicitly says a secure provider is not connected and collects no card data. Membership orders remain EFT only. Source level check/build passed; viewport and theme screenshot comparison remains outstanding.
- Membership keeps the configured EFT order and proof flow and now has a clearly separate card preview state. No card data is requested or stored. Dedicated M01 to M04 route parity, order timeline and proof choice flow remain unaccepted against their full specifications.
- Admin document blocks accept multiple PDF or DOCX source files, privately scanned before storage. Files follow immutable task versions. Member Stage 2 exposes each file as a document tab with authenticated view and download links; access is limited to members allowed to open that task. Database migration `202612110017_task_document_files.sql` adds versioned metadata. Build/type checks and the existing 92 tests pass; database migration and browser/visual acceptance still need to be run in the configured environment.

## Public legal, contact, and cookie follow up

Compared P10 to P13 in the screen specification and both supplied page skeletons with the live source components.

- Privacy and Terms already have their own public header and footer. The authenticated App shell was also rendering its own header and footer around `LegalPage`, producing duplicates. Authenticated Privacy and Terms now render in the standalone legal shell, retain the selected theme, and return to the appropriate workspace.
- The public Terms and Privacy navigation now exposes Contact and Cookies. The public info header includes Contact and signed in users get a dashboard return link. Pricing footer navigation now includes both Contact and Cookies.
- `/contact` previously resolved to a placeholder card and had no send route. It now has the responsive contact form, topic selection, conditional payment reference, consent, message length counter, offline and error states, success reference, spam honeypot, and rate limited API submission. Messages are encrypted in the email outbox and sent to `SUPPORT_EMAIL`; no unverified contact address or response time is published. The route returns unavailable rather than claiming success unless a valid support mailbox is configured. `SUPPORT_EMAIL` is now a required production preflight setting.
- `/cookies` already had a page and theme preference control, but the page was still marked as a working draft and has not yet been checked against deployed browser behaviour. Its table describes the implementation cookie `lm.sid`, the in memory CSRF token, and `lm-theme-choice` local storage. Keep the disclosure as a draft until the deployed cookie attributes, expiry, providers, and any tracking are verified.
- Full browser and mobile visual comparison against P10 to P13 skeletons is still pending. Legal copy remains explicitly draft pending verified organization and counsel details. The Contact feature is implemented but needs `SUPPORT_EMAIL` configured in the deployment environment before it can accept messages.
