# P1 UI audit and acceptance backlog

## Current status
- User requested a full-system UI parity pass against the supplied skeletons and screen specifications, aiming for 1:1 design completeness. Source-level audit confirms major structural and design-system gaps; detailed crosswalk and CSS findings are in `UI_SPEC_PARITY_AUDIT.md`. Do not call design 1:1 complete until screen-by-screen rendered comparisons and interaction/device checks are evidenced.
- P1 UI remains in progress; no global UI acceptance claimed.
- User-reported: S15 complete (not independently verified).
- Latest validation: TypeScript check passed; unit tests 49/49; production build passed. `npm audit --audit-level=high` was rerun and reported 0 vulnerabilities.
- No browser/device or visual-comparison acceptance has been completed. A static Vite preview of the latest production build is running on port 4173 to support reviewer inspection; automated tests still do not substitute for that acceptance. The watcher-based dev server hit the workspace file-watcher limit, so the static preview is used instead. Latest static HTTP smoke check returned 200 and the SPA shell for 41 URL variants (configured mappings, aliases and token-pattern examples). This verifies fallback serving only, not client rendering, route-state mapping in the browser, auth behavior, or interaction.

## Completed implementation (static/code evidence)
- Centralized route resolution and explicit not-found handling.
- Removed legacy fake workflows from `src/App.tsx`.
- Landing-page practical/feedback preview is explicitly captioned “SAMPLE, NOT A REAL SUBMISSION”; planned offerings are visibly marked “COMING SOON” in `src/LandingPage.tsx` (static copy review only; no visual acceptance).
- Public contact/cookie info no longer displays a literal `[DATE]` placeholder or unsubstantiated version number; it is identified as a working draft with review date to be confirmed. Legal copy placeholders remain visibly within draft/review content and need operator/legal approval.
- Admin overview metrics now show an em dash when API data is loading or unavailable, rather than displaying misleading zeroes; successful empty counts remain numeric zero. The member metric label specifies that its headline count is active members, distinct from total accounts. Refresh clears stale snapshot data before requesting a new snapshot; recent activity distinguishes unavailable data from a genuine empty log and includes retry.
- Admin payments summary counts use em dashes during initial loading; an initial failed request now shows an unavailable/retry state rather than an empty-orders message.
- Admin audit, member directory, privacy-request lists, task library, marker queue, admin settings, and pricing distinguish initial fetch failure from legitimate empty results and expose retry controls. Audit/member/privacy refreshes clear stale list snapshots before fetching; audit and member search inputs now have explicit accessible names. Payment-review dialog now traps keyboard focus, closes with Escape, and restores focus to the invoking Review button. Refreshing the payment queue clears prior orders and selection while the new snapshot is loading. Marker queue metrics clear prior snapshots and show unavailable/loading instead of stale/zero values. Task-library request failure is tracked separately from marker-list failure; the marker assignment selector now says options are unavailable on fetch failure and offers its own retry; a header retry remains available even when the task library is empty.
- Member progress now distinguishes partial API failure from true zero counts, suppresses derived status rows when submissions could not load, and exposes its completion indicator as an accessible progressbar.
- Member feedback, submissions, marker, and member task details now separate loading and request-failure states; failed detail fetches offer a retry instead of showing a perpetual loading message. The matters list also distinguishes API failure from a true empty matter library. Matter-stage progress is exposed as a labeled progressbar; progress unavailable omits a misleading numeric value; the member-progress loading state now announces with `role=status`. Feedback, submissions, and notifications list views likewise show unavailable/retry states on initial failures rather than “no work” or “caught up” messages. Account settings now distinguish membership-order loading/failure from no active membership and allow retry. A best-effort stop-review request is sent if marker detail loading fails after starting.
- Account menu controls and initial theme/palette alignment.
- Public-page theme handling reviewed; implementation remains inconsistent and needs standardization.

## P1 work remaining
1. **Theme and visual consistency**
   - Migrate legacy fixed colours in `src/styles.css` and `src/skeleton-overrides.css` to semantic tokens incrementally; preserve intentional illustration/status distinctions.
   - Apply one saved theme state consistently to landing, membership, public-info, legal, and authenticated routes. Review system-preference behavior against explicit saved choices.
   - Review contrast for text, status, focus, disabled, hover, and selected states in both themes.
2. **Route-by-route acceptance**
   - Route coverage from `src/routes.ts` (functional/device acceptance pending for every entry):

| Route | Page | Intended access | Static status | Browser acceptance |
|---|---|---|---|---|
| `/` | Landing | Public | Route/title mapped | Pending |
| `/pricing` | Pricing | Public / member | Route/title mapped | Pending |
| `/cookies` | Cookies | Public | Route/title mapped | Pending |
| `/contact` | Contact | Public | Route/title mapped | Pending |
| `/privacy` | Privacy | Public | Route/title mapped | Pending |
| `/terms` | Terms | Public | Route/title mapped | Pending |
| `/login` | Login | Public | Route/title mapped | Pending |
| `/signin` | Login alias | Public | Alias mapped | Pending |
| `/login?expired` | Session expired | Public/auth | Query state mapped | Pending |
| `/login?locked` | Sign in paused | Public/auth | Query state mapped | Pending |
| `/register` | Register | Public | Route/title mapped | Pending |
| `/register/sent` | Check email | Public | Direct route mapped | Pending |
| `/forgot` | Forgot password | Public | Route/title mapped | Pending |
| `/verify` | Verify email | Public | Route/title mapped | Pending |
| `/verify/:token` | Verify email | Public | Parameterized pattern mapped; token scrub implemented | Pending |
| `/reset` | Reset password | Public | Route/title mapped | Pending |
| `/reset/:token` | Reset password | Public | Parameterized pattern mapped; token scrub implemented | Pending |
| `/mfa/setup` | MFA setup | Auth flow | Route/title mapped | Pending |
| `/signin/code` | MFA verification | Auth flow | Spec route mapped; `/mfa/verify` remains a legacy alias | Pending |
| In-flow only | Recovery codes | Transient `MFA recovery codes` auth state after MFA setup; no direct route | Not a direct URL; verify code-save and continue flow in browser |
| `/app` | Overview | Member | Route/title mapped | Pending |
| `/app/matters` | My matters | Member | Route/title mapped | Pending |
| `/app/submissions` | Submissions | Member | Route/title mapped | Pending |
| `/app/feedback` | Feedback | Member | Route/title mapped | Pending |
| `/app/progress` | Progress | Member | Route/title mapped | Pending |
| `/app/notifications` | Notifications | Member | Route/title mapped | Pending |
| `/app/membership` | Membership | Member | Route/title mapped | Pending |
| `/app/account` | Account | Member/staff | Route/title mapped | Pending |
| `/app/account/password` | Account password | Member/staff | Route/title mapped | Pending |
| `/app/account/export` | Account export | Member/staff | Route/title mapped | Pending |
| `/app/account/delete` | Account deletion | Member/staff | Route/title mapped | Pending; policy approval gate applies |
| `/admin` | Admin overview | Admin/owner | Route/title mapped | Pending |
| `/admin/tasks` | Tasks | Admin/owner | Route/title mapped | Pending |
| `/admin/payments` | Payments | Admin/owner | Route/title mapped | Pending |
| `/admin/members` | Members | Admin/owner | Route/title mapped | Pending |
| `/admin/marking` | Marking | Admin/owner | Route/title mapped | Pending |
| `/admin/settings` | Settings | Admin/owner | Route/title mapped | Pending |
| `/admin/privacy` | Privacy requests | Admin/owner | Route/title mapped | Pending |
| `/admin/audit` | Audit log | Admin/owner | Route/title mapped | Pending |
| `/marker` | Marking queue | Marker | Route/title mapped | Pending |
| `/marker/calibration` | Calibration | Marker | Route/title mapped | Pending |
   - Verify direct URL load, refresh, back/forward, unknown route, and unauthenticated/unauthorized handling. Recovery codes are intentionally an in-flow post-MFA-setup screen (state is held in `AuthScreen`), not a current direct route; verify its save/continue sequence.
   - For each page record loading, empty, success, and failure states; functional controls and destination; title and favicon; keyboard/focus and mobile layout.
   - Ensure page titles are concise and page-specific; favicon adapts to light/dark.
3. **Interaction and responsive review**
   - Test menus, dialogs, forms, account actions, filters, theme picker, and navigation with keyboard and touch.
   - Review at mobile/tablet/desktop widths and reduced motion; profile animation/render performance rather than asserting the 30 FPS target without measurement.
4. **Acceptance backlog evidence**
   - Update this document with route, viewport, role, outcome, evidence, and remaining defect for each review. Browser/device visual acceptance must be carried out by a reviewer; do not mark complete based only on compilation.

## Safety/retention constraint
Account deletion must erase all linked data, retain payment proofs only under documented legal hold, and queue member notification. Legal/Information Officer approval for retention/hold rules is not obtained; do not implement or enable irreversible deletion until approved.

## Latest incremental edit
- `/register/sent` now loads the Check email state directly; the in-memory email is masked on the confirmation screen, the browser title is “Check email”, and registration password state is cleared before “Use a different email” returns to the form, and authenticated visitors to registration/sign-in/MFA auth routes redirect to their role workspace. `/verify/:token` and `/reset/:token` resolve to the existing verification/reset screens. AuthScreen captures the token, then replaces the address with the token-free base path; route tests cover both parameterized patterns. Email verification now has a polite verifying state with a reduced-motion-aware spinner, retains the success result, moves focus to the success heading after render, and offers “Continue to payment” without signing the visitor in; anonymous users get a validated return-to-membership path after sign-in. Invalid verification errors link to Contact support instead of promising a resend with no endpoint; invalid password-reset links offer a direct “Request a new reset link” action. Verification/reset token success, history behavior and address scrubbing still need manual acceptance. Resend-link flow remains blocked on a backend endpoint. Invalid/expired token and MFA-challenge errors now map to human-readable guidance; unit-tested.
- Added root React error boundary with a themed, responsive P15-style failure card, safe non-technical copy, retry, home and contact actions. It does not show stack traces or promise unsaved work was preserved. A server-linked reference ID/logging contract is still missing; rendered failure-state review is pending.
- After feedback release, marker review now remains on screen as a read-only result with a Published pill and disabled rubric/feedback controls; the review timer is cleared and Queue no longer sends a stop-review request for an already released submission.
- Marker feedback release now opens a keyboard-managed confirmation dialog, summarizes the running score and criterion count, and requires a deliberate second “Publish mark” action. This aligns with O01 intent; verify focus, copy, feedback release and rejection/error behavior manually.
- Marker submission review now uses a responsive R9 layout: work content in the main column, a sticky 360 px scoring column on desktop, a constrained lower score panel on tablet, and mobile stacked review with running total and sticky save/release actions above the bottom tabs. Check real-device layout, keyboard flow and score panel behavior manually.
- Reopening an already-submitted task now opens directly to the final read-only review state with all stages available, instead of forcing the member to click through the workflow from stage 1. Manual acceptance of receipt/feedback return behavior remains pending.
- MFA recovery-code screen now offers Copy codes and Download as text file, and requires an explicit “I have saved these codes” checkbox before Finish; styling uses the two-column mono-code wells, matching the A14 recovery step. Manual clipboard/download and screen-reader acceptance remain pending.
- Account export throttling now distinguishes the per-account daily cap from the broader API request limit, formats Retry-After into rounded-up hours/minutes (not always “hours”), and shows the remaining request interval while the export action is disabled. Direct export and admin payment-proof downloads use a shared credentialed-fetch helper that emits the session-expired event on 401; the helper is covered by an API-client test. TypeScript, 49 tests and production build passed; visual/mobile verification remains pending.
- Member matter workflow now places structured response editing/draft save in stage 5 (Draft memo), autosaves after a 2-second pause, saves immediately when focus leaves the response editor, and announces its word count politely no more often than every 2 seconds; stage 6 is a review state with a non-empty-field checklist, “You cannot change it after submission” notice, Keep editing, and Submit memo. Phone action rows are sticky above the bottom tabs. This better matches S07/S08; the structured-field editor still differs from the spec's single memo editor and task-configured word-range guidance. Validate submission lifecycle, saved-draft restoration, and mobile behavior in browser.
- Member matter mobile stage navigation now follows the spec's stage-picker sheet pattern with Escape close and focus restoration. Fixed first-stage gating so stage 2 is unavailable until stage 1 is completed; stage 1 no longer shows an inactive Previous button. Device behavior and stage-6 sticky actions still need visual/manual verification.
- Shared authenticated member shell now fetches member orders on route changes and renders the spec's full-width provisional-access warning when a PROVISIONAL order has future platform entitlement. No banner is fabricated on API failure; browser verification of status timing/role scope/mobile wrapping remains pending.
- Administrator shell now displays “Users” for the member-directory destination, matching R4 labels on desktop/mobile while retaining the existing internal route key. Full role-shell visual acceptance remains pending.
- Full-system parity audit: `UI_SPEC_PARITY_AUDIT.md` now includes a screen-ID crosswalk and confirmed route/component/design-system gaps. An incremental theme migration binds authenticated app surface/text/border/accent variables and common workspace heading/body/form/button/panel metrics to the screen-spec tokens in `src/theme-a11y-overrides.css`; common status pills now use spec-style semantic outlines; dense/page-specific styles and hard-coded component colours remain, and this is not visual sign-off.
- Refreshed static colour inventory: `src/styles.css` still has 133 hex literal occurrences (115 unique); `src/skeleton-overrides.css` has 112 occurrences (33 unique). Counts include intentional illustration/brand colours and tokens’ palette values; these are audit indicators, not a target to blindly replace.
- Added page-specific metadata descriptions for member, marker, and administrator workspace pages in `src/App.tsx`; a static key comparison found title entries for every registered route. The existing theme effect switches favicon variants and browser theme-color based on effective dark mode. Direct browser verification of title/favicon changes on theme toggle and route changes remains outstanding.

## Previous incremental edit
- `src/ui-spec.css`: `.app` declares semantic light and `.app.dark` dark palettes with explicit `color-scheme`. Removed a root-level `prefers-color-scheme:dark` override that could contradict the user's explicit/saved theme.
- `src/legal-ui.css`: introduced shared semantic light/dark tokens for public pages, including header/footer, table, and legal/info surfaces. ThemePicker applies the saved/system-resolved choice to `.public-page` elements.
- `src/public-ui.css`: public page links, primary/secondary navigation controls, disabled controls and keyboard focus now reference semantic palette tokens. Remaining fixed-colour component styles and visual route-by-route consistency still need review.
- Added `src/theme-a11y-overrides.css` after the page stylesheets to make legacy legal, alert, auth, and form surfaces follow semantic theme/status tokens; adjusted the membership-empty border to the control-border token.
- Replaced fixed status-pill and membership-security text colours in `src/skeleton-overrides.css` with semantic warning/success/info/muted tokens; added token-mixed pill fills in `src/theme-a11y-overrides.css` so status backgrounds adapt to light/dark surfaces.
- Loading, connectivity-error, and not-found shells now receive the active light/dark theme class, with dark semantic tokens defined for those states. The browser `theme-color` meta tag now follows the selected light/dark palette alongside the favicon.
- Role and filter selected states now use surface/primary token mixes instead of fixed pale fills in both themes; app text links/footer controls now use the semantic brass link token rather than a fixed blue-green.
- Member dashboard progress indicator exposes progressbar role and numeric values for assistive technology.
- Dashboard/task icon tiles and progress tracks now use semantic surface, primary, status, and brass tokens rather than light-only fixed fills; hover rows, success icon, builder block outlines, and search icon colour now also use theme tokens.
- Added shared theme-choice normalization (`system|light|dark`) for app startup, public pages, and cross-page theme events, so invalid/stale local-storage values safely fall back to system mode rather than leaving public routes unthemed. Added unit coverage for supported values and invalid/stale fallback.
- Static WCAG contrast calculations: core text tokens against canvas—light ink 16.30:1, secondary 8.14:1, muted 5.69:1, brass 5.74:1; dark ink 15.46:1, secondary 8.80:1, muted 5.59:1, brass 8.22:1. Semantic error/success/warning/info text against raised surfaces—light 6.95:1, 6.23:1, 5.73:1, 8.38:1; dark 7.39:1, 9.07:1, 9.21:1, 8.64:1. These cover only token pairs—not component-level focus/hover rendering. Status-pill fill checks with the current token mixes produced light-theme ratios of 4.70:1 (warning), 5.09:1 (success), 6.69:1 (info), 5.17:1 (muted) and dark-theme ratios of 7.04:1, 6.92:1, 6.64:1, 4.47:1. Reduced the muted-pill mix from 12% to 8%; recomputed dark muted contrast is 4.74:1. Browser and assistive-technology review remain outstanding.

### Sign-in paused and expired-session route states (source-level implementation; browser verification pending)
- Added `/signin?expired` and `/login?expired` resolution to a session-expired reauthentication screen. Unauthenticated access to protected app routes now retains the requested path in session storage and routes through this state; successful login uses the existing return-to path handling.
- Copy avoids claiming a draft was saved, because autosave reliability for every route is not established. Keyboard focus moves to the password field on this state. Prior signed-in email is retained in App memory and prefilled for the expired-session state. When a return path is retained, the primary action says “Sign in and return to your work”; it does not identify the specific matter/page title. API 401 responses during an authenticated session (including CSRF bootstrap and proof-upload requests) now route through the session-expired screen and preserve the current URL, but the spec's in-app reauthentication sheet is not implemented.
- Registration degree selection now matches the four specified radio cards and year-of-study uses the fixed five-option select; a searchable institution list is still not supplied, so that field remains free text. TypeScript, 49 tests and production build pass; verify validation/mobile behavior manually.
- AuthScreen now moves programmatic focus to its H1 when in-flow auth states change; the session-expired state keeps the specified password-field focus. TypeScript, all 49 tests and production build passed; verify focus order manually.
- Added route and API 401-dispatch and 429 Retry-After tests, including multipart proof-upload 401 handling; TypeScript, all 49 tests and production build passed. Browser/device/assistive-technology behavior remains unverified.

### Login, registration, password-reset, and MFA rate-limit UI (implemented; browser verification pending)
- Registration now handles `auth_register_rate_limited` with a session-persisted Retry-After countdown, polite 10-second updates, and a disabled Create account action until the limit clears. Server policy remains five attempts per hour; terms/privacy links and sign-in navigation remain available.
- API-client coverage verifies registration `429` Retry-After parsing and no session-expiry event.
- Validation after this change: TypeScript, all 49 tests and production build passed. Browser/device/screen-reader checks remain pending.

### Login, password-reset, and MFA rate-limit UI (implemented; browser verification pending)
- MFA setup/verification now handles `mfa_challenge_rate_limited` with Retry-After countdown persisted for the tab, disables the code field and action while blocked, clears the code, and restores the flow when the timer ends. The server policy remains unchanged at five challenges per 15 minutes.
- Validation after these changes: TypeScript, all 49 tests and production build passed. API-client test now verifies MFA 429 Retry-After parsing without session-expiry dispatch; MFA state/timer display still needs browser and assistive-technology checks.

### Login and password-reset rate-limit UI (implemented; browser verification pending)
- Password-reset request and reset-submission flows now handle `auth_password_reset_rate_limited` with a friendly explanation, Retry-After countdown persisted in tab session storage, and disabled submit until the limit clears. Countdown seconds are recalculated from the stored absolute deadline, so time spent on another screen does not leave a stale timer. The login lock deadline is retained across auth-flow navigation, including registration and password-reset; returning to login redirects back to the paused view until it expires. The visible countdown is excluded from live updates; a separate polite announcement updates every ten seconds to avoid one announcement per second. The API's single shared 5-per-hour limiter is unchanged.
- Validation after this change: TypeScript, all 49 tests and production build passed; rendered UI/device/screen-reader checks remain outstanding.

### Login rate-limit UI and route parity (implemented; browser verification pending)
- Added a dedicated “Sign in paused” state when the API returns `auth_login_rate_limited`; displays a countdown using `Retry-After` (fallback 15 minutes), offers password reset, and disables return-to-sign-in until the countdown expires.
- Added `/login?locked` and `/signin?locked` direct URL resolution; `/signin` aliases the login page. Navigation now compares query strings as well as paths so leaving the paused screen removes the lockout query.
- Persisted the API-provided retry deadline in session storage so the countdown survives refresh within the tab. A direct lockout URL with no known deadline returns to sign-in rather than fabricating a countdown; if the server is still throttling, the next login attempt supplies the authoritative Retry-After value. When a known deadline expires, the view changes to an informational “You can sign in again” state and restores the sign-in action.
- Added route title/description metadata and warning/countdown styling. The visible second-by-second timer stays out of the live region; a polite screen-reader announcement is made on entry and then updates every 10 seconds while the known countdown remains active. Focus moves to the paused-state H1 when that screen opens. While the known wait remains, the header/back sign-in shortcuts are disabled or removed; the brand link can return to the landing page. The lockout card uses an error-semantic alert, presents Reset password as its primary action and a secondary return/wait button; buttons stack on narrow viewports. No change to server rate limiting (8 attempts per 15 minutes).
- Validation: TypeScript, all 49 tests, and production build passed after route changes. Browser/device and screen-reader verification remain outstanding.
