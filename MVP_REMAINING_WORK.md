# LM Legal MVP — remaining work and release gates

**Status:** unfinished. Local build/unit checks are not a pilot-readiness sign-off. This list is based on the implementation and the supplied MVP requirements, UI specification, and page skeletons reviewed on 2026-12-11. Re-check items against the running app and operator decisions before launch.

## Done in this continuation

- Short route-specific browser tab titles, with public page descriptions kept as metadata.
- LM favicon in light/dark colourways, switched with the app theme.
- Account export screen now has an explicit offline banner and disables the download while offline.
- Recent account/privacy screens reviewed for loading, success, empty, error, offline, and rate-limit states; specific gaps have been addressed incrementally.
- Deletion request screen now handles request lookup failures safely, offers retry, and blocks submission until status is known.

## P0 — must be resolved before a real pilot

### Privacy and member data
- [ ] Implement S15 as a **queued export request**: owner-visible request queue, one-per-day policy, safe export generation, member request history, ready/expired states, signed-in download links, seven-day expiry, and email delivery. Current `/app/account/export` instead downloads JSON immediately and discloses that it does not create an Information Officer request.
- [ ] Agree and implement the Information Officer's end-to-end deletion process: assignment/notification, identity verification, 30-day handling, retention exceptions, data removal/de-identification, resolution evidence, member notification, and audit retention. Current S16 records a request and supports staff review; it does **not** erase the account or send completion email.
- [ ] Confirm who the Information Officer is, their contact details, the support channel, approved response-time wording, and the actual refund/access policy. Do not replace placeholders with invented details.
- [ ] Have a South African legal adviser/operator approve the Privacy Notice, Terms, retention schedule, export/deletion copy, and POPIA workflow. Current legal pages are drafts and explicitly require review.
- [ ] Run database integration tests on an isolated disposable PostgreSQL database, including migrations, row-level security with multiple members/roles, account export privacy, deletion transitions/cancellation, rate limits, and admin authorization. No local `DATABASE_URL` or server is configured; do not use production/shared data.
- [ ] Exercise a real end-to-end member export/deletion request in staging after S15/S16 are completed and approved.

### Commercial and payment operations
- [ ] Owner confirms plans/prices, VAT treatment, pilot charging, refund/cancellation policy, banking details, reference format, and who verifies payments.
- [ ] Confirm proof-of-payment retention period and access policy; verify the real upload/scan/storage process and 24-hour review handling.
- [ ] Resolve marking economics and operating model (all submissions vs sampling, marker rates/hours, weekly volume); train markers and complete calibration.

### Production security and operations
- [ ] Configure and verify production secrets, TLS, trusted host/origin, email, storage, database, and South African hosting region/provider; run the production preflight against real deployment configuration.
- [ ] Verify backups and a restore into staging; configure monitoring/alerts, on-call owner, incident/breach plan and runbook, and status page.
- [ ] Verify email domain SPF/DKIM/DMARC and delivery for all required member/staff notifications.
- [ ] Run CI end to end (including PostgreSQL integration and Gitleaks secret scan), deployment/TLS/security-header checks, and an independent security review. Local `npm audit` currently reports no known vulnerabilities; this is not a security sign-off.
- [ ] Confirm staff MFA, production has no demo credentials/data, object storage is private, and role/entitlement checks hold server-side.

## P1 — product and UI acceptance

- [ ] Implement and verify all specified MVP journeys end-to-end with realistic data: registration/verification, payment proof and entitlements, task authoring/scheduling, member submission, marking/feedback/model-answer release, progress/portfolio, notifications, export, and deletion review.
- [ ] Complete a route-by-route audit against both supplied skeleton bundles and the detailed screen spec. This has **not** been completed globally; recent review covered account/privacy work, not every screen.
- [ ] Verify every page has designed loading/skeleton, empty, success, error, offline, and permission/not-found states where applicable. Current state review is partial, not a whole-system acceptance pass.
- [ ] Compare light/dark desktop, tablet, and phone layouts against skeletons, including 320–390 px widths; check touch targets, focus visibility/order, screen-reader labels/live regions, dialogs, form errors, contrast, keyboard-only flows, and forced/reduced-motion settings.
- [ ] Browser-check the new route titles and theme-switching favicon. No visual browser QA has been run.
- [ ] Establish performance baselines with Lighthouse/Web Vitals on a mid-range phone and typical South African mobile network; measure frame rate for interactive transitions. A 30 FPS minimum has **not** been measured or certified. Requirements also call for performance/accessibility budgets and reduced-data behavior.
- [ ] Add automated browser/axe coverage and a manual NVDA/VoiceOver and keyboard test record for all screens, in light and dark themes.
- [ ] Confirm accessible document title behavior on every route and focus reset/announcement on navigation. Titles/favicon are now short and theme-aware, but route-wide browser verification remains.

## P2 — planning decisions / scope confirmation

- [ ] Agree pilot cohort size/start date and written pilot success/exit targets.
- [ ] Decide the first task/scenario, marker identity visibility, Word/PDF answer needs (typed answers are current MVP scope), and model-answer release rule.
- [ ] Confirm what stays available after practical-task entitlement expiry and how renewal is handled.
- [ ] Name backup operational owner and code owner/licensing arrangements.
- [ ] Confirm deferred Phase 2/3 items remain out of this MVP (tutorship, events, career hub, AI feedback), while checking the visible “Coming soon” representations are accurate.

## Verification snapshot

Most recent local run after the latest UI work: TypeScript check passed; 25/25 unit tests passed; production build passed. `npm audit --audit-level=high` last reported 0 vulnerabilities. PostgreSQL integration, browser/device/accessibility/performance QA, legal/operator approval, and production/deployment verification remain unrun.

## Source checklist

- `uploads/LM Legal MVP Requirements and Execution Plan (1).md` — especially §18 go/no-go checklist and §19 decisions.
- `uploads/LM_Legal_Frontend_and_UI_Requirements.md` — route, accessibility, performance, security, and testing requirements.
- `uploads/LM_Legal_MVP_UI_and_Screens_Specification.md` — detailed S15/S16 and shared state requirements.
- `uploads/LM Legal MVP Page Skeletons.html` and `uploads/LM Legal MVP Page Skeletons Part 2.html` — screen skeleton references.
