# LM Legal MVP — remaining work and release gates

**Status:** unfinished. Local build/unit checks are not a pilot-readiness sign-off. This list is based on the implementation and the supplied MVP requirements, UI specification, and page skeletons reviewed on 2026-12-11. Re-check items against the running app and operator decisions before launch.

## Done in this continuation

- Short route-specific browser tab titles, with public page descriptions kept as metadata.
- LM favicon in light/dark colourways, switched with the app theme.
- Account export screen now has an explicit offline banner and disables the download while offline.
- Recent account/privacy screens reviewed for loading, success, empty, error, offline, and rate-limit states; specific gaps have been addressed incrementally.
- Deletion request screen now handles request lookup failures safely, offers retry, and blocks submission until status is known.
- S15 queued export implementation and its API integration workflow are present; the disposable PostgreSQL integration test passed on the user's Windows environment. This is implementation/test progress only, not S15 sign-off or closure.
- Reworked the MFA unit-test encryption-key fixture to construct its bytes at runtime after GitHub Gitleaks flagged the previous test literal. GitHub CI must be rerun to verify the scan is clean.
- Extracted email-worker retry/error-state calculation into a pure policy helper and added unit coverage for exponential backoff, five-attempt cutoff, delay cap, and avoiding persistence of raw provider error messages.
- Enforced the documented privacy-request role split in both API and UI: Admins can start review; only Owners can complete or decline. Final hard deletion is intentionally not implemented yet: the user selected erasing all user-linked data but confirmed legal approval is not yet available and proof files may be held only under a documented legal hold. Coding final deletion without the retention/hold rules would risk irreversible loss or unlawful retention.
- Added controlled SMTP acceptance steps to `docs/deployment.md` and a synthetic-data S15 browser/operator acceptance checklist to `docs/ZIP_TEST_GUIDE.md`. These are execution instructions only; those external checks remain pending.

## P0 — must be resolved before a real pilot

### Privacy and member data
- [ ] Complete S15 queued-export acceptance and operational sign-off. The implementation now includes the owner-visible request queue, one-per-day policy, export generation, member request history, ready/expired states, signed-in download links, seven-day expiry, and queued email notification; the disposable PostgreSQL API integration flow passed. Still verify actual SMTP delivery, run browser/member+operator QA (including failure/empty/loading/offline states), and obtain Information Officer/privacy approval. Do not mark this item complete until those acceptance steps are satisfied.
- [ ] Agree and implement the Information Officer's end-to-end deletion process: assignment/notification, identity verification, 30-day handling, retention exceptions, data removal/de-identification, resolution evidence, member notification, and audit retention. Current S16 records a request and supports staff review; it does **not** erase the account or send completion email.
- [ ] Confirm who the Information Officer is, their contact details, the support channel, approved response-time wording, and the actual refund/access policy. Do not replace placeholders with invented details.
- [ ] Have a South African legal adviser/operator approve the Privacy Notice, Terms, retention schedule, export/deletion copy, and POPIA workflow. Current legal pages are drafts and explicitly require review.
- [x] Run the API integration suite on an isolated disposable PostgreSQL test database, including migrations, account export privacy, deletion transitions/cancellation, rate limits, and admin authorization. The user reports `npm run db:migrate:test` and `npm run test:integration:test` passed on Windows; this test suite truncates its target, so it must remain isolated from production/shared data. This check does not replace staging, browser, SMTP, legal, or operator verification.
- [ ] Exercise a real end-to-end member export/deletion request in staging after S15/S16 are completed and approved.

### Commercial and payment operations
- [ ] Owner confirms plans/prices, VAT treatment, pilot charging, refund/cancellation policy, banking details, reference format, and who verifies payments.
- [ ] Confirm proof-of-payment retention period and access policy; verify the real upload/scan/storage process and 24-hour review handling.
- [ ] Resolve marking economics and operating model (all submissions vs sampling, marker rates/hours, weekly volume); train markers and complete calibration.

### Production security and operations
- [ ] Configure and verify production secrets, TLS, trusted host/origin, email, storage, database, and South African hosting region/provider; run the production preflight against real deployment configuration.
- [ ] Verify backups and a restore into staging; configure monitoring/alerts, on-call owner, incident/breach plan and runbook, and status page.
- [ ] Verify email domain SPF/DKIM/DMARC and delivery for all required member/staff notifications.
- [ ] Rerun GitHub CI end to end after the MFA test-fixture change and verify Gitleaks passes; the previous workflow failed because the scanner flagged that test-only literal. Also complete deployment/TLS/security-header checks and an independent security review. Local `npm audit` reports no known vulnerabilities; this is not a security sign-off.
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

Latest user-reported Windows run: PostgreSQL migrations reported all three migrations already applied; disposable PostgreSQL API integration passed (1/1); TypeScript check passed; unit tests passed (30/30); production build passed; `npm audit --audit-level=high` reported 0 vulnerabilities. The subsequent GitHub Gitleaks job failed on a test-only key literal; the fixture has since been changed to construct the bytes at runtime, but the rerun is pending. Actual SMTP delivery, browser/device/accessibility/performance QA, legal/operator approval, staging export/deletion exercise, and production/deployment verification remain outstanding.

## Source checklist

- `uploads/LM Legal MVP Requirements and Execution Plan (1).md` — especially §18 go/no-go checklist and §19 decisions.
- `uploads/LM_Legal_Frontend_and_UI_Requirements.md` — route, accessibility, performance, security, and testing requirements.
- `uploads/LM_Legal_MVP_UI_and_Screens_Specification.md` — detailed S15/S16 and shared state requirements.
- `uploads/LM Legal MVP Page Skeletons.html` and `uploads/LM Legal MVP Page Skeletons Part 2.html` — screen skeleton references.
