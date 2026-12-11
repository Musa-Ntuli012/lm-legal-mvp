# LM Legal Platform: Frontend and UI Requirements

Version 1.0 draft, 21 November 2026
Owner: Musa Ntuli, Kyvrex
Companion document: LM Legal Backend Requirements
Visual companions already produced: the page skeleton canvases (Part 1 and Part 2) and the end to end deck. This document is the written specification those boards illustrate.

Writing note: this document avoids dashes in prose on purpose. Colour codes, CSS, package names and code keep the characters they need to work. All money is South African Rand (ZAR).

Requirement IDs use the form F.AREA.NN. MUST means the release is blocked without it.


# 1. Purpose and governing rules

This document specifies the web app (Vite and React single page application): its architecture and engineering practice, its full design system (colour, type, spacing, shape, depth, motion, components and their states), and a description of every screen for light mode, dark mode and mobile.

Governing rules, in priority order:

1. The Developer Coding Standards and the AI Coding Rules (security first, validate on the server, no hardcoded secrets, never trust the client, verify every package, generic errors, restrictive defaults). On the frontend this means: no secrets in the bundle, no trust in client side checks, safe rendering of all content, strict CSP, verified dependencies.
2. The Apple Human Interface Guidelines mindset: clarity, deference, depth. Interruptible springs, response on pointer down, one to one drag, reduced motion respected, transparency and contrast preferences respected, sensible touch targets.
3. The taste standard from the earlier design skill: Geist type, one accent colour, restraint, every state designed (loading, empty, error, success), no decorative noise.
4. Figma practice: everything is a variable or a component. Tokens are named by role, not by value. Components have variants for every state.
5. WCAG 2.2 AA as the floor, AAA for body text contrast where cheap (it is, here).

# 2. How the business plan changes the UI

The business concept document widens the product from a practical task tool into a membership platform. For the frontend this means:

* Public marketing and sign up pages are needed (landing, programme overview with the phases, pricing, registration, payment instructions).
* A payment and proof of payment flow is part of onboarding, with two paths (upload for immediate provisional access, or email with a 24 hour activation notice).
* The member area is organised by phases and access state: Phase 1 Practical Experience, Phase 2 Tutorship, Phase 3 Career Readiness Hub, plus Events. Navigation must reflect what the member is entitled to, and show clear "renew" states after the practical tasks year ends while keeping everything else open.
* The weekly task is the same for everyone, so the home screen leads with one card: this week's task, due date, status.
* Tasks are interactive (blocks, not only PDFs), so a block renderer and an answer editor with autosave are core components.
* Tutoring needs public tutor profiles, a request form usable by visitors, a tutor application, a tutor workspace and an admin coordination board.
* Events need a calendar, event detail, booking and payment.
* Career hub needs a library, current affairs feed, opportunities board with filters, and consultation booking.
* The admin console is substantial: payment verification queue, task builder, marking workspace, tutoring coordination board, content management, events, opportunities, members, audit, settings.

Open items affecting UI copy and layout (CONFIRM): final prices, whether prices include VAT, refund terms, phases 4 and 5 (the plan mentions them once), event platform, consultation prices. Where a value is not final the UI shows the configurable value from the server, never a hardcoded number. Example prices in this document (R699 for 12 months, R449 for 6 months, R500 per tutoring session) come from the plan's illustrative table.

# 3. Stack decision

## 3.1 Fixed by the owner

* Build tool and dev server: Vite.

## 3.2 Recommended frontend stack

As with the backend, exact versions MUST be read from the real registry at install time and locked. Majors below are the target lines. Every package is verified on the registry before first install (name, publisher, repository, downloads, last publish, advisories).

* Build: Vite 8 (current major at time of writing, uses the Rolldown bundler). Check plugin compatibility on install. If a plugin lags, pin the last major that works and record an ADR.
* UI library: React 19 with the React Compiler enabled through its official Babel or Vite plugin (verify availability and stability on install, otherwise rely on standard memoisation only where measured). The earlier MVP plan said React 18. React 19 is recommended now because it is the current stable line with better form actions, ref handling and transitions. Record the change in an ADR.
* Language: TypeScript strict, shared with the backend contracts package.
* Routing: TanStack Router with file based routes and type safe params and search params. Reason: URL state (filters, tabs, pagination) is first class and type checked, route loaders integrate with the data cache, route guards are explicit. Alternative considered: React Router in library mode (fine, less type safety).
* Server state: TanStack Query v5. Reason: caching, background refetch, optimistic updates, retry control, request deduplication, devtools. No global store for server data.
* Client state: component state first, then URL state, then a very small store (Zustand) only for cross cutting UI state (theme, toasts, command palette). No Redux.
* Forms: React Hook Form with the Zod resolver, the same Zod schemas as the API (`packages/contracts`), with server errors mapped back to fields.
* Styling: Tailwind CSS v4 with the design tokens defined as CSS custom properties in a single token file and exposed to Tailwind through its theme layer. Reason: fast, consistent, tokens drive everything, small output. Alternative: vanilla CSS modules with the same tokens (acceptable). The rule is that no raw colour, spacing or font value appears in component code, only tokens.
* Accessible primitives: Radix UI primitives (dialog, popover, dropdown menu, tabs, tooltip, select, checkbox, radio group, switch, toast, accordion, scroll area), wrapped in our own components (the "own your components" model, like shadcn style). Reason: tested keyboard and focus behaviour, screen reader semantics, unstyled so our tokens apply. Alternative: React Aria Components (equally good, more opinionated about behaviour).
* Rich text: Tiptap (built on ProseMirror) for the answer editor and the admin authoring editor, storing JSON documents, never HTML. A read only renderer converts the JSON to React elements.
* Tables: TanStack Table for admin tables with server side pagination, sorting and filters.
* Dates: the native `Intl` APIs plus `date-fns` and `date-fns-tz` (or the Temporal API when stable and supported, check at build). Display in Africa/Johannesburg.
* Icons: Lucide (`lucide-react`), one stroke weight, 1.5 px at 24 px size.
* Fonts: Geist Sans and Geist Mono as variable fonts, self hosted from the build (no third party font requests, which avoids a privacy and performance cost), `font-display: swap`, subset to Latin, preloaded for the primary weight.
* Charts: a small, accessible charting library (Recharts or visx, CONFIRM) used only on admin reports, with colour independent encodings and data tables as alternatives.
* Animation: CSS transitions and the Web Animations API for most motion, a small spring library (Motion, previously Framer Motion, verify the package name on install) only where interruptible springs are required (sheets, drag, layout transitions).
* Testing: Vitest, Testing Library, MSW (mock service worker for API mocking in unit tests), Playwright for end to end with `@axe-core/playwright` for accessibility checks, Storybook for the component catalogue with its accessibility add on and visual regression through Playwright screenshots (or Chromatic, CONFIRM).
* Quality: ESLint 9 flat config with typescript eslint, `eslint-plugin-jsx-a11y`, `eslint-plugin-react-hooks`, `eslint-plugin-security` (frontend relevant rules), Prettier, `tsc` strict, `knip` for dead code and unused dependencies, `size-limit` for bundle budgets, Lighthouse CI for performance and accessibility budgets.
* Error and performance monitoring: Sentry browser SDK or equivalent (CONFIRM), with personal data scrubbing, and web vitals reporting through the `web-vitals` package to the backend metrics endpoint.
* Package manager: pnpm workspace (same repository as the API).

## 3.3 Why a SPA and not a framework with server rendering

The product is an authenticated application behind a login, with a small public marketing surface. A Vite SPA is simpler to host (static files on a CDN), cheaper, has no second server runtime to secure, and matches the owner's choice. The public pages (landing, pricing, tutors, events) need good search and sharing previews. Mitigation: prerender the small set of public routes at build time (static generation with a Vite plugin, or a tiny prerender script using Playwright at build) and ship meta tags per route. If the marketing pages later need dynamic server rendering, that is a separate decision recorded in an ADR, not a reason to switch frameworks now.

## 3.4 Rejected options

* Next.js or Remix: heavier, a server runtime to secure, and not needed for this product shape.
* CSS in JS runtime libraries: runtime cost and harder strict CSP, rejected.
* Redux Toolkit: unnecessary with TanStack Query.
* Material UI or Chakra: strong opinions that fight the custom design language.
* Rich HTML editors that store HTML: XSS risk, rejected in favour of JSON documents.

# 4. Project structure

```
apps/web/
  index.html
  vite.config.ts
  src/
    main.tsx                  app bootstrap
    app/                      providers (query client, router, theme, toast), error boundary
    routes/                   file based routes (public, auth, member, tutor, admin)
    features/
      auth/                   login, register, verify, reset, session hooks
      membership/             pricing, order, payment instructions, proof upload
      practical/              task view, block renderer, answer editor, submissions, feedback
      tutoring/               directory, profiles, request form, application, tutor workspace
      events/                 calendar, event detail, booking
      career/                 library, current affairs, opportunities, consultations
      admin/                  console features (payments, tasks, marking, members, content ...)
      notifications/
      privacy/
    components/
      ui/                     design system components (button, input, dialog ...)
      layout/                 app shell, sidebar, topbar, page header, grid
      feedback/               toast, banner, empty state, skeleton, error state
    lib/
      api/                    typed client, error mapping, csrf handling
      auth/                   session store, guards
      format/                 money, date, plurals, file size
      a11y/                   focus management, announcer, skip links
      analytics/              (if used) consent gated
    styles/
      tokens.css              all design tokens, light and dark
      base.css                resets, typography, focus ring
    test/                     test utilities, MSW handlers
```

Rules:

* F.ARCH.01 MUST: feature folders own their components, hooks, queries and tests. Cross feature imports go through each feature's `index.ts` public surface.
* F.ARCH.02 MUST: components in `components/ui` are presentational, accessible, tested in Storybook and contain no data fetching.
* F.ARCH.03 MUST: route files only compose features and declare loaders, guards and metadata. No business logic in route files.
* F.ARCH.04 MUST: one typed API client in `lib/api`, generated or hand written from the shared contracts. Components never call `fetch` directly.
* F.ARCH.05 SHOULD: components stay under about 200 lines. Hooks hold logic, components hold markup.
* F.ARCH.06 MUST: no default exports except route modules. Named exports only, for refactor safety.
* F.ARCH.07 MUST: strict TypeScript settings as in the backend document, `any` banned.
* F.ARCH.08 MUST: the non visual layer is object oriented (section 16). React components themselves are function components, which is the framework's model.

# 5. Application architecture

## 5.1 Data fetching and caching

* F.DATA.01 MUST: every server read is a TanStack Query hook with a typed key factory per feature (`practicalKeys.task(id)`). Keys include everything that changes the result.
* F.DATA.02 MUST: default `staleTime` 30 seconds for member data, 5 minutes for public lists, 0 for the payment verification queue. `retry` is 2 for network errors and never for 4xx. `refetchOnWindowFocus` is on for queues and notifications, off for long forms.
* F.DATA.03 MUST: mutations show pending state immediately, use optimistic updates only where rollback is trivial (marking a notification read, saving a bookmark), and never for money, entitlements or submissions.
* F.DATA.04 MUST: all mutations send the CSRF token header and an `Idempotency-Key` where the backend requires it (order create, proof submit, booking, tutoring request, submit).
* F.DATA.05 MUST: the API client maps Problem Details errors to typed `ApiError` with `code`, `status`, `fieldErrors` and `requestId`. UI shows generic, human messages from a message table keyed by `code`, plus the request id in a small "Reference" line for support. No raw server text is shown.
* F.DATA.06 MUST: a 401 with code `SESSION_EXPIRED` opens the re authentication dialog in place without losing drafts (drafts are also saved to the server and mirrored in memory). A 403 shows the "no access" screen. A 429 shows a calm wait message with the countdown from `Retry-After`.
* F.DATA.07 SHOULD: prefetch on intent (hover or focus of a nav link, pointer down on a task card) to make navigation feel instant.
* F.DATA.08 MUST: suspense boundaries and error boundaries at the route and the widget level, so one failing widget does not blank the page.

## 5.2 Authentication state on the client

* F.AUTH.01 MUST: the session is a cookie the JavaScript cannot read. The client knows who the user is only from `GET /v1/session`, cached in the query cache, with the CSRF token held in memory (never in `localStorage`).
* F.AUTH.02 MUST: no tokens, secrets, personal data or entitlement flags are stored in `localStorage`, `sessionStorage` or IndexedDB. Allowed local storage: theme choice, last used filters, collapsed sidebar, unsent form drafts without sensitive content, all wrapped in try and catch.
* F.AUTH.03 MUST: route guards (loader level) check session, roles and entitlement summary to decide what to render, but the server remains the authority. Guards are for experience, not security, and every guarded screen assumes the API may still answer 403.
* F.AUTH.04 MUST: idle warning dialog two minutes before the idle timeout for staff, with a "Stay signed in" action that pings the session endpoint.

## 5.3 Routing map (high level)

Public: `/`, `/programme`, `/pricing`, `/register`, `/login`, `/forgot`, `/reset/:token`, `/verify/:token`, `/tutors`, `/tutors/:slug`, `/tutoring/request`, `/events`, `/events/:id`, `/privacy`, `/terms`, `/contact`.

Member: `/app` (home), `/app/payment/:orderId`, `/app/practical` (this week), `/app/practical/tasks`, `/app/practical/tasks/:taskId`, `/app/practical/submissions`, `/app/practical/submissions/:id`, `/app/tutoring`, `/app/tutoring/apply`, `/app/tutoring/requests/:id`, `/app/events`, `/app/events/:id`, `/app/career`, `/app/career/library`, `/app/career/library/:id`, `/app/career/affairs`, `/app/career/opportunities`, `/app/career/consultations`, `/app/notifications`, `/app/profile`, `/app/membership`, `/app/privacy`.

Tutor: `/tutor`, `/tutor/profile`, `/tutor/offers`, `/tutor/lessons`, `/tutor/notes`.

Admin: `/admin`, `/admin/payments`, `/admin/payments/:orderId`, `/admin/members`, `/admin/members/:id`, `/admin/tasks`, `/admin/tasks/new`, `/admin/tasks/:id`, `/admin/marking`, `/admin/marking/:submissionId`, `/admin/tutoring/applications`, `/admin/tutoring/requests`, `/admin/tutoring/ledger`, `/admin/events`, `/admin/career/library`, `/admin/career/affairs`, `/admin/career/opportunities`, `/admin/career/advisors`, `/admin/email`, `/admin/audit`, `/admin/privacy`, `/admin/settings`, `/admin/staff`.

* F.ROUTE.01 MUST: every route has a page title (`<title>` updated per route), a meta description for public pages, a canonical URL, and a focus reset to the main heading on navigation (with an announcement for screen readers).
* F.ROUTE.02 MUST: filters, tabs, sort and page are in the URL search params so views are shareable and the back button works.
* F.ROUTE.03 MUST: a catch all 404 route and a route level error element.
* F.ROUTE.04 MUST: unsaved changes guard on editors (task builder, answer editor, application form) with a native style confirm dialog.

## 5.4 Forms

* F.FORM.01 MUST: every form uses a Zod schema shared with the backend. Client validation is for speed and guidance only. The server is the authority and its field errors are displayed.
* F.FORM.02 MUST: validation timing: on blur for the first time, then on change after an error has been shown, and on submit. Errors are linked to inputs with `aria-describedby`, the first invalid field is focused on failed submit, and an error summary at the top lists all errors with links.
* F.FORM.03 MUST: every input has a visible label (placeholder text is never the label), helper text when the rule is not obvious, correct `type`, `inputmode`, `autocomplete` values (`given-name`, `family-name`, `email`, `new-password`, `current-password`, `one-time-code`), and `enterkeyhint`.
* F.FORM.04 MUST: submit buttons show a pending state and are disabled only while pending, to avoid double submission. Idempotency keys protect the server side.
* F.FORM.05 MUST: password fields have a show and hide toggle, a strength hint based on length and the server's breach check result (not composition rules), and allow paste (password managers).
* F.FORM.06 MUST: file inputs show accepted types and the size cap before selection, validate type and size client side for guidance, show upload progress, allow cancel and retry, and show the scan state (checking, ready, rejected).
* F.FORM.07 SHOULD: autosave drafts for long answers every 5 seconds after a change and on blur, with a visible "Saved 14:32" status and an offline indicator.

## 5.5 Frontend security requirements

* F.SEC.01 MUST: no secrets in the bundle. The only build time variables are public (`VITE_API_BASE_URL`, `VITE_APP_ENV`, `VITE_SENTRY_DSN`). Anything prefixed `VITE_` is public by definition. A CI check scans the built bundle for known secret patterns.
* F.SEC.02 MUST: Content Security Policy set by the static host as a header (not only a meta tag): `default-src 'self'`, `script-src 'self'` (hashed or nonce only if inline is required, preferably none), `style-src 'self'` (and a hash for any critical inline style), `img-src 'self' data: blob:` plus the storage and CDN hosts, `font-src 'self'`, `connect-src 'self'` plus the API origin and the monitoring endpoint, `frame-src` only the allow listed video hosts, `frame-ancestors 'none'`, `base-uri 'none'`, `form-action 'self'`, `object-src 'none'`, `upgrade-insecure-requests`. Report only mode in staging first, then enforce.
* F.SEC.03 MUST: Subresource Integrity on any third party script (aim for none). Third party scripts require an ADR.
* F.SEC.04 MUST: no use of `dangerouslySetInnerHTML`, `innerHTML`, `eval`, `new Function`, or `document.write`. A lint rule bans them. Rich content is rendered from JSON by the renderer.
* F.SEC.05 MUST: links built from data are validated: only `https:` and `mailto:` allowed, with `rel="noopener noreferrer"` and `target="_blank"` only for external links, with a visible external link icon and an accessible name that says "opens in a new tab".
* F.SEC.06 MUST: embedded video uses an allow list of hosts and a sandboxed `iframe` with `sandbox`, `referrerpolicy`, `loading="lazy"`, and a click to load poster so no third party request happens before consent.
* F.SEC.07 MUST: cross origin isolation headers where compatible (`Cross-Origin-Opener-Policy: same-origin`), `Referrer-Policy: strict-origin-when-cross-origin`, `X-Content-Type-Options: nosniff`, a restrictive `Permissions-Policy`.
* F.SEC.08 MUST: uploaded files are never rendered inline from user supplied URLs in the app origin. Downloads open with the attachment behaviour, and the filename is shown as text only.
* F.SEC.09 MUST: client side checks (role, entitlement, state) only change the display. Every action also relies on the server rejecting what is not allowed. Tests prove the UI handles 403 and 404 gracefully for actions the UI should not have offered.
* F.SEC.10 MUST: the "no access" and "not found" screens look the same for foreign records, to avoid confirming that an id exists.
* F.SEC.11 MUST: the production build has source maps uploaded to the error tracker only, not served publicly.
* F.SEC.12 MUST: dependency rules as in the backend document (verified registry names, lockfile, frozen installs, audit in CI, SBOM, no install scripts without allow listing).

## 5.6 Performance requirements

* F.PERF.01 MUST: Core Web Vitals targets at the 75th percentile on a mid range phone over a typical South African mobile connection: LCP under 2.5 s, INP under 200 ms, CLS under 0.1. Lighthouse CI budgets: performance 90 or more on public pages, accessibility 100, best practices 95 or more, SEO 95 or more.
* F.PERF.02 MUST: bundle budgets: initial JavaScript for a public page under 120 KB gzipped, for the member shell under 180 KB gzipped, each lazy route chunk under 90 KB gzipped, the editor chunk (Tiptap) loaded only on editor routes, the charts chunk only on report routes. Enforced by `size-limit` in CI.
* F.PERF.03 MUST: route level code splitting, `modulepreload` for the next likely route, images responsive with `srcset`, modern formats (AVIF, WebP) with explicit width and height to prevent layout shift, lazy loading below the fold.
* F.PERF.04 MUST: fonts: two variable files only (Geist Sans, Geist Mono), preload the sans file, system fallback with matched metrics to avoid shift.
* F.PERF.05 MUST: long lists (admin tables, library) use pagination or virtualisation beyond 100 rows. The marking queue and payments queue paginate by cursor.
* F.PERF.06 SHOULD: service worker for offline shell is deferred. Do not add one in Release 1 (cache invalidation and security risk outweigh the benefit for this audience). Offline tolerance is handled by the answer editor's local draft mirror.
* F.PERF.07 MUST: a reduced data friendly mode honouring `Save-Data`: no autoplay media, no prefetch of heavy chunks.
* F.PERF.08 MUST: no layout shift when skeletons resolve, skeleton dimensions match final content.

## 5.7 Accessibility requirements (WCAG 2.2 AA minimum)

* F.A11Y.01 MUST: semantic HTML first (`header`, `nav`, `main`, `section`, `article`, `footer`, `button`, `a`, `ul`, `table`), ARIA only to fill gaps. One `h1` per page, heading levels never skipped.
* F.A11Y.02 MUST: all functionality available by keyboard, logical tab order, visible focus on everything focusable (focus ring spec in section 8), no keyboard traps, skip to content link as the first focusable element, roving tabindex for toolbars and tabs, `Escape` closes overlays and returns focus to the trigger.
* F.A11Y.03 MUST: text contrast 4.5 to 1 minimum (body text in this system exceeds 7 to 1), large text and UI component boundaries 3 to 1 minimum. Tokens carry contrast figures (section 7) and a CI script recomputes them.
* F.A11Y.04 MUST: never rely on colour alone. Status uses icon plus text plus colour. Required fields use text "(required)" and not only an asterisk. Charts use patterns or direct labels.
* F.A11Y.05 MUST: targets at least 44 by 44 CSS pixels on touch layouts (24 by 24 minimum on dense desktop admin tables with adequate spacing, per WCAG 2.2 target size).
* F.A11Y.06 MUST: respect `prefers-reduced-motion` (no parallax or large movement, replace with fades under 120 ms), `prefers-color-scheme` (initial theme) with a manual override stored locally, `prefers-contrast: more` (stronger borders and text), `prefers-reduced-transparency` (opaque surfaces instead of blur), and forced colours mode (Windows High Contrast) with system colours for borders and focus.
* F.A11Y.07 MUST: live regions. A polite announcer for saves, uploads complete, submission received and filter result counts. An assertive one only for errors that block progress.
* F.A11Y.08 MUST: dialogs trap focus, label themselves (`aria-labelledby`), restore focus on close, and are scroll locked without layout jump.
* F.A11Y.09 MUST: tables have captions or accessible names, header cells with scope, sortable columns announce sort state, row actions have accessible names that include the row subject ("Verify payment for reference LM123456").
* F.A11Y.10 MUST: timeouts warn the user and can be extended, drafts are never lost.
* F.A11Y.11 MUST: language attribute set (`en-ZA`), plain language copy at a grade 8 reading level for instructions and errors, no jargon without explanation.
* F.A11Y.12 MUST: drag interactions (marking rubric reorder, task block reorder) always have a keyboard and button alternative (move up, move down).
* F.A11Y.13 MUST: automated axe checks in Playwright for every screen in light and dark, plus a manual screen reader pass (NVDA with Firefox or Chrome, VoiceOver with Safari on iOS) before each release, plus a keyboard only pass, recorded in the release checklist.
* F.A11Y.14 SHOULD: a published accessibility statement with a contact route.

## 5.8 Testing requirements

* F.TEST.01 MUST: component tests (Vitest and Testing Library) query by role and label, never by test id unless unavoidable, for every component in `components/ui` and every feature container, covering each state in the component state tables in section 9.
* F.TEST.02 MUST: API mocking in tests uses MSW with handlers generated from the shared contracts, so tests fail when the contract changes.
* F.TEST.03 MUST: Storybook stories for every UI component and state, with a11y checks and visual regression snapshots in light and dark and at three widths.
* F.TEST.04 MUST: Playwright end to end journeys on Chromium, WebKit and Firefox for the critical paths, on desktop and a mobile viewport:
  1. Visitor registers, verifies email, creates a membership order, uploads a PoP, lands on the dashboard with provisional access.
  2. Visitor registers and chooses email proof, sees the 24 hour notice.
  3. Admin signs in with TOTP, verifies a payment, the member's banner changes.
  4. Admin creates and schedules a task, it appears for the member at release.
  5. Member opens the task, answers with autosave, submits, sees the receipt and the late flag when applicable, opens the model answer.
  6. Marker claims a submission, scores, releases feedback, member reads it.
  7. Expired member sees the renewal state and still reads old content.
  8. Session expiry while writing an answer does not lose the draft.
  9. Visitor submits a tutoring request. Admin coordinates through the board to completion (Release 2).
  10. Member books an event and receives joining details after verification (Release 3).
* F.TEST.05 MUST: every journey runs the axe scan at each new screen and in both themes.
* F.TEST.06 MUST: negative tests: 403 and 404 handling, validation errors from the server, network failure on submit with retry, upload failure, scan rejection, rate limit message.
* F.TEST.07 SHOULD: visual regression tolerance 0.1 percent, reviewed by a human when it changes.
* F.TEST.08 MUST: tests never skipped to unblock a merge. Flaky tests are fixed or quarantined with a ticket and an owner within a week.

## 5.9 Copy, content and localisation

* F.COPY.01 MUST: English (South Africa) first. All user facing strings live in a message catalogue (for example with `@formatjs/intl` or a small typed dictionary) so isiZulu, Afrikaans and others can be added later without code changes. No string concatenation for sentences, use ICU message formats with plurals.
* F.COPY.02 MUST: tone is professional, warm and direct, in line with a legal education brand. Short sentences. Active voice. No exclamation marks in errors. No humour in errors or payment screens.
* F.COPY.03 MUST: money format shown as "R699" when whole in marketing contexts, and always two decimals in tables and receipts (`R699.00`), using `Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR' })` and checking that the thin space separators render correctly. Never use the word "ZAR" in the interface.
* F.COPY.04 MUST: dates in the form `Fri 21 Nov 2026`, times in 24 hour form `14:30`, always with the time zone abbreviation `SAST` where a deadline is shown. Relative dates ("due in 2 days") always sit beside the absolute date.
* F.COPY.05 MUST: error message pattern: what happened, what it means for the user, what to do next, optional reference id. Example: "We could not save your answer. Your draft is safe on this device. Check your connection and try again. Reference 8F3A21."
* F.COPY.06 MUST: legal text (terms, privacy notice) is supplied by an attorney and versioned. The UI shows the version and date.
* F.COPY.07 MUST: avoid dashes of any kind in interface copy as well, matching the owner's standing writing preference.

## 5.10 Build and delivery for the frontend

* F.BUILD.01 MUST: Vite production build with hashed asset names, immutable cache headers on assets (`Cache-Control: public, max-age=31536000, immutable`), `no-cache` on `index.html`, Brotli compression, HTTP/2 or 3 from the CDN.
* F.BUILD.02 MUST: environment configuration through build time public variables and a small `/config.json` fetched at boot only if the same build must run in multiple environments (otherwise bake in at build time).
* F.BUILD.03 MUST: CI gates as in the backend document plus: type check, lint (including a11y rules), unit and component tests, Storybook build, bundle size check, Lighthouse CI, Playwright on preview, secret scan of the built bundle.
* F.BUILD.04 MUST: the build is reproducible and signed with the commit SHA, with the SBOM attached.
* F.BUILD.05 MUST: a `version.json` served beside the app. The client checks it on window focus and shows a calm "A new version is available. Refresh when ready" banner, never forcing a reload during an unsaved edit.
* F.BUILD.06 SHOULD: browser support: the last two versions of Chrome, Edge, Firefox, Safari (macOS and iOS), plus Samsung Internet. Use the Vite `build.target` to match, with a browserslist file, and a friendly unsupported browser notice.

# 6. Design language and principles

## 6.1 Brand feel

LM Legal serves law students who want to be taken seriously by law firms. The interface should feel like a good chambers library at night or a well run firm's reception in daylight: calm, precise, trustworthy, quietly premium. Not startup playful. Not a template.

Visual ingredients, kept strictly few:

* Deep ink navy and warm ivory paper as the foundation.
* One accent: brass (a muted antique gold). Used for text emphasis, selected states, key marks and the primary action in dark mode. Never more than one accent.
* Generous whitespace, hairline dividers, restrained shadows, tight typography with real hierarchy.
* Rare moments of delight: a quiet check animation on submission, a soft rise of a card on hover. Nothing bounces for show.

## 6.2 Principles

1. Clarity over decoration. Every element has a job. If it does not help the user read, decide or act, remove it.
2. One primary action per screen. It is the most prominent control and is unmistakable.
3. Deference. Content (the task, the feedback, the answer) is the hero. Chrome stays quiet.
4. Depth through layering, not effects. Canvas, raised surface, overlay. Three layers only.
5. Every state is designed: default, hover, focus, pressed, disabled, loading, empty, error, success. A component is not finished until its states are.
6. Respond immediately. Controls react on pointer down. Motion can always be interrupted. Optimistic or skeleton feedback within 100 ms.
7. Trust cues around money and marks. Payments, access state and marks always show exact amounts, dates and statuses in plain language with a next step.
8. Same meaning, same look. Status colours, icons and wording are used identically everywhere.
9. Accessible by construction. Contrast, focus, targets and motion rules are tokens and component behaviour, not afterthoughts.
10. Light mode is bright and paper like. Dark mode is premium and elegant, not a simple inversion. It has its own tuned values.

# 7. Colour system

All colours are defined as semantic tokens (named by role). Components use only tokens. There are two complete token sets, light and dark, and a third override set for increased contrast. Values below are final unless a contrast check fails in CI.

Contrast figures are WCAG relative luminance ratios. Figures marked (derived) were computed for this document from the listed hex values. The CI token check recomputes all of them and fails the build if a text token drops under 4.5 to 1 or a component boundary token drops under 3 to 1 on its allowed backgrounds.

Naming convention in code: custom properties use underscores, for example `--lm_text_primary`, so the token file contains no dashes in names. The Tailwind theme layer maps them to utility names.

## 7.1 Light theme

Surfaces:

* `lm_canvas` #F7F3EC: page background (warm ivory paper).
* `lm_raised` #FDFBF7: cards, panels, inputs, popovers.
* `lm_sunken` #E9E1CD: wells, table header bands, code and quote backgrounds, disabled field fill. Controls must never sit on sunken (see rule below).
* `lm_overlay` #FDFBF7 with a shadow: menus, dialogs, tooltips (same colour as raised, depth comes from shadow and a scrim).
* `lm_scrim` rgba(11, 23, 38, 0.48): behind dialogs and sheets.

Text:

* `lm_text_primary` #0B1726: 16.3 to 1 on canvas. Body and headings.
* `lm_text_secondary` #3E4A5A: 8.14 to 1 on canvas, 6.91 to 1 on sunken (derived). Supporting text.
* `lm_text_muted` #566170: 5.69 to 1 on canvas, 4.83 to 1 on sunken (derived). Captions, placeholders, timestamps. Never smaller than 13 px.
* `lm_text_brass` #7A5A1E: 5.74 to 1 on canvas, 6.14 to 1 on raised (derived), 4.87 to 1 on sunken (derived). Accent text, eyebrow labels, selected nav text.
* `lm_text_on_primary` #F7F3EC: on the primary action fill, 13.77 to 1.
* `lm_text_link` uses `lm_text_brass` with an underline (underline always on for links inside body text).

Actions and borders:

* `lm_primary` #14263F: primary button fill and strong navigational emphasis. 13.77 to 1 against canvas text.
* `lm_primary_hover` #1D3557: hover fill, 11.17 to 1 with on primary text (derived).
* `lm_primary_pressed` #0B1726: pressed fill, 16.3 to 1 with on primary text (derived).
* `lm_border_control` #8A8577: input, checkbox, radio, switch outlines. 3.33 to 1 on canvas, 3.56 to 1 on raised. Rule: because it is only 2.83 to 1 on sunken (derived), controls may sit on canvas or raised only, never on sunken.
* `lm_border_hairline` #D9D0BB: decorative dividers and card edges, never the only indicator of a control or a state.
* `lm_focus_ring` #14263F: 13.77 to 1 on canvas. Specified in section 8.6.
* `lm_decor_gold` #D4A373: 2.04 to 1, decoration only (large ornamental shapes, the logo mark's accent, chart gridline accents). Never text, never a control boundary.

Status (each has a text or icon colour and a quiet surface):

* `lm_error` #A32A2A (6.5 to 1 on canvas), surface `lm_error_surface` #F6E3E1, text on its own surface 5.82 to 1 (derived).
* `lm_success` #1F6B4A (5.82 to 1), surface `lm_success_surface` #E1EFE7, 5.43 to 1 (derived).
* `lm_warning` #8A5A00 (5.36 to 1), surface `lm_warning_surface` #F5E8CC, 4.88 to 1 (derived).
* `lm_info` #1F4E79 (7.83 to 1 on canvas, 8.38 to 1 on raised, derived), surface `lm_info_surface` #E1EBF4, 7.17 to 1 (derived).
* Body text on any status surface uses `lm_text_primary` (14.59 to 1 on the error surface, derived).

## 7.2 Dark theme (premium, elegant)

Dark is a tuned navy black palette with ivory text and brass as the signature. It avoids pure black and pure white (less glare, richer depth).

Surfaces (three layers, each lighter as it rises):

* `lm_canvas` #0B1017: page background.
* `lm_raised` #111823: cards, panels, inputs.
* `lm_overlay` #172130: menus, dialogs, popovers, tooltips.
* `lm_sunken` #0A0F15 (slightly below canvas) for wells and code areas (decorative surface, text on it must still pass, uses primary text).
* `lm_scrim` rgba(3, 6, 10, 0.64).
* `lm_hairline` ivory at 10 percent (rgba(236, 231, 219, 0.10)): dividers and card edges, decorative only.

Text:

* `lm_text_primary` #ECE7DB: 15.46 to 1 on canvas, 14.44 to 1 on raised, 13.13 to 1 on overlay.
* `lm_text_secondary` #B4B0A4: 8.8, 8.22 and 7.47 to 1 on canvas, raised, overlay.
* `lm_text_muted` #8E8B80: 5.59, 5.22 and 4.75 to 1 on canvas, raised, overlay.
* `lm_text_brass` #C8A56A: 8.22, 7.67 and 6.98 to 1 on canvas, raised, overlay.
* `lm_text_on_primary` #0B1017: on the brass fill, 8.22 to 1.

Actions and borders:

* `lm_primary` #C8A56A (brass fill, the one accent doing the work of the navy button in light mode).
* `lm_primary_hover` #D8B97F: dark text on it 10.14 to 1 (derived).
* `lm_primary_pressed` #B0904F: dark text on it 6.31 to 1 (derived).
* `lm_border_control` #6F7886: 4.28, 3.99 and 3.63 to 1 on canvas, raised, overlay. Controls may sit on any of the three.
* `lm_focus_ring` #C8A56A: 8.22 to 1 on canvas.
* `lm_decor_gold` #C8A56A at lower opacity, decoration only.

Status:

* `lm_error` #F08A8A (7.91 to 1), surface #2A1517, 7.15 to 1 (derived).
* `lm_success` #6CCBA0 (9.71 to 1), surface #0F2A1F, 7.79 to 1 (derived).
* `lm_warning` #E3B35A (9.87 to 1), surface #2B2210, 8.11 to 1 (derived).
* `lm_info` #8FB8E8, surface #12233A, 7.68 to 1 (derived).
* Body text on status surfaces uses `lm_text_primary` (13.97 to 1 on the error surface, derived).

Dark mode finishing rules:

* Elevation is shown by lighter surfaces plus a hairline top edge (inner highlight at 6 percent ivory), not by dark shadows alone.
* Brass is used sparingly: the primary button, selected nav indicator, key numbers, focus rings and small accents. Large brass fills are avoided except the primary button.
* Images and illustrations are dimmed slightly (brightness 0.92) and never pure white backgrounds. Uploaded documents preview inside a framed surface so a white PDF does not glare.
* Optional subtle depth: a very soft radial navy glow (at 6 percent) behind the hero and top of the dashboard only. Disabled under `prefers-reduced-transparency` and `prefers-contrast: more`.

## 7.3 Increased contrast overrides

When `prefers-contrast: more` is set, apply: text muted becomes text secondary, hairlines become `lm_border_control`, focus ring thickness 3 px, status surfaces gain a 1 px border in the status colour, brass text in light mode darkens to #5E4412 (verify 7 to 1 or better in CI).

## 7.4 Theme switching

* F.THEME.01 MUST: three choices in profile and in the topbar menu: System, Light, Dark. Default System.
* F.THEME.02 MUST: the theme is applied before first paint by a tiny inline script (hashed in the CSP) that sets `data-theme` on the root element from local storage or `prefers-color-scheme`, to avoid a flash.
* F.THEME.03 MUST: `color-scheme: light dark` is set so native controls, scrollbars and form widgets match.
* F.THEME.04 MUST: transitions between themes are instant (no animated colour fade), except a 150 ms fade of the background for comfort, removed under reduced motion.
* F.THEME.05 MUST: meta `theme-color` follows the canvas colour per theme.

## 7.5 Colour usage rules

* Accent budget: brass appears at most in 3 places in the viewport at once in light mode (excluding the logo), for example an eyebrow label, a selected nav item and a key number. This protects its meaning.
* Status colours are for status only (never decoration, never branding).
* Use `lm_text_brass` for text, `lm_decor_gold` for ornament, never swap them.
* Never place `lm_text_muted` on a coloured surface. Use secondary or primary text there.
* Data visualisation palette (admin charts): navy #14263F, brass #7A5A1E, steel #566170, teal #1F6B6B, plum #6B3F6B with direct labels and pattern fills as a second channel. In dark mode use tints validated at 3 to 1 or better against the chart background. Maximum five series.

# 8. Foundations

## 8.1 Typography

Typeface: Geist Sans for all interface and body text, Geist Mono for reference numbers, payment references, code, amounts in tables where alignment matters, and shortcuts. Variable font, weights 400, 500, 600 only.

Scale (size and line height in px at the 16 px root, with letter spacing). Fluid scaling applies only to display and heading sizes through `clamp()`:

* Display (marketing hero): clamp 40 to 64, line height 1.05, weight 600, tracking minus 0.02em.
* H1: clamp 30 to 40, line height 1.15, weight 600, tracking minus 0.015em.
* H2: clamp 24 to 30, line height 1.2, weight 600, tracking minus 0.01em.
* H3: 20, line height 1.3, weight 600.
* H4: 17, line height 1.4, weight 600.
* Body large: 18, line height 1.6, weight 400 (task instructions and article reading text).
* Body: 16, line height 1.6, weight 400 (default).
* Body small: 14, line height 1.5, weight 400.
* Label: 14, line height 1.3, weight 500.
* Caption: 13, line height 1.4, weight 400 (minimum size in the product).
* Eyebrow: 12 caps with tracking 0.08em, weight 600, in brass text. Allowed only at 12 px because it is uppercase and short, always paired with strong contrast.
* Mono: 14, line height 1.5, tabular figures.

Rules:

* F.TYPE.01 MUST: tabular numerals for money, counts and dates in tables (`font-variant-numeric: tabular-nums`).
* F.TYPE.02 MUST: long form reading (articles, task instructions, feedback) uses a maximum line length of 68 characters (about 38rem) and body large size.
* F.TYPE.03 MUST: text can be resized to 200 percent and reflow with no loss. All sizes are in `rem`. Layouts avoid fixed heights for text containers.
* F.TYPE.04 MUST: no text over images unless a scrim guarantees 4.5 to 1.
* F.TYPE.05 MUST: sentence case everywhere except the eyebrow. No all caps in buttons.
* F.TYPE.06 SHOULD: `text-wrap: balance` for headings and `pretty` for paragraphs.

## 8.2 Spacing and layout grid

* Base unit 4 px. Spacing scale: 0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128. Named steps `space_1` to `space_14`.
* Breakpoints (min width): `sm` 480, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536. Layout is mobile first. Container queries are used for components that live in different widths (cards, tables).
* Page container maximum widths: marketing 1200, member app content 1120, reading column 680 (task, article, feedback), admin full width up to 1600 with a readable inner max for forms (560).
* Grid: 4 columns under `md` with 16 px gutters and 16 px page margins (never less than 16 px). 8 columns at `md` with 24 px gutters and 32 px margins. 12 columns at `lg` and above with 24 px gutters and 40 px margins.
* Vertical rhythm: section spacing 64 on desktop, 40 on mobile. Card padding 24 on desktop, 16 on mobile. Stack gaps 16 within groups, 24 between groups.
* Safe areas: bottom navigation and sticky bars add `env(safe-area-inset-bottom)`.

## 8.3 Shape

* Radius scale: `radius_xs` 4 (tags, small chips), `radius_sm` 8 (inputs, buttons), `radius_md` 12 (cards), `radius_lg` 16 (dialogs, sheets), `radius_pill` 999 (badges, toggle).
* Corner style continuous (use `corner-shape` where supported, otherwise standard radius).
* Border widths: 1 px hairline, 1.5 px for controls, 2 px focus ring.

## 8.4 Elevation

Light mode (shadow colour uses navy at low opacity, never pure black):

* `elev_0` none (canvas).
* `elev_1` cards: `0 1px 2px rgba(11, 23, 38, 0.06), 0 0 0 1px #D9D0BB`.
* `elev_2` raised on hover and sticky bars: `0 4px 12px rgba(11, 23, 38, 0.08), 0 1px 2px rgba(11, 23, 38, 0.06)`.
* `elev_3` menus and popovers: `0 12px 32px rgba(11, 23, 38, 0.14), 0 2px 6px rgba(11, 23, 38, 0.08)`.
* `elev_4` dialogs and sheets: `0 24px 64px rgba(11, 23, 38, 0.22)`.

Dark mode: shadows are minimal. Use surface lightness steps (canvas, raised, overlay), a 1 px hairline border `rgba(236, 231, 219, 0.10)`, and an inner top highlight `inset 0 1px 0 rgba(236, 231, 219, 0.06)`. Dialogs add `0 24px 64px rgba(0, 0, 0, 0.5)`.

Translucency: the sticky topbar and the mobile bottom bar may use a blurred translucent surface (`backdrop-filter: blur(16px) saturate(120%)`, 80 percent opacity of the surface) but must fall back to an opaque surface under `prefers-reduced-transparency`, when the backdrop filter is unsupported, and in forced colours mode. Text on them must keep 4.5 to 1 against the worst case beneath.

## 8.5 Motion

Principles: response on pointer down, interruptible, one to one with the finger when dragging, short, purposeful, and fully reduced when requested.

Durations and easing tokens:

* `motion_instant` 0 to 80 ms: press feedback (scale 0.98 on buttons, applied on pointer down).
* `motion_fast` 120 ms: hover colour, focus ring, tooltip.
* `motion_base` 200 ms: dropdowns, tabs underline, toasts in.
* `motion_slow` 320 ms: dialogs, sheets, page region transitions.
* Easing: `ease_out` cubic bezier (0.22, 1, 0.36, 1) for entering, `ease_in` (0.4, 0, 1, 1) for leaving, `ease_inout` (0.65, 0, 0.35, 1) for moving.
* Springs (sheets, drag release, layout moves): stiffness 400, damping 34, mass 1 (critically damped, no overshoot) in the spring library, and always interruptible, picking up velocity.

Patterns:

* Page transitions: a 150 ms fade and 6 px rise of the main content, no sliding the whole page. Skipped on reduced motion.
* Lists: items fade in with a 24 ms stagger, maximum 8 items staggered.
* Success moment: a submission receipt draws a check with a 400 ms stroke animation and a polite live region message. Reduced motion: static check.
* Skeletons: a slow shimmer (1.6 s) at low contrast. Reduced motion: static skeleton.
* Never animate layout properties that cause reflow on large trees. Prefer `transform` and `opacity`. Do not use `will-change` globally.
* F.MOTION.01 MUST: under `prefers-reduced-motion: reduce`, durations over 120 ms are replaced by opacity fades of 80 to 120 ms, springs are removed, parallax and shimmer are removed, and autoplaying motion stops.
* F.MOTION.02 MUST: no flashing content (never more than 3 flashes per second).

## 8.6 Focus ring

* Light: 2 px solid `lm_focus_ring` (#14263F) with a 2 px offset and an inner 2 px gap in canvas so it reads on any surface (double ring: canvas gap then navy).
* Dark: 2 px solid #C8A56A with a 2 px offset.
* Shown with `:focus-visible` only (keyboard and assistive focus), never removed. In forced colours mode use `Highlight`.
* Focus ring radius follows the element radius plus the offset.
* Inputs show the ring as a border colour change plus the ring, to be obvious inside dense forms.
* Scrolling containers that need keyboard scrolling are focusable (`tabindex="0"`) with the ring.

## 8.7 Iconography

* Lucide icons, 24 px grid, 1.5 px stroke, rounded caps and joins, `currentColor`. Sizes: 16 (inline with text), 20 (buttons and form), 24 (navigation), 32 and 48 (empty states and illustrations).
* Icons next to text are decorative (`aria-hidden`). Icon only buttons always have an accessible name and a tooltip.
* Status icons: check circle (success), alert triangle (warning), x circle (error), info circle (info), clock (pending), lock (restricted), shield check (verified), upload, download, file text, calendar, users, graduation cap, briefcase, megaphone or newspaper (current affairs), compass (career).
* The brand mark: a monogram "LM" in a squared outline with a small brass notch, delivered as an SVG with `currentColor` and a brass accent variable. The wordmark "LM Legal" uses Geist at weight 600 with tracking 0.02em.

## 8.8 Imagery and illustration

* Photography: editorial, desaturated and warm, real people (students, legal workplaces), South African context. Always with alt text. Never stock cliché of gavels and scales on the product screens.
* Illustration: line illustrations in navy with a single brass accent, used only in empty states and onboarding.
* Avatars: initials on a tinted circle (navy at 12 percent with navy text in light, ivory at 12 percent with ivory text in dark) by default, uploaded photo optional for tutors.
* Image rules: explicit dimensions, aspect ratio boxes, AVIF and WebP, a blur or solid placeholder in the token surface colour.

# 9. Component specification

Each component below lists anatomy, variants, sizes, and the states that must exist in Storybook and tests. State names used everywhere: default, hover, focus, pressed, disabled, loading, error, success, empty where relevant.

## 9.1 Buttons

* Variants: primary (fill `lm_primary`, on primary text), secondary (raised surface, 1.5 px `lm_border_control`, primary text), tertiary or ghost (no fill, text brass or primary, underline on hover), destructive (fill `lm_error` with ivory text in light, outline error in dark to avoid a loud red block), link (inline).
* Sizes: small 32 high (admin dense only), medium 44 high (default), large 52 high (marketing, mobile primary).
* Padding: horizontal 20 (medium), radius `radius_sm`, label weight 500, icon gap 8.
* States: hover (fill `lm_primary_hover`, 120 ms), focus (ring), pressed (fill pressed colour plus scale 0.98 on pointer down), disabled (fill `lm_sunken`, text muted, no shadow, `aria_disabled` used so it stays focusable with an explanation tooltip when the reason matters), loading (spinner replaces icon, label stays, width locked, `aria_busy`, not clickable), success (brief check on completion for 1.2 s in forms where it helps).
* Rules: one primary per view region. Destructive actions need a confirm dialog that restates the object and consequence. Icon only buttons are 44 by 44 with a tooltip.

## 9.2 Text input, textarea, select

* Anatomy: label above (label style), optional helper text below, input box (44 high, radius `radius_sm`, 1.5 px border `lm_border_control`, raised fill, 12 by 14 padding), optional leading icon, optional trailing action (show password, clear), error message below with an icon.
* States: default, hover (border to text secondary), focus (border `lm_primary` or brass in dark plus ring), filled, disabled (sunken fill, muted text, border hairline, note: disabled controls are exempt from contrast but still legible), read only (no border fill, dashed hairline), error (border `lm_error`, error icon, message text in error colour plus primary text for the instruction), success (check icon, only for async validated fields such as unique reference).
* Textarea: auto grows to 12 rows then scrolls, shows a character or word counter at the bottom right (`aria_live` polite at thresholds only), resize handle vertical only.
* Select: native `select` on mobile for the best behaviour, custom listbox (Radix select) on desktop, with type ahead search for long lists (school list, modules).
* Rules: labels never inside the field. Placeholder is an example, in muted text, and never carries required information.

## 9.3 Checkbox, radio, switch

* 24 by 24 visible box inside a 44 by 44 hit area. Border 1.5 px `lm_border_control`, checked fill `lm_primary` with an on primary tick (brass fill and dark tick in dark mode).
* States: unchecked, checked, indeterminate, hover, focus, pressed, disabled, error (border error and message linked).
* Switch: 44 by 26 track, 22 knob, on state fill primary, knob travels with a 200 ms spring, label to the right, state announced as on or off, never colour only (knob position and an on or off text option in settings lists).

## 9.4 File upload

* Dropzone: dashed hairline border (`lm_border_control` for the boundary requirement), icon, instruction "Drop a PDF or image here, or choose a file", accepted types and size, keyboard accessible button, drag over state (brass tint at 8 percent and solid border), error state with specific message ("This file is 8.2 MB. The limit is 5 MB.").
* File row after selecting: icon, name (truncated in the middle, full name in a tooltip), size, progress bar (determinate), state badge (Uploading, Checking, Ready, Rejected), remove or retry button.
* Progress is also announced politely at 25 percent steps.

## 9.5 Cards

* Base card: raised surface, radius `radius_md`, padding 24, `elev_1`. Clickable cards are a single link or button element with a visible title as the accessible name and a hover lift to `elev_2` with 1 px translate up, and pressed returning to `elev_1`.
* Variants: stat card (eyebrow label, large number in Display or H1 size with tabular numerals, trend line), task card (this week), list card (compact row list), action card (icon, title, text, chevron), empty card.
* Rules: no nested cards. Cards in a grid align by the top edge and equalise height through the grid, not fixed heights.

## 9.6 Badges, tags, chips

* Status badge: pill, 24 high, 12 horizontal padding, caption text weight 500, icon 14 plus text, status surface fill, status text colour, no border (light) or a 1 px status border at 30 percent (dark).
* Status map: Provisional (warning), Active (success), Pending verification (info), Rejected (error), Revoked (error), Expired (neutral sunken with muted text), Draft (neutral), Scheduled (info), Released (success), Late (warning), On time (success), Feedback ready (brass: `lm_text_brass` on a brass tinted surface, the one allowed accent badge), Not reviewed (neutral).
* Filter chip: 32 high, toggleable, `aria_pressed`, selected state fill primary tint and brass text.
* Tag: radius xs, sunken fill, secondary text, not interactive unless inside a link.

## 9.7 Navigation components

* Public header: logo left, links (Programme, Pricing, Tutors, Events), right side theme toggle, Log in (secondary), Join now (primary). Sticky with translucent surface after scroll, `elev_1` on scroll. Mobile: menu button opens a full height sheet with the same links.
* Member shell (desktop): left sidebar 264 wide (collapsible to 72 icons only), topbar 64 high with page title or breadcrumb, search (command palette, `Ctrl` or `Cmd` plus `K`), notifications bell with unread badge, theme toggle, avatar menu. Sidebar groups: Home, Phase 1 Practical (This week, All tasks, My submissions), Phase 2 Tutorship, Events, Phase 3 Career Hub (Library, Current affairs, Opportunities, Consultations), then Membership and Profile at the bottom. Locked items show a lock icon and explain why on focus or hover ("Practical tasks ended on 14 Oct 2026. Renew to unlock new tasks.").
* Member shell (mobile): top bar (logo, bell, avatar), bottom tab bar with five items (Home, Practical, Tutors, Career, More), 56 high plus safe area, active item with brass indicator and label always visible. The More sheet lists Events, Membership, Profile, Help.
* Admin shell: darker navy sidebar in light mode (`lm_primary` surface with ivory text) and the standard raised sidebar in dark, with grouped sections (Overview, Payments and members, Practical, Tutoring, Events, Career content, System). A persistent banner label "Admin" in brass next to the logo, to prevent confusion with the member view.
* Breadcrumbs for depth beyond two levels, separator is a chevron icon not a dash or slash, `aria_current="page"` on the last item.
* Tabs: underline style, 2 px indicator in brass (light uses brass text colour for the indicator, 3 to 1 or better against canvas, verified), arrow key navigation, panel labelled by the tab.
* Pagination: previous and next with a "Page 2 of 14" label, and a rows per page select in admin tables.
* Command palette: modal with search input, grouped results (Pages, Tasks, Members for admins), keyboard navigable, `aria_live` count.

## 9.8 Feedback components

* Toast: bottom centre on mobile, bottom right on desktop, 360 wide max, icon, title, optional action, auto dismiss after 6 s (pauses on hover and focus, never auto dismiss errors that need action), swipe to dismiss on touch, announced politely, stack of up to 3.
* Banner (inline, page level): status surface, icon, bold lead sentence, optional action, dismissible only for informational. Used for: Provisional access, Payment rejected, Renewal needed, New version available, Maintenance.
* Alert in forms: error summary at the top of the form, focus moved to it on failed submit.
* Dialog (modal): radius lg, `elev_4`, max width 480 (confirm), 640 (forms), 880 (viewer), scrim, focus trap, title, description, actions right aligned with primary last on desktop and stacked full width on mobile. Destructive confirmations name the object.
* Sheet: side sheet on desktop (width 480) for detail previews in admin, bottom sheet on mobile with drag handle, snap points (half, full), spring motion, drag dismiss, a visible close button as well.
* Tooltip: 8 radius, overlay surface, caption text, appears on hover after 400 ms and on focus immediately, never contains required information or interactive content.
* Popover and menu: overlay surface, `elev_3`, 4 px padding, items 40 high, keyboard type ahead, destructive items separated.
* Skeleton: matches the final layout, `lm_sunken` base with a subtle shimmer.
* Empty state: icon or illustration (48), H3 title, one sentence of explanation, one primary action, optional secondary link.
* Error state: icon, title "We could not load this", reason in plain language, a Try again button, and the reference id in mono caption.
* Progress: linear determinate bar (4 high, radius pill, brass fill in light uses `lm_text_brass` colour, dark uses brass), circular spinner 20 and 32 for loading, step indicator for multi step flows (numbered, with the current step labelled "Step 2 of 4").

## 9.9 Data display

* Table (admin): sticky header on `lm_sunken`, 48 row height (40 dense), zebra off (use hairline row dividers), hover row tint (navy 4 percent, ivory 4 percent in dark), selected row brass left border 3 px plus tint, sortable header buttons with arrow icons and `aria_sort`, row actions in a trailing overflow menu plus the most common action as a visible button, bulk selection checkbox column with a toolbar that appears above, column visibility menu, empty and error states inside the table body, skeleton rows while loading. On mobile (below `md`) tables transform to stacked cards with label and value pairs, keeping the primary action visible.
* Definition list: label muted caption above value body, two columns at `md`, used for order and member details.
* Timeline: vertical line, dots with icons, timestamp, actor and action in plain language. Used on order detail, submission detail and tutoring request.
* Stat and trend: number, label, delta with an arrow icon and text ("up 12 from last week"), never colour only.
* Calendar (events): month grid on desktop with event pills (title truncated, time), a week list and a day agenda on mobile, today ring in brass, keyboard navigation with arrow keys across days, `aria_label` for each day cell with the event count, event pills are buttons that open the detail.
* Rich text renderer: styles for headings, paragraphs at body large, lists, quotes (left rule in brass decoration colour, italic off, text secondary), tables, callouts (info, warning, tip with icon), statute extract block (mono or serif off, sunken surface, citation in caption above), links with underline, images with captions.

## 9.10 Domain components

* Task card: eyebrow with the week label ("Week 12"), title (H3), one sentence scenario summary, meta row (area of law tag, estimated time, due date with time and `SAST`), status badge, primary action label that adapts (Start, Continue, View submission, View feedback).
* Block renderer: each block type from the backend model rendered with consistent spacing (24 between blocks), block anchors for deep links, keyboard focus order following the reading order.
* Answer editor: toolbar (bold, italic, lists, quote, undo, redo) as a roving toolbar, content area with a minimum 240 height and reading width, word counter with a limit state (normal, near limit, over limit), autosave status chip, a locked read only mode after submission, spell check on, paste as plain text option.
* Submission receipt: a confirmation card with a check, the receipt id in mono, timestamp, on time or late badge with "by 2 h 14 min", a summary of what was submitted, next steps (model answer link, feedback expected), and a Download receipt as PDF action.
* Feedback panel: overall score (if used), rubric list with criterion, level descriptor and comment, marker comments anchored to blocks, a "Compare with model answer" toggle in split view on desktop.
* Payment instruction card: amount (Display size, mono tabular), reference (mono, large, copy button with a "Copied" announcement), bank name, account name, account number, branch code, account type each with a copy button, a prominent notice "Use this reference or we cannot match your payment", and the two proof options as selectable cards.
* Access state banner: describes the current state in plain language, with date and action. Examples: "Provisional access until 28 Nov 2026 while we verify your payment", "Your payment is verified. Access runs until 21 Nov 2027", "Weekly tasks ended on 21 Nov 2026. You still have full access to everything else. Renew weekly tasks for R[CONFIRM]".
* Tutor card: photo or initials, name, modules (up to 3 chips then plus N), delivery methods icons, rating if available, View profile button.
* Opportunity card: type tag, title, organisation, location, closing date with relative text and an urgency badge when under 7 days, Apply link (external icon), save button.
* Event card and event detail panel: date block (day, month), title, presenter, time range with `SAST`, price in rand or "Free", places left with a scarcity note under 10 ("8 places left") using text and an icon, Book button, sold out state.
* Marking rubric row: criterion name, level radio group, comment field, points.
* Ledger row: lesson id, tutor, student initials, price, commission, payout, state badge, payout paid date, all amounts in mono tabular rand.

## 9.11 Component rules

* F.COMP.01 MUST: every component has a Storybook story per state, a test per state, and documented keyboard behaviour.
* F.COMP.02 MUST: components accept only token based props (variant, size, tone), never raw colours.
* F.COMP.03 MUST: components never hide required information inside a tooltip, hover or colour only cue.
* F.COMP.04 MUST: loading states appear only after 150 ms delay to avoid flicker, and once shown remain for at least 300 ms.
* F.COMP.05 MUST: destructive and money related buttons never share a row with the primary button without separation of at least 16 px.

# 10. Screens

Every screen below follows these global rules, which are not repeated in each entry:

* Light and dark themes both supported with the tokens in section 7. Dark specifics are noted only where something differs.
* Mobile first. "Mobile" below means under 768 px, "tablet" 768 to 1023, "desktop" 1024 and above.
* Loading uses skeletons that match the layout, empty states use the empty state component, errors use the error state component with a retry and a reference id, success uses a toast or an inline confirmation as stated.
* Each screen has one `h1`, a page title, focus moved to the `h1` on navigation, and an axe clean result.
* All dates show absolute value plus relative text, all times show `SAST` where a deadline matters, all money is rand.
* Every list or table screen supports URL state for filters and paging.
* Every screen that submits data shows pending, success and failure states, handles 401 (re authentication dialog), 403 (no access screen), 404 (not found screen), 429 (wait message) and a network failure (offline banner plus retry).
* Requirement IDs of the form F.S.NN reference the screen number so tests and tickets can cite them.

Screen index:

* Public and onboarding: S01 to S16
* Member core and Phase 1: S17 to S31
* Tutoring (Phase 2) member and tutor: S32 to S39
* Events: S40 to S42
* Career hub (Phase 3): S43 to S49
* Account, notifications, privacy: S50 to S56
* Admin console: S57 to S86
* System screens: S87 to S92

## 10.1 Public and onboarding screens

### S01 Landing page (`/`)

* Who: visitors. Purpose: explain the value in 10 seconds and drive sign up.
* Layout desktop: sticky public header. Hero section on canvas: eyebrow in brass ("Practical legal training for law students"), Display headline ("Practise the law before you are paid to."), a body large sentence, primary button "Join LM Legal", secondary "See how it works", and a quiet line of social proof (for example "Weekly tasks written for BCom Law, BA Law and LLB students" once true). Right side: a product preview card (a stylised task card and a feedback card, real UI components, not a screenshot) with a soft elevation.
* Sections in order: how it works in three steps (Join, Practise weekly, Get feedback and grow), the three phases as cards (Practical Experience, Tutorship, Career Readiness Hub) each with an icon, a two line description and a "Learn more" link, "Why it matters" short band on a sunken surface (the gap between theory and practice, in plain language), a weekly task preview (one sample task, clearly labelled sample), membership pricing summary (two plan cards), FAQ accordion (6 questions), a closing call to action band, footer.
* Footer: links (Programme, Pricing, Tutors, Events, Privacy, Terms, Contact, Accessibility), company line, a statement of POPIA compliance link, copyright, theme toggle.
* States: static. Pricing loads from the API with a skeleton and a safe fallback message if it fails ("Pricing is being updated. Please check back shortly.").
* Mobile: single column, hero headline 40, the preview card below the buttons, sticky bottom "Join" bar appears after the hero scrolls out, never covering the footer.
* Dark: hero gets the soft navy glow, the primary button is brass.
* Requirements: F.S01.1 Largest Contentful Paint element is the headline text, not an image. F.S01.2 Prerendered with meta tags and Open Graph image. F.S01.3 Primary call to action appears at least twice. F.S01.4 No claim of outcomes (such as guaranteed employment) appears anywhere.

### S02 Programme overview (`/programme`)

* Purpose: describe the phases in depth.
* Layout: page header, a sticky in page nav (Phase 1, Phase 2, Phase 3, Events), then a section per phase with a two column layout (text and a component preview). Phase 1 explains the weekly task, the interactive format, the model answer and the feedback. Phase 2 explains tutoring and becoming a tutor. Phase 3 explains consultations, insights, current affairs and the opportunities board.
* Includes a membership rules explainer: tasks for one year, everything else stays, renewal option, in a clear comparison list.
* States: static. Mobile: in page nav becomes a horizontally scrollable chip row with scroll snapping.
* Requirements: F.S02.1 Anchors are linkable. F.S02.2 Each phase has a call to action to register.

### S03 Pricing (`/pricing`)

* Layout: header, two plan cards side by side (12 month and 6 month) and a third lighter card "Weekly tasks renewal" that appears as an add on. Each card: plan name, price in Display size with "per 12 months", included list with check icons (Weekly practical tasks for one year, Tutorship access, Career hub, Events discounts if applicable CONFIRM), a primary button "Choose this plan". Below: a payment explainer (how EFT works, the reference, proof of payment, 24 hour activation), a refund and cancellation summary linking to the terms (CONFIRM), tutoring price note (a session costs R500, shown from settings), FAQ.
* Prices come from the API. A "Best value" tag appears on the plan with the lower monthly cost, calculated, never hardcoded.
* States: loading skeleton cards, error with retry. If VAT is not final, show "Prices shown include VAT" or "Prices exclude VAT" from settings only when set.
* Requirements: F.S03.1 Per month equivalent shown as small text. F.S03.2 Choosing a plan routes to registration with the plan preselected, or straight to the order for logged in users.

### S04 Registration (`/register`)

* Layout desktop: two columns. Left (40 percent): brand panel on `lm_primary` navy in light (ivory text), with the logo, a short value statement, three bullets, and the selected plan summary. In dark, the panel uses the overlay surface with a brass hairline. Right (60 percent): form on canvas in a 480 wide column.
* Form fields in order: first name, last name, email, degree (select: BCom Law, BA Law, LLB, Other), year of study (select 1 to 8, Postgraduate), school or university (searchable select with Other), password (with show toggle and strength hint), confirm that you are 18 or older (checkbox), accept Terms and Privacy Notice (checkbox with links opening in a new tab, versions noted), optional marketing opt in (unchecked), the bot check, submit "Create account".
* Plan chip above the form shows the plan with a Change link.
* States: field errors inline, error summary on submit failure, server error for duplicate email is neutral ("Check your inbox. If this email can be used, we have sent a link."), rate limit message, success moves to S05.
* Mobile: single column, brand panel collapses to a compact top bar with the logo, keyboard types set per field, sticky submit not needed.
* Requirements: F.S04.1 No account enumeration in any message. F.S04.2 Autocomplete attributes set. F.S04.3 Password never shown in the summary or the URL. F.S04.4 Focus moves to the first error. F.S04.5 The form tolerates password managers.

### S05 Check your email (`/register/sent`)

* Centered card (480): mail icon (48), H1 "Check your email", text with the address masked partly ("to musa@…"), a Resend button with a 60 second countdown, "Use a different email" link, support link. Resend states: idle, counting, sending, sent, rate limited.
* Requirements: F.S05.1 Polite live region announces resend result.

### S06 Verify email (`/verify/:token`)

* Auto processes on load. States: verifying (spinner, "Verifying your email"), success (check, "Your email is verified", primary button "Continue to payment"), expired or used token (error state with "Send a new link" action), network failure with retry.
* Requirements: F.S06.1 Token removed from the address bar after reading (replace state). F.S06.2 No automatic login from the link alone, the user signs in unless already signed in.

### S07 Log in (`/login`)

* Layout: same split as S04 (brand panel and form). Form: email, password with show toggle, "Forgot password" link, primary "Log in", a secondary link "Create an account". Staff accounts see the second step S08 after the password.
* States: invalid credentials message is generic ("Email or password is incorrect"), locked ("Too many attempts. Try again in 12 minutes"), unverified email ("Please verify your email first" with resend), session expired notice via query param ("Your session ended. Log in to continue").
* Requirements: F.S07.1 Redirects to the intended page after login using a validated relative path only (open redirect prevention). F.S07.2 No hint about which part was wrong. F.S07.3 Focus on the first field on load.

### S08 Two step verification (`/login/mfa`)

* Staff only. Card: shield icon, H1 "Enter your code", six digit segmented input with `autocomplete="one-time-code"` and numeric keyboard, auto submit on the sixth digit, "Use a recovery code" toggle, error message ("That code did not work"), a lockout notice after repeated failures.
* First time enrolment (S09) when no factor exists.

### S09 Set up two step verification (`/login/mfa/setup`)

* Steps (3): Install an authenticator app (instructions), Scan the QR code or enter the key (QR plus a copyable key in mono, with the explanation that the key is a secret), Enter the first code to confirm. Then show 10 recovery codes in a grid with Copy and Download actions and a required checkbox "I have saved these codes" before Continue.
* Requirements: F.S09.1 Codes shown once only, cleared from memory after leaving. F.S09.2 Printing styles for codes.

### S10 Forgot password (`/forgot`)

* Single field, neutral success message regardless of whether the email exists. Rate limit messaging.

### S11 Reset password (`/reset/:token`)

* New password with strength hint and breach warning from the server, confirm field, submit. States: expired token, success (message and redirect to login with a notice that other sessions were signed out).

### S12 Payment and proof of payment (`/app/payment/:orderId`)

The most important onboarding screen. It appears right after verification and whenever an order is unpaid.

* Layout desktop: two columns inside the member shell (or a minimal shell before access). Left (60 percent): Step indicator (Step 1 Pay, Step 2 Send proof). The payment instruction card (S12a): amount, reference with copy, bank details with copy buttons, notice about using the reference. Right (40 percent): order summary card (plan, price, dates it will cover, what is included) and a help card with the contact route.
* Step 2, "Send your proof of payment": two selectable option cards (radio group semantics):
  1. "Upload now for immediate access" with the explanation "You get access straight away while we verify your payment. We may withdraw access if the payment is not received or the document is not valid." and the dropzone (PDF, PNG, JPG, up to 5 MB).
  2. "I will email it" with the explanation "We will activate your account within 24 hours of receiving your proof." and the destination email address with a copy button and the reminder to include the reference.
* After choosing and completing: Upload path shows progress, then the Receipt state (see S13). Email path shows the Pending notice (S14) and queues the automated email.
* States: no proof yet, uploading, scanning ("Checking your file"), upload failed (specific reason and retry), file rejected by scan (replace file), proof received, verified, rejected (reason and a way to resubmit).
* Mobile: single column, the instruction card first, copy buttons are full width, upload uses the system file picker and camera option for photos of a payment confirmation.
* Requirements: F.S12.1 Copy buttons announce "Copied". F.S12.2 The reference is large mono with a clear 4 character grouping and never truncated. F.S12.3 The notice about provisional access is shown before the user uploads, not after. F.S12.4 A user can leave and return, state is from the server. F.S12.5 The order amount is never editable by the client. F.S12.6 Banking details come from settings via the API. F.S12.7 No automatic access is shown until the API reports an entitlement.

### S13 Proof received, provisional access (`/app/payment/:orderId/done`)

* Success moment: check animation, H1 "Thank you. You have access now.", text "We are verifying your payment. Your access is provisional until then.", a summary list (reference, amount, uploaded at), a primary button "Go to my dashboard", and a secondary "View my order". A banner on subsequent screens (S17) keeps the provisional state visible until verified.

### S14 Waiting for activation (`/app/payment/:orderId/pending`)

* For the email path. Info banner style card with a clock icon, H1 "We will activate your account within 24 hours", text explaining what happens, what to send and where, a copy of the automated email sent, a timeline (Account created, Payment instructions seen, Waiting for your proof by email, Verification, Active), and a link back to public areas (programme, tutors, events). The member shell is limited to the public pages and this screen until activated.
* Also shown as a dismissible pop up once after choosing this path (the plan asks for a popup or email). The pop up is a modal dialog with the same promise, focus trapped, with "Got it".

### S15 Payment rejected or needs attention (`/app/payment/:orderId/issue`)

* Error styled banner (not alarming red wash): H1 "We could not verify your payment", the reason from the admin in plain text, what to do next (upload a clearer proof, check the reference, contact support), buttons "Upload new proof" and "Contact support", the order timeline, and the state of access ("Your access has been paused").

### S16 Legal and static pages (`/privacy`, `/terms`, `/contact`, `/accessibility`, `/cookies` if needed)

* Reading layout (680 column) with a table of contents on desktop (sticky on the right), version and effective date, print stylesheet, a "Download as PDF" link. Contact page has a form (name, email, topic, message, bot check) posting to a rate limited endpoint with a confirmation and the Information Officer's details on the privacy page.

## 10.2 Member core and Phase 1 screens

### S17 Member home (`/app`)

* Purpose: orient the member and lead with this week's task.
* Layout desktop (inside the member shell): page header "Good morning, Musa" (time aware greeting, first name only), below a 12 column grid.
  * Row 1 (8 columns): Task of the week card (large): eyebrow "Week 12 · Due Fri 28 Nov 2026, 23:59 SAST", title, summary, meta, status badge, primary button (Start, Continue or View feedback), a progress line for draft state ("Draft saved 14:32").
  * Row 1 (4 columns): Access card: access state banner content (state, dates, days left), with a Renew or Pay action when relevant.
  * Row 2 (4 columns each): Latest feedback card (most recent released feedback with score and a link), Upcoming event card, Current affairs headline card.
  * Row 3 (8 columns): "My recent submissions" compact list (task, date, status). (4 columns): Tutorship shortcut card (Find a tutor, or Become a tutor).
* Layout mobile: a single column in this order: access banner (only if not active), task of the week, latest feedback, upcoming event, current affairs, recent submissions, tutorship shortcut.
* States: provisional (warning banner at top, persistent), expired practical tasks (info banner, the task card replaced by a "Weekly tasks ended" card that links to the archive of past tasks and the renewal), no task released yet (empty state "Your first task is released on Mon 24 Nov at 08:00"), loading skeletons, error per widget (widgets fail independently).
* Dark: stat numbers in brass, cards on raised, a soft glow behind the task card.
* Requirements: F.S17.1 The task of the week card is the first focusable content after navigation. F.S17.2 Greeting uses first name only. F.S17.3 Access card state text comes from the entitlements response, never computed from dates on the client alone. F.S17.4 Widgets are independent queries with their own boundaries.

### S18 This week's task (`/app/practical`)

* Layout: reading column (680) with a sticky right rail on desktop (320): task meta (due, estimated time, format, assessment method), a checklist of deliverables with completion state, the submission status, a countdown ("Due in 2 days 4 hours") with the absolute date, and the primary action.
* Left column: eyebrow, H1 title, learning objectives (list with check circles), scenario (scenario block styled as a framed sunken panel), instructions (rich text), required deliverables list, reference documents (document blocks, opening in the viewer dialog), and "Begin the task" button that goes to the workspace S19.
* States: not started, draft in progress, submitted, late window (warning banner "This task is overdue. You can still submit and it will be marked as late"), closed (cannot submit), locked (no entitlement, see S31).
* Mobile: right rail collapses into a sticky bottom summary bar (due and action).

### S19 Task workspace (`/app/practical/tasks/:taskId/work`)

* Purpose: answer interactive tasks.
* Layout desktop: three zones. Left (280): outline navigator listing blocks with questions (progress dots: unanswered, answered), collapsible. Center (reading column 680 to 760): blocks rendered in order; question blocks have the answer inputs (editor, choices, numeric, table, file slot). Right (320, optional collapsible): "Reference" pane for documents and statutes that can be pinned side by side while writing.
* Top bar within the page: task title (truncated), autosave status chip ("Saved 14:32", "Saving", "Offline, saved on this device"), word counts where limits exist, Preview before submit button (secondary), Submit (primary, disabled with explanation until required parts are complete, the explanation appears in a tooltip and under the button as text).
* Behaviours: autosave every 5 seconds after change, the draft is mirrored locally, leaving with unsaved changes prompts, keyboard shortcuts documented in a help popover (Ctrl or Cmd plus S saves now, Ctrl or Cmd plus Enter opens the submit review, Alt plus arrows move between questions).
* Submit review dialog: summary of all questions with completion, warnings for unanswered optional parts, a final confirmation checkbox "I confirm this is my own work" (CONFIRM with the business whether to include an academic honesty statement), then Submit now. After submission cannot edit (unless resubmission allowed).
* States: loading, locked after submit (read only), closed task, conflict (draft changed on another device with a "Keep this version or load the other" dialog), upload in progress per file slot, scan states.
* Mobile: single column, outline becomes a bottom sheet opened from a "Questions 3 of 8" button, reference pane opens as a full height sheet, submit bar sticky at the bottom with safe area padding.
* Requirements: F.S19.1 Zero data loss on session expiry, network drop or tab close (server draft plus local mirror). F.S19.2 Word counters match server counts. F.S19.3 Editor content is stored as JSON and never rendered as raw HTML. F.S19.4 A11y: the editor and every question have labels, the status chip is a polite live region. F.S19.5 Large answers (up to 20,000 words) remain responsive (editor virtualisation not required, test at the cap).

### S20 Submission receipt (`/app/practical/submissions/:id/receipt`)

* Shown right after submit. Success animation, H1 "Submission received", receipt card (receipt id in mono, task, submitted at with SAST, on time or late badge with exact lateness), the "What happens next" list (Review by a marker, Feedback by email and in the app, Model answer available now), buttons "View model answer" (primary when unlocked), "Back to dashboard", "Download receipt (PDF)".
* States: late submission shows a warning badge and calm text. Model answer locked state explains when it unlocks.

### S21 Model answer (`/app/practical/tasks/:taskId/model_answer`)

* Reading layout with a banner "Compare this with your own answer. This is one strong approach, not the only one." Split view on desktop (your answer left, model answer right, synchronised scroll optional), tabbed on mobile. Print friendly. Marker commentary on the model if provided. Locked state when not yet unlocked (explains the rule, "Submit your answer to unlock").

### S22 All tasks archive (`/app/practical/tasks`)

* Header with a search field and filters (Status: All, Submitted, Not submitted, Feedback ready; Area of law; Month). List of task rows (card list on mobile, table on desktop): week label, title, release date, due date, my status badge, score if released. Sorting by date. Pagination. Locked rows for tasks released after the member's practical entitlement ended (with a lock icon and a Renew prompt), and old tasks remain open if released within the entitlement.
* Empty state: "Your tasks will appear here after the first release."

### S23 My submissions (`/app/practical/submissions`)

* Table or list: task, submitted at, version, state badge (Submitted, In review, Feedback ready, Not reviewed), late badge, score. Filter by state. Row opens S24. Empty state with a link to this week's task.

### S24 Submission detail (`/app/practical/submissions/:id`)

* Layout: header (task title, state badge, submitted at, receipt id), tabs: Your answer (read only render), Feedback (S25), Model answer (when unlocked), History (versions and timeline). Right rail on desktop: status timeline (Submitted, Claimed by a marker, Feedback released), with times, and the late information.
* States: in review (neutral info "A marker is reviewing your work"), feedback ready (brass badge and a highlight on the Feedback tab), not reviewed (explains that this task has no marker review but the model answer is available).

### S25 Feedback view (`/app/practical/submissions/:id/feedback`)

* Overall score (if used) as a large number with a descriptor ("Meets expectations"), rubric list (criterion, level, comment), marker's written feedback in reading layout, comments anchored to answer blocks with jump links, a "Compare with model answer" button, and a feedback acknowledgement ("Mark as read") that also feeds the notification state. A "Ask a question about this feedback" link opens a prefilled contact message (CONFIRM whether to support member replies in Release 1).

### S26 Practical expired state (`/app/practical/expired`)

* Shown in place of the weekly task when the Practical entitlement has ended. Card: lock icon, H2 "Your weekly tasks ended on 21 Nov 2026", text "You still have full access to everything else in your membership", what is kept (past tasks, submissions, feedback, tutorship, career hub, events), what is paused (new weekly tasks), a primary button "Renew weekly tasks" with the price from settings, secondary "View my past tasks".

### S27 Renew practical tasks (`/app/membership/renew`)

* Order creation screen: plan summary, price, start date (the later of today and the previous end), what is included, a primary "Continue to payment" which creates the order and goes to S12. Shows the terms link.

### S28 Membership and billing (`/app/membership`)

* Shows the current membership: plan, state badge, start and end dates, entitlements list (Platform access: active until ..., Practical tasks: active until ... or ended), order history table (reference, product, amount in rand, state badge, date, view), proof status per order, download receipts (PDFs generated server side), renew actions, help.

### S29 Order detail (`/app/membership/orders/:id`)

* Definition list (reference, product, amount, created, state), the timeline, proof file chip (name, size, state, no preview, a Download action that is audited), actions according to state (Upload proof, Email proof instructions, Cancel order when allowed).

### S30 Practical onboarding tour (first visit only)

* A short three step coachmark sequence after the first login with access: this week's task, where feedback appears, the career hub. Skippable, never repeated, announced to screen readers, dismissed with Escape, and re openable from Help.

### S31 No access to practical (`/app/practical` for members without entitlement)

* Two cases. Not yet verified and not provisional: a card "Your account is waiting for payment verification" with a link to S12 or S14. Expired: S26.

## 10.3 Tutorship screens (Phase 2, member and visitor)

### S32 Tutor directory (`/tutors` public, `/app/tutoring` member)

* Header with an explanation and the two actions: "Request a tutor" (primary) and "Become a tutor" (secondary, members only, visitors are prompted to join).
* Filters bar: module or subject (searchable), delivery method (Online, In person, Hybrid), availability window, language (if used), sort (Best match, Newest). Search field.
* Results grid of tutor cards (3 columns desktop, 2 tablet, 1 mobile), cursor paging.
* Member version additionally shows a "Members only notes" indicator on cards that have notes, plus a "Recommended for you" row when the member's modules are known.
* States: loading skeleton cards, empty ("No tutors match these filters yet" with a clear filters action and a Request a tutor action, since admin can still recommend one), error.

### S33 Tutor profile (`/tutors/:slug`)

* Layout desktop: left (8 columns): header with photo or initials, name, headline, modules chips, delivery methods, bio (rich text, plain), what to expect, ratings and short feedback quotes (only approved ones). Right (4 columns) sticky card: price per session (from settings, "R500 per session"), delivery methods, a primary button "Request this tutor" and a note that LM Legal coordinates times and payment.
* Member only section "Notes and outlines" (list of files: title, module, type, size, Download), hidden from visitors with a gentle prompt to join.
* States: tutor suspended or unpublished returns the not found screen. Mobile: sticky bottom bar with the request button and price.

### S34 Request a tutor (`/tutoring/request`, public)

* Multi step form (4 steps, with a progress indicator "Step 2 of 4", state kept if the user goes back): 1 About you (name, email, phone optional, institution, qualification, year of study), 2 What you need (modules multi select, learning needs textarea with a counter and examples, exam or assignment date optional), 3 Choose a tutor or let us recommend (a compact picker of tutors by module, or "Recommend a tutor for me", plus delivery method choice: Online, In person, Hybrid with the explanation of each), 4 Review and send (summary list with edit links, a consent line with a link to the privacy notice, the bot check, "Send request").
* After sending: confirmation screen "Request received", a plain explanation of the next steps ("We will email you the price, available times and payment details, usually within 1 working day" CONFIRM), the reference of the request, a link to create an account if the visitor has none.
* Requirements: F.S34.1 Drafts of the form are kept locally without personal data beyond what the user typed, cleared after send. F.S34.2 The learning needs field has a maximum length with visible counter. F.S34.3 The step content is reachable by keyboard and each step has a heading that receives focus.

### S35 My tutoring requests (`/app/tutoring/requests`)

* List of the member's requests with state badges mapped to friendly labels: Received, Being coordinated, Offer sent, Awaiting your payment, Paid, Lesson scheduled, Completed, Cancelled. Row opens S36. Empty state with a Request a tutor action.

### S36 Tutoring request detail (`/app/tutoring/requests/:id`)

* Timeline of states, the offer card when sent (tutor first name and photo, price in rand, proposed slots as selectable cards, delivery method, banking details and reference as in S12), a "Confirm a slot" action, payment status, lesson details when scheduled (date, time, delivery, join instructions after payment is verified), after the lesson: feedback form (rating 1 to 5 as radio group with labels, written comment, a question "Would you like another lesson with this tutor?" and "Request another lesson" button).
* States for each lifecycle state, with clear next step copy.

### S37 Become a tutor (`/app/tutoring/apply`)

* Step form: 1 About you (prefilled), 2 Teaching (modules to teach with proficiency note, bio with counter, experience), 3 Documents (CV, academic transcript uploads with the file component, privacy note that documents are visible only to LM Legal administrators), 4 Review and submit. After submit: state card with the status timeline (Submitted, In review, Interview or more information, Decision). Resubmission when more information is requested, with the admin's request shown.
* States: draft saved, submitted, more info requested (warning banner with the message and an Update button), interview invited (info card with instructions), approved (celebratory but restrained, a link to the tutor workspace), rejected (respectful message and the reason when provided, when they may reapply).

### S38 Tutor workspace home (`/tutor`)

* For approved tutors. Cards: profile status (live, pending changes), new offers (requests awaiting your availability), upcoming lessons, payouts summary (due and paid in rand), feedback summary. Quick actions: Edit profile, Upload notes.

### S39 Tutor offers and lessons (`/tutor/offers`, `/tutor/lessons`)

* Offers: list of requests offered to the tutor with limited details (first name, modules, learning needs, delivery method, proposed price from LM Legal). Detail view with a slot picker (add up to 6 slots within the next 2 weeks, date and time pickers with time zone shown, duration), Accept with slots, Decline with a reason. Lessons: table (date, student first name, module, delivery, state, payout amount in rand, payout state). Lesson detail: join instructions or location, a "Mark lesson as completed" action (after the lesson time), a note on continuing ("I am willing to continue with this student" toggle). Profile editor (`/tutor/profile`): fields for the public profile with a live preview card, a notice that edits go to review, state badge. Notes manager (`/tutor/notes`): upload, title, module, visibility member only, delete.
* Requirements: F.S39.1 Tutors never see student email or phone anywhere in the UI. F.S39.2 Payout amounts display as the system recorded, with an explanation line "Price R500, LM Legal commission R100, your payout R400" using values from the lesson, never recomputed.

## 10.4 Events screens

### S40 Events calendar (`/events`, `/app/events`)

* Header with a view switch (Calendar, List) and filters (topic, free or paid). Calendar view on desktop: month grid with event pills, previous and next month controls, today button, month and year heading, keyboard navigation. Mobile: week strip at the top, agenda list below. List view: event cards in date order grouped by month.
* Empty state for a month with no events ("No events this month. See upcoming events" action).

### S41 Event detail (`/events/:id`)

* Hero band: date block, title, topic tag, presenter with photo, time range `SAST` and duration, delivery (online platform name when confirmed), price, places left. Body: description (rich text), what you will learn list, presenter bio, schedule, cancellation and refund policy summary (from the event), recording access note (CONFIRM). Sticky right card: price, places, Book now (primary), add to calendar after booking, share.
* States: published, sold out (button disabled with "Join the waiting list" if supported, else notify), cancelled (banner), completed (recording link for booked members if available), already booked (state card with joining details when verified).

### S42 Book an event (`/app/events/:id/book`)

* Steps: Confirm details (event, price), Pay (the same payment instruction card and proof options as S12 for paid events, immediate confirmation for free events), Confirmation (booking reference, calendar buttons (ICS), joining instructions shown after payment verification, otherwise a pending note). Visitors without accounts are prompted to log in or register first (CONFIRM whether guests can book).

## 10.5 Career readiness hub screens (Phase 3)

### S43 Career hub home (`/app/career`)

* Hero strip with the purpose line. Four entry cards (Insights library, Current affairs, Opportunities, Consultations) each with a count or highlight ("3 opportunities close this week"). Below: "Featured insight" large card, "Latest current affairs" list of 3, "Closing soon" opportunities row, "Book a consultation" banner. Personalised ordering is not used in Release 3 (no profiling).

### S44 Insights library (`/app/career/library`)

* Search field and filters (type: Article, Video, Link; topic tags). Grid of resource cards (type icon, title, summary, reading time or duration, tags). Sorting by newest. Empty and no results states.

### S45 Resource reader (`/app/career/library/:id`)

* Article: reading layout, title, byline, date, reading time, table of contents for long pieces, body from the rich text renderer, related resources, "Was this helpful" simple control (optional, no free text). Video: poster with a click to load the player (consent before third party requests), transcript below if provided. Link: summary page with a clear external link button and a note that it leaves LM Legal ("This opens an external website") and shows the host name.
* Requirements: F.S45.1 Video embeds only from the allow list, sandboxed. F.S45.2 External link buttons show the destination host in text.

### S46 Current affairs (`/app/career/affairs`)

* A dated feed. Filter chips by category (Judgments and legislation, M and A, Transactions and infrastructure, Competition law, Business rescue and governance, Africa and international). Each item: date, category tag, title, 2 line summary, "Read more". Detail page: body, sources list with links, and "Why this matters for your career" callout where provided. Sticky month index on desktop.

### S47 Opportunities board (`/app/career/opportunities`)

* Filters bar: type (Vacation work, Candidate attorney, Internship, Moot, Competition, Conference, Scholarship, Short course), location, closing date range, search, toggle "Open now". Results as opportunity cards with closing date text and urgency badge. Sorting by closing soonest or newest. Saved items view if bookmarks are built. Detail drawer (side sheet) or page: full description, dates, eligibility, how to apply, Apply button (external, new tab). Archived items appear only with the filter "Show closed".
* States: empty, no results, error. Mobile: filters in a bottom sheet with a count badge on the filter button.

### S48 Consultations (`/app/career/consultations`)

* Advisor cards (photo, name, title, focus areas as tags, next available slot). Booking flow: choose a topic type (CV and LinkedIn review, Career path guidance, Vacation work and candidate attorney application preparation, Interview preparation, Personal career development plan), choose an advisor, choose a slot (calendar with available times in `SAST`), add notes and attach a CV (optional, scanned), pay if priced (payment card component), confirm. Confirmation with details and calendar file. My consultations list with Cancel and Reschedule within the policy window.

### S49 My bookings (`/app/bookings`)

* Combined list of events and consultations booked, with state, date, join details when released, and actions.

## 10.6 Account, notifications and privacy screens

### S50 Profile (`/app/profile`)

* Sections as cards on a settings layout (left section nav on desktop, single scroll on mobile): Personal details (first name, last name, degree, year of study, school, phone), Email (with change flow and verification), Password (change), Appearance (theme: System, Light, Dark), Notifications (email preferences per category, marketing opt in toggle with a clear label), Security (active sessions list with Revoke, two step verification for staff). A Save button per section with success toast and unsaved changes guard.

### S51 Sessions and devices (`/app/profile/security`)

* List of active sessions (device summary, approximate last active, current badge), Revoke and Revoke all others with confirmation.

### S52 Notifications (`/app/notifications`)

* Full list grouped by day, unread highlighted by a left brass bar and a "New" text label (not colour only), actions: mark read, mark all read, filter by type. Bell dropdown shows the latest 5 with a View all link.

### S53 Privacy and data (`/app/privacy`)

* Explains rights in plain language. Actions: Download my data (starts a request, shows status and a link when ready), Correct my details (links to profile), Delete my account (a deliberate flow: explanation of what is deleted and what is kept for legal reasons, a type to confirm field, a cooling off note, a final confirm dialog), Object to marketing. List of past requests with state and due date. Information Officer contact details.

### S54 Help and support (`/app/help`)

* FAQ accordion by topic (Payments, Practical tasks, Tutoring, Events, Account), search, a contact form (topic, message, optional file) and the response time promise (CONFIRM).

### S55 Terms and privacy re acceptance (modal gate)

* Full screen dialog shown after login if a newer version of terms or privacy notice exists: summary of changes, links, an accept checkbox and Continue. Cannot be dismissed without accepting or logging out.

### S56 Session expired dialog

* In place dialog "Your session has ended" with the password field and TOTP for staff, so the user continues without losing the page state or drafts. Also an idle warning dialog with a countdown for staff.

## 10.7 Admin console screens

Admin shell: sidebar grouped, topbar with a global search (command palette), the "Admin" label, MFA status chip, session timer for staff, notifications. Desktop first, usable on tablet, essential read and approve actions usable on mobile. Tables are the main pattern. A recent activity rail is optional. Every admin action that changes data shows a confirm step when destructive or financial and always records a reason field when required by the backend.

### S57 Admin overview (`/admin`)

* Stat cards (6): Orders awaiting verification (with oldest age and a warning when over 20 hours), Active members, Provisional members, Submissions awaiting review, Average marking turnaround, Tutoring requests open (when released). Below: "Needs attention" list (oldest unverified payments, overdue marking, tutor applications waiting, failed emails), a "This week's task" status card (released at, submissions so far, late count), a small chart of submissions per day, and a quick actions row (Verify payments, Create task, Marking queue).

### S58 Payment verification queue (`/admin/payments`)

* Table: reference, member name, product, amount, channel (Upload or Email), received at, age (with a warning badge over 20 hours), state, possible reuse flag (warning). Filters: state, channel, age, search by reference or name. Default sort oldest first. Row click opens the review sheet or page S59. Bulk actions not offered for verification (each must be reviewed). Keyboard shortcuts (J and K to move, Enter to open) documented.

### S59 Payment review (`/admin/payments/:orderId`)

* Split layout: left a document viewer (PDF or image, zoom, rotate, opened through an authorised short lived URL, with a "Download" action audited), right a decision panel with the order summary (member, product, price version, expected amount, reference), bank statement matching helper (a text field to paste the bank line, checks the reference), checklist ("Reference matches", "Amount matches", "Account name matches", "Document looks genuine" with a duplicate warning from the hash check), history timeline, actions: Verify payment (primary, confirms and asks to confirm the entitlement dates it will create), Reject (requires a reason selected from a list plus a note that is emailed), Request clearer proof, Attach proof received by email (upload on behalf), Mark seen on statement without a file.
* States: already decided (read only with the decision and actor), member has other open orders, the proof is pending scan (actions disabled with an explanation).
* Requirements: F.S59.1 Only ADMIN and OWNER see the actions. F.S59.2 Viewing the document is audit logged by the API. F.S59.3 Verify and Reject require recent two step verification (the dialog asks for a code when stale).

### S60 Members list (`/admin/members`)

* Table: name, email, degree, year, school, state badge (Active, Provisional, Awaiting payment, Expired, Disabled), practical access end date, joined date. Filters and search (name, email), export (OWNER only, audited). Row opens S61.

### S61 Member detail (`/admin/members/:id`)

* Header: name, state badges, actions menu (Disable, Revoke sessions, Resend verification, Grant or extend entitlement). Tabs: Overview (details, consent versions), Entitlements (table, add or extend with a required reason), Orders, Submissions (list with states, opens marking view read only), Tutoring, Activity (audit entries for this member), Notes (internal admin notes). All edits through limited forms, with before and after shown in the confirm dialog.

### S62 Entitlement grant or adjust (dialog)

* Kind, start, end, state, reason (required, minimum 10 characters), confirmation. Shows the effect in plain words ("Member will have weekly tasks until 21 Nov 2027").

### S63 Task list (`/admin/tasks`)

* Table with status badges (Draft, Scheduled, Released, Closed, Archived), week label, title, release at, due at, submissions count, late count, marked count. Filters, a calendar view toggle showing the release schedule by week (so the cohort cadence is visible), a New task button.

### S64 Task builder (`/admin/tasks/new`, `/admin/tasks/:id`)

* The most complex admin screen. Layout desktop: three panes. Left (260): block palette (Heading, Rich text, Scenario, Document, Statute extract, Question types, Checklist, File slot, Reflection, Callout) with drag handles and "Add" buttons, and the outline of existing blocks (reorder by drag or by Move up and Move down buttons). Center: the live editing canvas rendering blocks as members will see them, each block selectable with a toolbar (duplicate, delete, move). Right (320): inspector for the selected block (fields, answer type options, word limit, marks, model answer key per question, hints) and a Task settings tab.
* Task settings fields: title, slug, learning objectives (repeatable), scenario summary, area of law tags, theme tag, release date and time, due date and time (with `SAST` and a check that due is after release), submission format, assessment method (Marked by a marker, Self assessed with model answer, Auto scored), allow late, allow resubmission, requires marking, model answer unlock rule (On submit, After due, On feedback), rubric builder (criteria, levels, descriptors, points).
* Top bar: status badge, autosave state, Preview as member (opens S65), Validate (lists problems with links to blocks), Schedule (primary) or Save draft.
* Model answer editor (separate tab): same block canvas, never shown to members until unlocked.
* States: unsaved, saving, validation errors (block level inline and a summary), published tasks are read only except the audited Amend action (typos), conflict (another admin edited, with a merge dialog), preview mode.
* Mobile: read only preview and basic metadata edits only, with a notice that the builder needs a larger screen.
* Requirements: F.S64.1 Keyboard alternative for all drag actions. F.S64.2 Answer keys are visually distinct (a brass tinted panel labelled "Answer key, hidden from members"). F.S64.3 Maximum sizes surfaced live. F.S64.4 Autosave to the server draft, never to local storage alone.

### S65 Task preview (`/admin/tasks/:id/preview`)

* Renders S18 and S19 exactly as members see them, with a banner "Preview, nothing here is saved", a device width switch (Desktop, Tablet, Mobile), and a theme switch.

### S66 Marking queue (`/admin/marking`)

* Table: member (anonymised if the mode is on, shown as "Candidate 0421"), task, submitted at, age, late flag, claimed by, state. Filters: task, state (Unclaimed, Mine, In review, Done), late only. Primary action Claim next (takes the oldest unclaimed and opens S67). Workload counters at the top (unclaimed, mine, done today).

### S67 Marking workspace (`/admin/marking/:submissionId`)

* Layout desktop: split screen. Left (55 percent): the student's submission rendered read only, block by block with anchors, the submission metadata strip (submitted at, late by, version), and the task instructions in a collapsible top section. Right (45 percent): the marking panel with tabs: Rubric (criteria rows with level radio group, points, comment), Comments (inline comments linked to blocks, add by selecting text or clicking a block), Summary (overall comment editor with templates menu for common feedback, score preview), Model answer reference (read only). A sticky footer: Save draft (auto saves too), Release feedback (primary, requires a confirm dialog "Release feedback to Musa N.? They will be notified."), Release claim (give it back), Mark as not reviewed (when allowed).
* States: claimed by someone else (read only with a notice), draft restored, release in progress, conflict on claim (409 message), submission has files (list with downloads through authorised links, scanned state).
* Requirements: F.S67.1 Viewing is audited by the API. F.S67.2 Keyboard shortcuts: Ctrl or Cmd plus S to save, J and K to move between criteria, Ctrl or Cmd plus Enter opens the release dialog. F.S67.3 No student email or payment data appears here. F.S67.4 Unsaved comment guard. F.S67.5 Time spent on marking is not tracked in Release 1 (privacy and trust).

### S68 Cohort and marking reports (`/admin/reports`)

* Tabs: Cohort (submissions per task, on time versus late, completion rate), Marking (load per marker, turnaround distribution), Payments ageing (orders by state and age). Each has a chart and a data table beneath it (an accessible alternative), date range filters, CSV export (OWNER only). Charts follow the data visualisation palette rules.

### S69 Tutor applications (`/admin/tutoring/applications`)

* Table: applicant, modules, submitted at, state. Detail page: applicant profile, documents viewer (CV and transcript through authorised URLs), bio, modules, academic performance notes field, communication assessment checklist, internal notes, decision actions: Request more information (message template with preview that sends an email), Invite to interview (message template with date options), Approve (creates the tutor profile draft and the TUTOR role after confirm), Reject (reason and message). Timeline of the application.

### S70 Tutor profile review (`/admin/tutoring/profiles`)

* Queue of pending profile changes with a side by side comparison (current live versus proposed), Approve changes and Reject with a note. Also a directory of tutors with Suspend and Reinstate actions.

### S71 Tutoring requests board (`/admin/tutoring/requests`)

* Kanban style board by state with columns: Submitted, Under review, Tutor contacted, Slots received, Offer sent, Awaiting payment, Paid, Scheduled, Completed (collapsed), plus a table view toggle (for accessibility and dense use). Cards show student first name and initial, modules, preferred tutor or recommended, delivery method, age in state. Cards open S72. Drag to change state is offered with a button based alternative inside the detail view, and moves that are not allowed by the state machine are blocked with an explanation.

### S72 Tutoring request coordination (`/admin/tutoring/requests/:id`)

* Layout: left column the request details (full contact details visible to admins only, qualification, year, modules, needs, delivery), the recommendation panel (suggested tutors with the match reasons, Select tutor), the price panel (price default from settings, editable with a reason, commission and payout shown and validated, the three amounts and the rule payout equals price minus commission). Right column: the coordination workflow as a vertical stepper with the next action highlighted: 1 Contact tutor (email preview from a template with the student's details limited to what the tutor may see, the price, the request for slots within 2 weeks, Send), 2 Record tutor slots (slot entry or paste), 3 Send offer to the student (email preview with price, slots, banking details and the reference, Send), 4 Confirm student payment (links to a payment verification, the Mark paid action only available after a verified payment), 5 Schedule lesson (choose the slot, delivery details, join link stored encrypted), 6 Mark completed (after the lesson time), 7 Request feedback (sends emails), 8 Payout (goes to S73). A timeline and an email history list sit below (every sent email with status).
* Requirements: F.S72.1 Every email shows a preview and requires an explicit Send. F.S72.2 Price changes after the offer is sent require a confirm and create a new offer record. F.S72.3 Commission and payout never accept negative values and display validation instantly.

### S73 Tutoring ledger and payouts (`/admin/tutoring/ledger`)

* Table of lessons: date, tutor, request reference, price, commission, payout, state, payout due date, payout paid date and reference. Totals row (sum of price, commission, payouts due, paid). Filters (month, tutor, state). Actions: Record payout (dialog with date, bank reference, confirm), Export batch CSV (OWNER, audited) of payouts due. All amounts in mono tabular rand.

### S74 Events management (`/admin/events`)

* List with status badges, date, bookings versus capacity, revenue in rand. Editor page: details (title, topic, presenter, description rich text, start and end with time zone, price, capacity, platform and join details (encrypted, labelled "Only shown to confirmed bookers"), cancellation policy, recording URL), publish controls (Draft, Published, Cancel event with a reason and an automatic notification preview). Bookings tab: attendee table (name, status, payment state), export (audited), resend joining details.

### S75 Library manager (`/admin/career/library`)

* Table of resources with kind, title, tags, published state and date. Editor: for articles, the rich text editor (Tiptap) with headings, lists, quotes, links (https only) and images (uploaded and scanned), summary, tags, publish date or Save draft, preview. For videos: upload or embed URL (validated against the allow list), poster, transcript. For links: URL (validated), summary, source name.

### S76 Current affairs manager (`/admin/career/affairs`)

* Same pattern as the library with category, summary, body, sources repeater (title, URL), publish scheduling.

### S77 Opportunities manager (`/admin/career/opportunities`)

* Table with kind, title, organisation, closes at, published, featured. Editor form with the fields from the data model, validation that closing is after opening, apply URL validation, a preview card, publish and feature toggles, duplicate action, bulk close for past items.

### S78 Advisors and consultation slots (`/admin/career/advisors`)

* Advisors table and editor (name, title, bio, photo, focus areas, active). Slot manager: weekly availability pattern creator and a calendar of generated slots, block out dates, bookings list with a cancel action that notifies the member.

### S79 Email outbox (`/admin/email`)

* Table of sent and queued emails (template, recipient masked partly, state, attempts, last error, time). Filters by state. Row detail shows the rendered preview (without tokens). Retry for failed items. Banner when the provider is failing.

### S80 Templates preview (`/admin/email/templates`)

* List of templates with a rendered preview in light and dark mail clients, test send to the admin's own address. Editing is code driven in Release 1, so this screen is read only.

### S81 Audit log (`/admin/audit`)

* Table: time, actor, role, action, subject, outcome, reason. Filters (actor, action, subject type, date range, outcome), search by subject id, a chain verification status chip ("Chain verified today 03:00" or a warning), detail drawer with the event JSON (no personal text), export (OWNER, audited).

### S82 Privacy requests (`/admin/privacy`)

* Table of data subject requests with kind, member, received, due date (days left with a warning under 7), state. Detail: identity check notes, actions (Start, Generate export, Complete, Refuse with reason), the steps checklist for deletion (anonymise profile, delete files, revoke sessions, keep financial skeleton), the member notification preview. OWNER only for Complete and Refuse.

### S83 Settings (`/admin/settings`, OWNER)

* Sections: Products and prices (table with version history, edit with a reason and a two person approval note), Banking details shown to members (edit with a confirm and the audit warning), Payment rules (provisional access window in days, access on upload toggle), Tutoring defaults (default price, commission), Marking (anonymous mode toggle, model answer default rule), Email sender settings (read only), Retention periods (read only display of configured values), Feature flags (read only, shows which modules are live). Every change shows before and after, a required reason and recent MFA.

### S84 Staff and roles (`/admin/staff`, OWNER)

* Table of staff (name, roles, MFA enrolled, last active). Add staff (invite by email), change roles with confirm and reason, reset MFA (requires a second owner), disable. A warning if fewer than two owners exist.

### S85 Admin global search (command palette)

* Search members by name or email, orders by reference, tasks by title, submissions by id. Results are grouped and filtered by the user's role. Searching never reveals data the role cannot see.

### S86 Admin help and runbooks (`/admin/help`)

* Links to the runbooks relevant to daily work (verify payments, release a task, handle a marking backlog, handle a suspected fraud case, privacy request process) rendered as simple pages, with a changelog of releases.

## 10.8 System screens

### S87 Not found (404)

* Centered: large "404" in mono, H1 "We could not find that page", text, search field or links (Home, Programme, Contact). Used also for foreign or deleted records so existence is not revealed.

### S88 No access (403)

* Lock icon, H1 "You do not have access to this page", explanation that depends on the case (log in, membership needed, staff only) with the matching action. Never says whether the record exists.

### S89 Server error (500) and error boundary

* Icon, H1 "Something went wrong on our side", text, Try again button, Home link, and the reference id in mono with a copy button. No technical detail.

### S90 Offline and connectivity banner

* A slim banner under the topbar: "You are offline. Your work is saved on this device and will sync when you reconnect." Changes to "Back online" briefly. Never blocks reading cached screens.

### S91 Maintenance mode

* A static page served by the host if the API reports maintenance, with the expected return time and the contact route, plus a status text.

### S92 Unsupported browser

* A short notice listing supported browsers, shown instead of a broken app when essential features are missing.

# 11. Responsive behaviour summary

* Under 768: bottom tab bar for members, single column, sheets instead of side panels, tables become stacked cards, forms full width, sticky action bars with safe areas, touch targets 44 or more.
* 768 to 1023: collapsed icon sidebar for members, two column grids, side sheets at 420 wide, tables keep key columns and hide secondary ones behind a row expander.
* 1024 and above: full sidebar, three zone layouts for workspaces, hover affordances, keyboard shortcut hints.
* Admin tools (task builder, marking workspace) are designed for 1280 and above and degrade to read only or simplified views below, with an explicit notice rather than a broken layout.
* Orientation changes never lose input. Text zoom to 200 percent and browser zoom to 400 percent reflow into a single column without horizontal scrolling (except data tables, which scroll inside their own labelled region).
* Print stylesheets exist for: receipts, task instructions, model answers, feedback, terms and privacy pages. They remove chrome, use ink friendly colours (primary text on white) and show link URLs for external links.

# 12. Email and document styling

* Transactional emails use the light theme tokens on a 600 px wide container, system font stack fallback with Geist when supported, a single primary button (navy fill with ivory text, bulletproof button markup), plain text version always included, preheader text set, dark mode safe (no pure white images, transparent logo with an ivory variant using `prefers-color-scheme` media where supported).
* PDF receipts and exports use the same type scale, navy headings, brass hairline rules, tabular rand amounts, a footer with company details and the version of the document template.

# 13. Delivery plan for the frontend

Mapped to the three releases in the backend document.

Release 1 screens: S01 to S31 (without S30 if time is tight), S50 to S56, S57 to S68 and S79 to S92 as needed, S83 and S84 (minimal), plus the staff MFA screens S08 and S09.

Release 2 screens: S32 to S39 and S69 to S73.

Release 3 screens: S40 to S49 and S74 to S78.

Build order inside Release 1:

1. Foundations: tokens, theme switching, typography, base components with stories and tests, app shell, API client, error handling, route guards.
2. Public site and registration: S01 to S07, S10, S11, S16.
3. Payment: S12 to S15, S28, S29 with the admin verification S58 and S59 built together, because they are one workflow.
4. Practical: S17 to S27, then S63 to S65 (task builder) and S66 to S67 (marking), built with the block renderer shared.
5. Account, notifications, privacy: S50 to S54, S82 to S84.
6. Hardening: accessibility passes, performance budgets, visual regression baselines, end to end suite, security header review, content review.

# 14. Definition of done for any screen

* Matches the screen description, in light, dark and at the three widths.
* All states implemented: loading, empty, error, success, disabled, offline where relevant.
* Keyboard only and screen reader pass, axe clean, focus management correct.
* Reduced motion, reduced transparency, increased contrast and forced colours checked.
* Tests: component tests for each state, an end to end test if it is on a critical journey, API error handling tests.
* Performance budgets respected. Bundle size check passes.
* Copy reviewed for tone, plain language and the no dashes rule.
* Security self review checklist completed (no unsafe rendering, no secrets, no client trust, dependencies verified).
* Storybook updated. Requirement IDs referenced in the pull request.
* Object oriented rules from section 16 followed in the non visual code.

# 15. Open items to confirm

* Prices, VAT treatment, refund and cancellation text, renewal fee, consultation prices, event platform and recording rules.
* Whether guests can book events, and whether members can reply to feedback in Release 1.
* Whether an academic honesty statement appears on submit.
* Whether phases 4 and 5 exist.
* Email provider, bot check provider, error tracking provider, chart library, visual regression tool.
* Final brand mark and photography. The wordmark and monogram described here are specifications for a designer to finalise.
* Exact current versions of all packages, to be read from the registry and locked at install time.

# 16. Object oriented design in the frontend

React's rendering layer is built from function components and hooks, and fighting that is a mistake. Object oriented design is applied to everything around the components: the domain model, services, the API client, errors and behaviour that varies by type. The same principles as the backend (section 26 of the backend document) apply: encapsulation, abstraction, composition over inheritance with at most two levels, polymorphism through interfaces, SOLID and constructor injection.

* F.OOP.01 MUST: domain concepts are classes or value objects in `features/*/domain`, not loose objects and string checks. Examples: `Money` (formats rand, never floats), `AccessState` (answers `canViewTasks()`, `isProvisional()`, `bannerMessage()`), `TaskDeadline` (relative and absolute text, late status), `PaymentReference`, `Slot`, `Score`.
* F.OOP.02 MUST: the API layer is a set of classes behind interfaces: `ApiClient` (handles CSRF, idempotency keys, error mapping), then feature clients (`PracticalApi`, `MembershipApi`, `TutoringApi`) that depend on `ApiClient` by constructor injection. Hooks obtain them from a React context built at the composition root (`app/composition.ts`), so tests supply fakes.
* F.OOP.03 MUST: DTO to view model mapping is done by mapper classes (`TaskViewModelMapper`) so components receive ready to render objects with intention revealing methods, not raw API shapes.
* F.OOP.04 MUST: behaviour that varies by type uses polymorphism, not long `switch` blocks. Examples: one `BlockRenderer` strategy class per task block type registered in a `BlockRegistry`, one `StatusPresentation` class per status (label, icon, tone), one `UploadPolicy` per file purpose.
* F.OOP.05 MUST: errors are a class hierarchy (`AppError`, then `ApiError`, `ValidationFailure`, `SessionExpiredError`, `NetworkError`), each with a `code` and a method that returns the safe user message from the message catalogue.
* F.OOP.06 MUST: services own cross cutting behaviour as classes: `DraftSyncService` (server draft plus local mirror), `ThemeService`, `NotificationPoller`, `Announcer` (live regions), `UploadService`. Each has one responsibility and a small public interface.
* F.OOP.07 MUST: immutability. Value objects and view models are immutable. State updates in React create new objects, never mutate instances held in state or the query cache.
* F.OOP.08 MUST: the error boundary is a class component (React still requires this for boundaries). It delegates reporting and message selection to injected collaborators.
* F.OOP.09 SHOULD: class instances are not stored in React state or the query cache directly. Cache plain serialisable data and construct view models in selectors (`select` option of TanStack Query), so caching, devtools and persistence keep working.
* F.OOP.10 MUST: no inheritance for UI reuse. Components share behaviour through composition (props, children, hooks), never through subclassing components.
* F.OOP.11 MUST: classes are unit tested without React or the DOM. Components are tested with fakes injected through the context.
* F.OOP.12 MUST: security rules still hold. Domain classes validate in their constructors and factories, never trust API data blindly (parse with the shared Zod schemas before mapping), and never render unsafe HTML.

Illustrative example:

```ts
export class AccessState {
  private constructor(
    private readonly practicalEndsAt: Date | null,
    private readonly provisionalUntil: Date | null,
    private readonly now: () => Date,
  ) {}

  static from(dto: EntitlementSummaryDto, now: () => Date = () => new Date()): AccessState {
    return new AccessState(dto.practicalEndsAt ? new Date(dto.practicalEndsAt) : null,
      dto.provisionalUntil ? new Date(dto.provisionalUntil) : null, now);
  }

  hasPracticalTasks(): boolean {
    return this.practicalEndsAt !== null && this.practicalEndsAt > this.now();
  }

  isProvisional(): boolean {
    return this.provisionalUntil !== null && this.provisionalUntil > this.now();
  }
}
```

The server remains the authority. These classes only shape the display (F.AUTH.03).

End of frontend and UI requirements.
