# LM Legal MVP: Requirements and Execution Plan

Oct 31, 2026 · @M

## 1. Summary and decisions

The demo proves the marking loop works. The MVP has to prove the product: a real cohort doing a real weekly task, marked by real markers, on infrastructure you can trust with student data.

**My recommendation is to evolve the demo in stages, not rewrite it.** Keep the API shape, the roles, the audit idea and the six stage matter. Replace the JSON file store with Postgres, put a build step and TypeScript under the front end, swap the hand rolled password and sanitising code for vetted libraries, add the task builder and release engine the Phase 1 specification asks for, and redesign every page on one design system with a light theme and a premium dark theme. The page skeletons for all of it are in the separate design file that goes with this document.

**What I worked from.** Only your README, not the source code. Every statement about the current build comes from it. The first task in the plan is a code audit that confirms or corrects my assumptions.

**Business plan.** This version follows the LM Legal business concept and processes document. A visitor registers publicly, pays the membership fee by EFT and sends proof of payment. An upload gives provisional access straight away, and an email promises activation within 24 hours. An administrator verifies the payment and the member then holds entitlements: platform access, and practical tasks for the paid period. Tutorship, events and the career hub are Phases 2 and 3 and are planned, not built, in this MVP. Prices in this document are the illustrative figures from the plan, in rand.

**Estimate.** About fourteen weeks for one developer to reach a pilot ready MVP, in seven phases, the last one for payments and entitlements, followed by a four week pilot. That is my estimate from the work breakdown in section 16, not a measured figure.

| Decision | Recommendation | Why |
| --- | --- | --- |
| Stack | Staged evolution: Vite, React and TypeScript front end, Node API, Postgres | Keeps the working API and the investor demo alive while the foundations are replaced |
| Database | Managed Postgres in a South African region | Concurrency, transactions, backups and row level security. Microsoft documents Azure Database for PostgreSQL in its South Africa regions |
| Membership | Public sign up and a paid membership. Manual EFT, proof of payment and entitlements, checked by an administrator | The business plan defines this flow: pay by EFT, send proof, get provisional access, then an administrator verifies. One entitlement check guards every protected route |
| Task authoring | A block builder with seven block types and one branching block | Meets the Phase 1 rule that a PDF upload cannot be the only way to make a task |
| Student file uploads | Proof of payment only | Proof of payment is scanned for malware and stored privately. Task answers stay typed, which proves the workflow with less risk |
| AI feedback | After the pilot | The specification defers it, and pilot data should come first |
| Design | One design system, light theme as the default, a midnight and brass dark theme | Section 7 gives the tokens, with contrast checked |
| Payments | Manual EFT with a unique reference per order, as the business plan describes | No payment gateway is needed to prove demand, and an administrator already verifies each payment. A gateway can follow later |
| Later phases | Tutorship, events and the career readiness hub come after the pilot | The MVP builds the commerce and entitlement foundation they all depend on, and shows them as Coming soon |

**Decisions I need from you** are listed as tick boxes in section 19.

## 2. Where the demo stands

The demo has a sound security skeleton and a working marking loop, but its foundations are built for a demonstration, not for real students. The password hashing is the clearest example: your README lists scrypt with N of 4096, while the [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) sets the minimum for scrypt at N of 2^17 (128 MiB) with r of 8 and p of 1, and prefers Argon2id.

This table is built from the README alone. Items marked verify need confirming against the source in the code audit.

| Area | Demo, per the README | Gap for the MVP | Action |
| --- | --- | --- | --- |
| Server | Plain Node http module, no framework | Hard to structure, test and extend as routes grow | Move to a structured API in TypeScript. Keep the route paths so the front end keeps working |
| Front end | React 18 loaded as local UMD files, one main file with 12 pages, no build step | No components, types, tests or code splitting. One file will not carry about 35 screens | Vite, React and TypeScript, with page and component folders |
| Data store | JSON file tables | No transactions, unsafe under concurrent writes, no backups, no row level security | Postgres with versioned migrations |
| Passwords | scrypt, N of 4096 | Far below the OWASP minimum | Argon2id at OWASP minimums, upgrade each hash on next sign in |
| Sessions | HttpOnly, SameSite Lax cookies, 8 hour life, CSRF token bound to the session | A good base. Verify where sessions are stored and whether the Secure flag is set in production | Store sessions in Postgres, rotate on sign in, add idle timeout and sign out everywhere |
| Rate limiting | In memory, 5 tries per 5 minutes per IP and email | Resets on restart, not shared between instances, covers sign in only | Store counters in the database or a cache, add per account limits and cover submission and password reset |
| Sanitising | Hand written HTML sanitiser | The riskiest custom code in the build, and your own AI Coding Rules say to use proven libraries | Render student text as escaped plain text, or use a vetted sanitiser, and test with an XSS corpus |
| Audit log | Append only, tamper evident JSON | A good design on a weak store | Postgres table with update and delete revoked, keeping the hash chain |
| Sign up | Public sign up page for new student accounts | Verify whether new accounts get the membership gate. Open registration is acceptable only because every protected route checks an entitlement | Public registration, paid membership |
| Membership | A flag on the profile | No real integration | Orders, proof of payment and entitlements behind one access function |
| Tasks | One seeded CCMA task | No builder, scheduling, library or multiple tasks | Task engine and block builder |
| Notifications | None | Required by the Phase 1 specification | Email first, plus an in app banner |
| Progress record | None | Required for the portfolio | Records of tasks started, submitted, marked and released |
| Password reset and email check | Not listed among the 12 pages | Students will forget passwords on day one | Reset and verification flows |
| Review timing | Not mentioned in the README | Verify. The cost per review figure depends on it | Keep or add a review timer |
| Seed data | Demo passwords documented in the README | Fine for a demo, dangerous in production | Seed script refuses to run in production |
| Operations | Run by hand with node, delivered as a zip | No environments, pipeline, monitoring or backups | Section 13 |
| Tests | An end to end shell script | Thin | Section 14 |
| Dead code | views.js marked obsolete | Clutter and risk | Delete it |
| Licence | Internal demo, not for production | Ownership is unstated | Decide who owns the code before the pilot |

**Keep these.** Server enforced roles on every route, the CSRF design, random identifiers, the locked model answer, the append only audit idea, the rule that no visible text contains a dash, and the six stage matter, which is the heart of the product.

**Design.** The navy and beige system with a mirrored dark mode works as a starting point, but the dark mode as described is a lightly shifted copy of light mode. Section 7 replaces it with a proper dark theme.

## 3. MVP definition

The MVP is a pilot ready version of Phase 1: an administrator can author and schedule a weekly task without code, up to about 100 paying members can complete it, markers can mark and release feedback and model answers, and the whole system is secure, backed up and POPIA aware. The cohort size is a proposed planning figure.

**In scope.**

| Capability | What the MVP includes |
| --- | --- |
| Access | Public registration, email verification, password reset, entitlement check, sessions and roles |
| Membership and payment | Pricing page, 12 month and 6 month plans set by an administrator, orders with a unique payment reference, banking details, proof of payment by upload or email, provisional access, administrator verification and rejection, entitlements, expiry and renewal of practical tasks |
| Later phase foundations | Tutorship, events and career hub shown as Coming soon, and a data model that can hold them without rework |
| Task engine | Tasks with versions, statuses (draft, scheduled, published, closed, archived), release and deadline times, tags |
| Task builder | Seven block types: scenario, email, document, question, decision with branching, drafting, submission. Preview and publish |
| Student workspace | Dashboard, task library, matter workspace with inbox, documents, questions, decision and drafting, autosave, submission and confirmation |
| Marking | Queue, review screen, rubric scoring, draft and publish feedback, review timer, private feedback |
| Model answers | Per task model answer with release rules: after submission, after the deadline, or manual |
| Notifications | Email for new task, deadline reminder, submission received, feedback published and model answer released, plus an in app banner |
| Records | Per student progress history and a simple portfolio page that labels all work as simulated |
| Administration | Task and rubric management, user and marker management, cohort overview, audit log |
| Compliance | Privacy notice, terms, cookie notice, data request handling, retention jobs |
| Operations | Staging and production environments, pipeline, monitoring, backups, runbooks |
| Design | The new design system with light and dark themes across every page |

**Out of scope for the MVP.** Student file uploads for task answers, card or online payments, automatic bank reconciliation, the tutoring marketplace, the events calendar, career consultations, the resource library, current affairs and the opportunities board (Phases 2 and 3 of the business plan), AI feedback or grading, leaderboards, individual learning paths, inline comments on passages of a memo, portfolio export, native mobile apps.

**Success criteria.** These are targets for the pilot, proposed for LM Legal to confirm.

| Measure | Target |
| --- | --- |
| Time for an administrator to build and schedule a new task | 60 minutes or less, with no developer help |
| Students who submit each week among active students | 60 percent or more |
| Median marker time per review | 10 minutes or less, reported honestly whatever it is |
| Feedback published within five working days of the deadline | 90 percent of submissions |
| Cross student data exposure | Zero, in tests and in the pilot |
| Open critical or high security findings at launch | Zero |
| Accessibility | Key flows pass WCAG 2.2 AA review |
| Availability during the pilot | 99.5 percent |
| Restore from backup | Rehearsed successfully before launch |
| Payment proofs verified or rejected within 24 hours of receipt | 95 percent or more |
| Provisional access withdrawn for a bad proof within one working day of discovery | 100 percent |

## 4. Users, roles and journeys

The MVP keeps the demo's three roles, adds an owner for the person who runs the platform, and adds the visitor who has not registered yet.

| Role | Purpose | Can do | Cannot do |
| --- | --- | --- | --- |
| Visitor | Learns about LM Legal and decides to join | View the landing, product and pricing pages, read the sign up and payment instructions, register | Open any member or staff screen, see any task |
| Student | Holds a paid membership and completes weekly tasks | Register, pay, send proof of payment, then see published tasks while the practical tasks entitlement lasts, work and submit, read own feedback, read model answers once released, see own record | See anyone else's work, reach unreleased answers, open staff screens |
| Marker | Assesses submissions | See the queue for tasks they are assigned, score and publish feedback, release a model answer where allowed | Edit tasks, manage users, see audit logs |
| Administrator | Runs the programme | Build, schedule and close tasks, manage rubrics and release rules, verify payments, activate or suspend entitlements, set prices and banking details, invite markers, manage members, view the cohort overview and audit log | Change code or infrastructure |
| Owner | Operates the platform | Everything an administrator can, plus environment settings, data requests and retention tools | Nothing is blocked, every action is logged |

**Student journey, week by week.**

1. An email and an in app banner announce the new task.
2. The student opens the dashboard, sees the task card with its deadline, and enters the matter.
3. They read the brief, open the documents, answer the questions, take the decision and see how it changes the next email.
4. They write the memo with autosave, review the summary and submit.
5. They get a confirmation by email and on screen.
6. When feedback is published they get an email, read the score and comments, and see the model answer if it has been released.
7. Their record and portfolio update.

**Onboarding journey.**

1. A visitor reads the landing and pricing pages and picks a plan: 12 months at R699 or 6 months at R449. These are the illustrative prices from the business plan.
2. They register with first name, last name, email, degree, year of study and school, then verify the email.
3. They pay by EFT, using the unique payment reference shown for their order.
4. They send proof of payment. An upload gives provisional access at once. An email promises activation within 24 hours, with an automatic reply and a popup on the site.
5. An administrator matches the payment and verifies it, or rejects it with a reason. Verified makes the entitlements active. Rejected pauses access and lets the member send new proof.
6. The member lands on the dashboard with the current task. Practical tasks run for the paid period, and the rest of the membership stays after that.

**Marker journey.**

1. The marker opens the queue, filtered by task and status.
2. They open a submission, read the work next to the rubric, and score each criterion.
3. They save a draft or publish. Publishing asks for one confirmation.
4. They optionally release the model answer for that student.

**Administrator journey.**

1. Create a task, add blocks, attach documents, define the rubric and the model answer.
2. Preview as a student, set release and deadline times, choose the model answer rule.
3. Schedule or publish. The system opens the task for every eligible student.
4. Watch the cohort overview, assign markers, send a manual reminder if needed.
5. Close the task, check that all feedback is published, archive.

**Payment verification journey.**

1. The administrator opens the payments queue, oldest first, and sees the proof, the amount and the reference.
2. They compare it with the bank statement and the reference on the order.
3. They verify, or reject with a reason the member will read.
4. If a provisional member's proof turns out invalid, they suspend the entitlements and the member is told why and how to resubmit.

## 5. Functional requirements

Requirements are grouped into epics. Each row has an identifier, a priority (Must, Should or Could) and the test that proves it. The work breakdown in section 16 refers to these identifiers. Every requirement also inherits the standing rules in section 11 and section 14, so those are not repeated per row.

### Epic AC: Access and accounts

| ID | Requirement | Priority | Acceptance test |
| --- | --- | --- | --- |
| AC1 | Public registration collecting first name, last name, email, degree, year of study and school or university, with consent to the terms and privacy notice. A new account has no entitlements until an order exists | Must | An account with no order sees the payment steps only, and a duplicate email gets the same neutral reply as a new one |
| AC2 | Email verification before an order can be created or the first task opened | Must | An unverified account sees the verify screen and nothing else |
| AC3 | Sign in with email and password, with one generic error that never reveals whether the email exists | Must | Wrong email and wrong password return the same message and similar timing |
| AC4 | Passwords hashed with Argon2id at or above the OWASP minimums, and old scrypt hashes upgraded on next sign in | Must | Fixture hashes verify and are rewritten as Argon2id after sign in |
| AC5 | Password reset by an emailed single use link valid for 30 minutes, which ends all other sessions | Must | A used or expired link fails, and other sessions stop working |
| AC6 | Password policy of at least 12 characters with no composition rules, plus a check against a list of common passwords | Should | Short and common passwords are refused with a clear reason |
| AC7 | Sessions use random tokens stored hashed, rotate on sign in, last 8 hours at most, and expire after 30 idle minutes for staff roles. Sign out everywhere is available | Must | Token reuse after sign out fails, and an idle staff session ends |
| AC8 | Two step verification with an authenticator app for Administrators and Owners, and optional for markers | Must | An administrator cannot reach staff screens without the second step |
| AC9 | Entitlement gate through one function that checks PLATFORM\_ACCESS and PRACTICAL\_TASKS (states provisional, active, suspended, revoked) and sends members without a usable entitlement to the payment or notice page | Must | A member without a usable entitlement cannot reach any task route or API, and a lapsed practical tasks entitlement still allows the rest of the platform |
| AC10 | Roles enforced on the server for every route, and again in the database for submissions, reviews and model answers | Must | Role matrix tests pass for every route and every role |
| AC11 | Account settings for name, password and sign out everywhere, with a way to request data export or deletion | Should | A request creates a tracked data request visible to administrators |
| AC12 | Repeated failed sign ins slow down further attempts for that account and that address, and are logged | Must | The sixth attempt in the window is refused and an audit entry exists |

### Epic PY: Pricing, payment and entitlements

This epic comes from the business plan. Prices are the plan's illustrative figures, held as settings so an administrator can change them without a release.

| ID | Requirement | Priority | Acceptance test |
| --- | --- | --- | --- |
| PY1 | A public pricing page shows the 12 month plan (R699) and the 6 month plan (R449) from settings, in rand, with what each includes | Must | Changing a price in settings changes the page with no deploy |
| PY2 | Choosing a plan creates an order with a unique payment reference, a snapshot of the price, and banking details read from settings | Must | Two orders never share a reference, and a later price change does not alter an existing order |
| PY3 | The payment screen shows the amount, reference and banking details with copy buttons, and states that the exact reference must be used | Must | Details match settings and the screen works with a screen reader |
| PY4 | Proof by upload: PDF, PNG or JPG up to 5 MB, scanned for malware and stored privately. Immediately after a successful upload the member gets provisional access | Must | An infected file is rejected with no access granted, and a valid upload creates PROVISIONAL entitlements within seconds |
| PY5 | Proof by email: the site shows a popup and the member gets an automatic email saying the account will be activated within 24 hours of the proof being received | Must | Both messages appear and contain the 24 hour wording and the payment reference |
| PY6 | An administrator payments queue lists orders with their proofs, oldest first, with the amount, reference and status | Must | The queue shows every unverified order and nothing else |
| PY7 | An administrator can verify a payment, or reject it with a reason. Both actions are audited and the member is emailed | Must | Verify makes entitlements ACTIVE, reject makes them SUSPENDED, and the reason reaches the member |
| PY8 | An administrator can withdraw provisional access when the money did not arrive or the document is not valid | Must | Withdrawn access stops task routes at once and the member sees why |
| PY9 | Two entitlements per member: PLATFORM\_ACCESS and PRACTICAL\_TASKS, each with a start and an end. A 12 month plan gives practical tasks for 12 months | Must | After the end date new tasks stop appearing, and the rest of the platform stays available |
| PY10 | A member can renew practical tasks by creating a new order, and the new period starts when the current one ends | Should | A renewal before expiry extends the end date without a gap |
| PY11 | Provisional access that is still unverified after 24 hours raises an alert to the administrators | Should | An alert is created and shown in the queue |
| PY12 | Reused proof files and reused references are flagged to the administrator | Should | Uploading the same file for two different orders raises a flag |
| PY13 | Refund and cancellation terms are shown before payment and recorded with the order | Must | The terms version is stored on every order |

### Epic LP: Foundations for later phases

| ID | Requirement | Priority | Acceptance test |
| --- | --- | --- | --- |
| LP1 | The landing page presents Tutorship and the Career Readiness Hub as Coming soon, with no promise of dates | Must | Both cards show the badge and no sign up action |
| LP2 | The entitlement model allows further products later, such as events, without a schema rewrite | Should | A new entitlement type is added by a migration of data only |
| LP3 | A members only interest form for tutoring and events, so demand is measured before building | Could | Submissions are stored with consent and visible to administrators |

### Epic TK: Task engine

| ID | Requirement | Priority | Acceptance test |
| --- | --- | --- | --- |
| TK1 | A task has a title, practice area, learning objectives, skills, difficulty, theme and current affairs tags | Must | All fields save, filter and display |
| TK2 | Statuses are draft, scheduled, published, closed and archived, and only valid transitions are allowed | Must | Invalid transitions are rejected with a clear error |
| TK3 | Release at a chosen South African time, performed by a scheduled job that is safe to run twice | Must | A task releases within one minute of its time, and a second run changes nothing |
| TK4 | Deadline, late acceptance and resubmission settings per task, with the late flag computed on the server | Must | A submission one second after the deadline is flagged or refused as configured |
| TK5 | Published versions are immutable. Edits create a new version, and each submission points to the version answered | Must | Editing a live task never changes an existing submission or its marking view |
| TK6 | Unpublished and scheduled tasks are invisible to students, including by direct URL and API | Must | A student request for a draft task returns not found |
| TK7 | Every eligible member sees the same task in a release cycle, with no per student assignment | Must | Two students see identical content and dates |
| TK8 | A second special exercise can be published beside the weekly task | Should | Two tasks appear on the dashboard with separate deadlines |
| TK9 | A task library lists previous tasks according to the rules set on each | Must | Closed tasks appear with their status and available materials |
| TK10 | Tasks can be closed or archived without deleting any submission | Must | Archived tasks still show their submissions to staff |
| TK11 | An administrator can duplicate a task as a starting point | Should | The copy is a new draft with a new identifier |
| TK12 | Times are stored in UTC and shown in South African time | Must | A task released at 08:00 South African time shows 08:00 to a student on any device time zone |

### Epic BL: Task builder

| ID | Requirement | Priority | Acceptance test |
| --- | --- | --- | --- |
| BL1 | Add, remove, reorder and configure blocks without code | Must | A new task is built from an empty draft in the browser alone |
| BL2 | Seven block types: scenario and instructions, email, document, question, decision, drafting workspace, submission | Must | Each block renders correctly in preview and in the student view |
| BL3 | A decision block routes to one of several follow up blocks, and the builder shows a branch map and flags dead ends | Must | Publishing is blocked when a branch leads nowhere |
| BL4 | Document uploads for PDF, Word and images, stored privately, shown as text where possible, and scanned for malware | Must | An infected test file is rejected, and files are unreachable without a signed link |
| BL5 | Rich text authoring with sanitising on save | Must | A script tag in a block is stored inert and displays as text |
| BL6 | Preview that shows the exact student layout | Must | Preview and live output match in a visual regression test |
| BL7 | Autosaved task drafts with version history and restore | Should | A restored version matches the saved content exactly |
| BL8 | Rubric editor with criteria, maximum score, level descriptions and weights | Must | The total updates and the rubric appears in the marker view |
| BL9 | Model answer editor with formatted text, explanations, authorities and downloadable files | Must | The model answer saves apart from the task content |
| BL10 | Publish validation: required blocks present, deadline after release, rubric complete, branches complete | Must | Each failed rule shows a specific message |
| BL11 | Saved block templates for reuse | Could | A template inserts as editable blocks |

### Epic ST: Student workspace

| ID | Requirement | Priority | Acceptance test |
| --- | --- | --- | --- |
| ST1 | Dashboard with the current task, status, deadline, previous tasks and whether feedback or a model answer is available | Must | Each state of the status pill appears for the right data |
| ST2 | Matter workspace shell with stage navigation, a progress indicator and a role card naming the student's role and the supervising attorney | Must | Navigation never loses entered work |
| ST3 | Inbox with unread state and branching follow up emails | Must | The decision taken changes the next email |
| ST4 | Document viewer that renders text, supports zoom and offers download where the task allows | Must | Documents are readable with a screen reader and at 200 percent zoom |
| ST5 | Questions save as answered and can be reviewed before submission | Must | A refresh keeps every answer |
| ST6 | Decision block shows the consequence of the choice | Must | Each option leads to its configured follow up |
| ST7 | Drafting workspace with rich text, a word count against the task limits, autosave every few seconds, and a visible state of saving, saved or failed with retry | Must | A failed save shows a retry and no text is lost |
| ST8 | Progress restores on any device | Must | Work started on a phone appears on a laptop |
| ST9 | Brief connection loss is tolerated: unsent autosaves queue and the student is told | Should | Going offline for a minute and back loses nothing |
| ST10 | Every view has a loading skeleton, an empty state and an error state | Must | Each state is covered in a visual test |
| ST11 | Keyboard shortcuts to move between stages and open documents | Could | Shortcuts are listed in a help panel |

### Epic SB: Submission

| ID | Requirement | Priority | Acceptance test |
| --- | --- | --- | --- |
| SB1 | A review summary, then an explicit submit with confirmation | Must | Nothing is submitted without the confirm step |
| SB2 | The server stamps the time and sets the late flag, and accepts or refuses late work per the task rule | Must | Clock changes on the device have no effect |
| SB3 | Submitting is idempotent, so a double click or retry creates one submission | Must | Ten parallel submits create exactly one record |
| SB4 | Resubmission when allowed, with earlier versions kept and visible to the marker | Should | The marker sees the latest version and its history |
| SB5 | A confirmation screen and email with the time | Must | The email arrives within a minute with the correct time |
| SB6 | Work is locked after submission unless resubmission is allowed | Must | Edits after submit are rejected by the API |

### Epic MK: Marking and feedback

| ID | Requirement | Priority | Acceptance test |
| --- | --- | --- | --- |
| MK1 | Queue filtered by task, status, late flag and alias, sorted oldest first | Must | Filters combine and persist for the session |
| MK2 | Administrator assigns submissions or tasks to markers, or markers claim them, and two markers cannot hold one review | Must | A second claim on a held review is refused |
| MK3 | Review screen with the work beside the rubric, a score per criterion, optional comments, an overall comment and an automatic total | Must | Totals match the rubric weights |
| MK4 | Save a draft review and reopen it | Must | Draft feedback is never visible to the student |
| MK5 | Publish with one confirmation. Only an administrator can reopen a published review, and the reopening is logged | Must | A marker cannot edit a published review |
| MK6 | Review timer that pauses when idle and is stored with the review | Must | Reported minutes match a stopwatch within a small margin |
| MK7 | Blind marking option that shows an alias instead of a name | Should | The marker view contains no name or email when blind marking is on |
| MK8 | Moderation: an administrator can request a second mark on a sample | Could | Both marks are stored and compared |
| MK9 | A marker comment bank for repeated feedback | Could | Saved snippets insert into the comment box |
| MK10 | Markers see only the tasks they are assigned | Must | Requests for other tasks return not found |

### Epic MA: Model answers

| ID | Requirement | Priority | Acceptance test |
| --- | --- | --- | --- |
| MA1 | Release rules: after submission (the default, as the business plan says), after the deadline, manual, or after feedback is published | Must | Each rule releases at the right moment in tests |
| MA2 | An unreleased model answer never appears in any response, enforced in the API and the database | Must | Direct URL, API and search routes all fail for an unreleased answer |
| MA3 | A visible note that model answers are educational references and that more than one answer can be defensible | Must | The note appears on every model answer view |
| MA4 | Every release is written to the audit log | Must | The log shows who released what and when |

### Epic PR: Progress and portfolio

| ID | Requirement | Priority | Acceptance test |
| --- | --- | --- | --- |
| PR1 | A record per student of tasks available, started, submitted, late, marked and released | Must | The record matches the submission history exactly |
| PR2 | A portfolio page listing tasks with date, practice area, skills and mark if released | Should | Only released items appear |
| PR3 | The data model supports a future portfolio export | Must | Relationships between student, task, submission and feedback are intact |
| PR4 | Anything exported or printed is labelled as simulated work | Must | The label is present on every export |

### Epic AD: Administration

| ID | Requirement | Priority | Acceptance test |
| --- | --- | --- | --- |
| AD1 | Cohort overview: registered, awaiting payment, provisional, active, started, submitted, awaiting review, late and published | Must | Counts match the database |
| AD2 | Invitations for markers and administrators, single use and valid for seven days | Must | An expired or reused invite link is rejected |
| AD3 | Member list with search, status, manual entitlement override with a recorded reason, and deactivation | Must | Every change is audited |
| AD4 | Marker management: create, assign and expire | Must | An expired marker cannot sign in |
| AD5 | Audit log viewer with filters and export | Must | Filters return the right rows and the export matches |
| AD6 | Data requests: export or delete a student's data after a confirmation | Must | Deleted data is gone from live tables and queued for backup expiry |
| AD7 | An announcement banner for the whole cohort | Could | The banner shows on every student page until removed |
| AD8 | Reports on completion, marking time, turnaround and late rate, with CSV export | Should | Report figures match the database |

### Epic CP: Compliance

| ID | Requirement | Priority | Acceptance test |
| --- | --- | --- | --- |
| CP1 | Privacy notice, terms of use, cookie notice and accessibility statement | Must | Each page is linked from the footer and sign up |
| CP2 | A consent record at registration holding the notice version and the time | Must | The record exists for every account |
| CP3 | Retention jobs that delete or anonymise data on the schedule in section 11 | Must | A test account past retention is removed by the job |
| CP4 | Information Officer contact details shown in the privacy notice | Must | The details are present and correct |
| CP5 | A simulated work notice on all student work and portfolio views | Must | The notice appears in every relevant view |

## 6. Page inventory and sitemap

The skeleton canvas (LM Legal MVP Page Skeletons) shows every page below in light and dark, desktop first with a mobile board. The demo had 12 routes. The MVP has 36 screens, because the platform now needs recovery, authoring, progress and account pages.

| Area | Page | Route | Main requirements | Skeleton board |
| --- | --- | --- | --- | --- |
| Public | Landing | / | CP1 | Landing |
| Public | Sign in | /signin | AC2, AC4, AC5, AC9 | Sign in, sign up, reset, verify |
| Public | Registration | /signup | AC1, AC2, CP1, CP2 | Sign in, sign up, reset, verify |
| Public | Forgot and reset password | /forgot, /reset | AC6, AC7 | Sign in, sign up, reset, verify |
| Public | Verify email | /verify | AC3, NT1 | Sign in, sign up, reset, verify |
| Public | Privacy and terms | /privacy, /terms | CP1 | Landing footer links |
| Public | Not found and error | /404, error boundary | none | Inactive, empty, error, 404 |
| Student | Dashboard | /dashboard | ST1 to ST3 | Student dashboard |
| Student | Matters list | /matters | TK8, ST1 | Student dashboard, empty state |
| Student | Matter workspace | /matters/:id | ST4 to ST6, SB1 to SB3 | Matter workspace |
| Student | Submitted confirmation | /matters/:id/done | SB4 to SB6 | Matter workspace |
| Student | Feedback | /matters/:id/feedback | ST7 to ST9 | Feedback |
| Student | Progress and portfolio | /progress | PR1 to PR4 | Progress and portfolio |
| Student | Notifications | /notifications | NT2 | Notifications and account |
| Student | Account and data | /account | CP2, CP3, AC10 | Notifications and account |
| Student | Membership inactive | /membership | AC9, PY8, PY9 | Inactive, empty, error, 404 |
| Marker | Queue | /marker | MK1 to MK3 | Marker queue |
| Marker | Review | /marker/review/:id | MK4 to MK9 | Marker review |
| Marker | Calibration notes | /marker/calibration | MK10 | Marker queue nav item |
| Admin | Overview | /admin | AD1 to AD3 | Admin overview |
| Admin | Tasks list | /admin/tasks | TK8, TK9 | Admin overview |
| Admin | Task builder | /admin/tasks/:id | TK1 to TK7, BL1 to BL11 | Task builder |
| Admin | Rubric and model answer | /admin/tasks/:id/rubric | TK5, TK6 | Task builder tabs |
| Admin | Release schedule | /admin/tasks/:id/schedule | TK8 to TK10 | Task builder tabs |
| Admin | Members and staff invites | /admin/users | AD4, AD5, AC1 | Users and audit |
| Admin | Audit log | /admin/audit | AD6 to AD8 | Users and audit |
| Public | Pricing | /pricing | PY1, PY13 | Needs design |
| Public | Check your email | /register/sent | AC2 | Sign in, sign up, reset, verify |
| Public | Contact | /contact | CP1, CP4 | Needs design |
| Member | Payment and proof | /app/payment/:orderId | PY2 to PY5 | Needs design |
| Member | Proof received | /app/payment/:orderId/done | PY4 | Needs design |
| Member | Waiting for activation | /app/payment/:orderId/pending | PY5, PY11 | Needs design |
| Member | Payment needs attention | /app/payment/:orderId/issue | PY7, PY8 | Inactive, empty, error, 404 (partly) |
| Admin | Payments queue | /admin/payments | PY6 to PY8, PY11, PY12 | Needs design |
| Admin | Plans, prices and banking details | /admin/settings | PY1, PY2 | Needs design |

**Design gap.** The skeleton canvas was drawn before the business plan arrived. The rows marked Needs design are new screens with no board yet. Pricing, registration, payment and proof, the three payment states, the payments queue and the settings page need boards before the build phase that uses them.

### Rules for every page

- Each page ships with loading, empty, error and success states, as drawn on the states board.
- Every control is reachable by keyboard with a visible brass focus ring.
- Text scales to 200 percent without clipping.
- Pages follow the system light or dark setting, with a manual switch in account.
- Requirement IDs appear as small tags on the skeletons so each screen traces back to section 5.
- Skeletons are layout and content intent only. Final copy, imagery and motion come in the build phases.

## 7. Design system

The standard is Apple's Human Interface Guidelines, the apple design skill you attached, the taste skill, and Figma's variable and component practice. Where they overlap we follow all of them. Where they differ the table below says which wins.

### How the four standards combine

| Topic | Decision | Why |
| --- | --- | --- |
| Typeface | Geist for text, Geist Mono for IDs and numbers, system font as fallback | Taste skill asks for a distinctive sans over Inter. Apple asks for legible system text, so the fallback is the system stack. |
| Colour | One accent, brass. Navy is the action colour in light, brass in dark | Taste skill: one accent only. Apple: colour carries meaning, not decoration. |
| Surfaces | Canvas, raised and sunken layers. No glass on content | Apple reserves translucent material for floating bars. Content stays opaque and readable. |
| Targets | 44 by 44 minimum, 48 on primary actions | Apple default size, and mobile first thumb use. |
| Type size | 17 body on content pages, 15 and 14 for secondary, never under 13 | Apple default 17 and minimum 11. We stay above the minimum. |
| Spacing | 8 point grid, 24 around cards, 12 around controls | Apple padding guidance, expressed as tokens. |
| Motion | Springs that can be interrupted, response on pointer down, symmetric enter and exit, reduced motion becomes a cross fade | Apple design skill. Taste skill asks for restraint, so motion is used to confirm actions, not decorate. |
| Variation dials | Layout variance low, motion low to medium, visual density medium on student pages and high on marker and admin pages | Taste skill dials, set per area. A marker working through 20 reviews needs density. A student needs calm. |
| States | Default, hover, pressed, focus, disabled, error, loading, empty on every component | Taste skill and Figma practice. |
| Dark mode | Follows the system setting, with a manual override in account | Apple: respect the system choice. |

### Colour tokens, light

Primitives are the raw values. Semantic tokens are what code and Figma bind to. Figma variable names mirror the CSS names, for example color/surface/raised becomes --color-surface-raised.

| Token | Value | Use | Contrast on canvas | On raised |
| --- | --- | --- | --- | --- |
| surface/canvas | #F7F3EC | Page background | n/a | n/a |
| surface/raised | #FDFBF7 | Cards, inputs | n/a | n/a |
| surface/sunken | #E9E1CD | Wells, placeholders, tracks | n/a | n/a |
| text/primary | #0B1726 | Headings and body | 16.3 | 17.44 |
| text/secondary | #3E4A5A | Supporting copy | 8.14 | 8.71 |
| text/muted | #566170 | Captions and hints | 5.69 | 6.08 |
| accent/text | #7A5A1E | Brass for small text and icons | 5.74 | 6.14 |
| action/primary | #14263F | Primary button fill, text #F7F3EC at 13.77 | n/a | n/a |
| border/control | #8A8577 | Input and button outlines | 3.33 | 3.56 |
| status/error | #A32A2A | Errors | 6.5 | 6.95 |
| status/success | #1F6B4A | Success | 5.82 | 6.23 |
| status/warning | #8A5A00 | Warnings | 5.36 | 5.73 |
| decor/gold | #D4A373 | Decoration only, never text. 2.04 on canvas | 2.04 | n/a |

### Colour tokens, dark

Dark is not an inversion. It is a deep blue black with warm ivory text and a muted brass accent, so it feels like a quiet study rather than a terminal. Layers get lighter as they rise, as Apple describes for elevated surfaces.

| Token | Value | Use | Contrast on canvas | On raised | On overlay |
| --- | --- | --- | --- | --- | --- |
| surface/canvas | #0B1017 | Page background | n/a | n/a | n/a |
| surface/raised | #111823 | Cards, inputs | n/a | n/a | n/a |
| surface/overlay | #172130 | Menus, dialogs, wells | n/a | n/a | n/a |
| text/primary | #ECE7DB | Headings and body | 15.46 | 14.44 | 13.13 |
| text/secondary | #B4B0A4 | Supporting copy | 8.8 | 8.22 | 7.47 |
| text/muted | #8E8B80 | Captions and hints | 5.59 | 5.22 | 4.75 |
| accent/text | #C8A56A | Brass accent, also primary fill | 8.22 | 7.67 | 6.98 |
| action/primary | #C8A56A | Primary button fill, text #0B1017 at 8.22 | n/a | n/a | n/a |
| border/control | #6F7886 | Input and button outlines | 4.28 | 3.99 | 3.63 |
| border/hairline | ivory at 10 percent | Dividers | n/a | n/a | n/a |
| status/error | #F08A8A | Errors | 7.91 | 7.39 | 6.72 |
| status/success | #6CCBA0 | Success | 9.71 | 9.07 | 8.24 |
| status/warning | #E3B35A | Warnings | 9.87 | 9.21 | 8.38 |

All text pairs clear 4.5 to 1. All control borders clear 3 to 1 against the surface they sit on. Apple asks dark mode to reach at least 4.5 to 1 and aim for 7 to 1 for important text. Primary and secondary text reach 7 or better on every dark layer. Muted text is the one deliberate step under 7 and is used only for captions. The contrast script is kept in the repo and runs in CI so a token change cannot drop below these numbers.

### Type scale

| Style | Size and leading | Weight | Tracking |
| --- | --- | --- | --- |
| Display | 54 on 56, 34 on 38 inside the app | 700 | tight, minus 3.5 percent |
| Title | 28 on 32 and 22 on 26 | 600 to 700 | minus 2.5 percent |
| Headline | 17 on 22 | 600 | minus 1 percent |
| Body | 17 on 26 | 400 | normal |
| Secondary | 15 on 22 | 400 | normal |
| Caption | 14 on 20 and 13 on 18 | 500 | normal |
| Mono | 12 to 13 | 500 | plus 4 percent on uppercase labels |

Sizes are written in rem so text follows the user's setting and survives 200 percent zoom.

### Spacing, radius and elevation

- Space scale in 4 point steps: 4, 8, 12, 16, 24, 32, 48, 64.
- Radius: 12 for controls, 16 for cards, 20 for page frames, full for pills.
- Elevation is expressed by surface step and a hairline, not heavy shadows. Light mode adds a single soft shadow on dialogs only.

### Motion

- Press: scale to 0.98 on pointer down, spring back on release, 120 ms.
- Enter and exit use the same path in reverse. Dialogs rise 8 px and fade, 220 ms.
- Springs are critically damped by default. A touch of bounce is allowed only on drag release.
- Drag is one to one with the pointer. Releasing hands the velocity to the animation.
- Reduced motion replaces all movement with a 120 ms fade. Reduced transparency and increased contrast are honoured through media queries.

### Components and Figma structure

- Pages in the Figma file: Foundations, Components, Patterns, Screens light, Screens dark, Handoff.
- Variables: a primitive collection, a semantic collection with Light and Dark modes, and a spacing and radius collection. Every fill, stroke and radius is bound to a variable.
- Components: Button, Input, Select, Checkbox, Toggle, Radio, Tabs, Pill, Card, Table row, Dialog, Toast, Banner, Stepper, Score picker, Editor, Block card. Each uses auto layout and has 3 to 5 variants plus focus, disabled and error states.
- Names follow category/role/variant. The CSS custom properties are generated from the same names so design and code cannot drift.
- Code side: tokens live in one tokens file, exported to CSS variables, and components are built against them. No raw hex values in component code.

## 8. Architecture and migration path

The MVP is a staged evolution of the demo, not a rewrite. The product stays usable at every step and each stage ends with something we can show.

&#91;embedded content: target architecture, 6 API modules\]

The browser talks only to the API. The API is the single place that checks who you are and what you may see. The database enforces the same rules a second time through row level security, so a bug in one layer does not expose another student's work.

### Target stack

| Layer | Choice | Reason |
| --- | --- | --- |
| Frontend | Vite, React 18 and TypeScript, CSS variables from the token file | Typed components, no runtime CDN, easy to test. Keeps the React the demo already uses. |
| API | Node with Fastify and TypeScript, schema validation on every route | Small, fast, schema first. Replaces the hand written http router. |
| Database | Managed Postgres in a South African region, row level security on every table | Real constraints, transactions and backups. Replaces the JSON file tables. |
| Passwords | Argon2id at OWASP minimum settings, 19 MiB memory, 2 passes, 1 lane | Replaces scrypt at N 4096, which is far below the current guidance. |
| Sessions | Server side in Postgres, HttpOnly Secure SameSite cookie, rotated on sign in | Revocable, and one table to audit. |
| Admin sign in | TOTP second factor for administrators and the owner | Highest privilege accounts get the strongest check. |
| Content safety | Plain text rendering for student input, a vetted sanitiser for admin rich text | Replaces the hand written sanitiser. |
| Email | One transactional provider, with a data processing agreement | Invites, resets, reminders. |
| Jobs | A small scheduled runner in the same codebase | Task release, reminders, retention deletes. |
| Hosting | Azure, Google Cloud or AWS in a South African region, to be confirmed in section 13 | Keeps data in country where possible, which makes POPIA section 72 simpler. |

### Migration path from the demo

| Stage | What changes | What stays | Exit check |
| --- | --- | --- | --- |
| 1. Audit | Read the code, list every endpoint, record what is tested | Everything | Written audit and a prioritised fix list |
| 2. Harden in place | Argon2id, session table, CSRF kept, rate limit moved to shared store, demo credentials removed from production seed | Pure Node API, React pages | Security checks in section 11 pass on the demo build |
| 3. Data layer | Postgres schema and migrations, repository layer, JSON store removed | API routes and shapes | All existing flows pass against Postgres |
| 4. Frontend rebuild | Vite and TypeScript app, token file, new page skeletons, light and dark | API contract | Every skeleton page built and keyboard tested |
| 5. New features | Task builder, scheduling, payments and entitlements, invites, notifications, progress, exports | Core student and marker flow | Acceptance tests for Must items in section 5 |
| 6. Pilot readiness | Monitoring, backups, load check, compliance pages, pilot runbook | Everything | Launch checklist in section 18 |

Each stage is a pull request series behind the same test suite. We never have a week where the product cannot sign someone in.

## 9. MVP data model

The demo has 8 JSON tables. The MVP has 25 Postgres tables. Every table has an id (uuid), created\_at and updated\_at. Every table that holds student data has row level security tied to the signed in user or role. Deletes of student records are soft until the retention job runs.

| Table | Purpose | Key columns | Access rule |
| --- | --- | --- | --- |
| profiles | People | email (unique, lower case), display\_name, role, membership\_status, email\_verified\_at, totp\_secret\_encrypted | Self read, admin manage |
| credentials | Password hashes kept apart from profiles | profile\_id, argon2id\_hash, changed\_at | Server only |
| sessions | Server side sessions | profile\_id, token\_hash, csrf\_hash, expires\_at, ip\_hash, revoked\_at | Server only |
| invites | Marker and administrator invites | email, role, token\_hash, expires\_at, accepted\_at, invited\_by | Admin only |
| password\_resets | One time reset links | profile\_id, token\_hash, expires\_at, used\_at | Server only |
| tasks | A matter shell | title, practice\_area, status, owner\_id | Admin write, student read when released |
| task\_versions | Immutable content once published | task\_id, version, blocks (jsonb), published\_at | Same as tasks |
| task\_blocks\_schema | Allowed block types and their rules | type, schema (jsonb) | Admin read |
| rubrics | Criteria per task version | task\_version\_id, criteria (jsonb), max\_total | Marker and admin read |
| model\_answers | Locked until a mark is published | task\_version\_id, body | Released rule below |
| releases | When a task opens and closes | task\_version\_id, opens\_at, due\_at, grace\_minutes, cohort\_id | Admin write |
| cohorts | Groups of students | name, starts\_on, ends\_on | Admin |
| drafts | Autosaved work | profile\_id, task\_version\_id, answers (jsonb), memo, saved\_at | Owner only |
| submissions | Final work | profile\_id, task\_version\_id, answers, memo, word\_count, submitted\_at, is\_late | Owner read, marker read after assignment |
| assignments | Which marker has which submission | submission\_id, marker\_id, claimed\_at | Marker and admin |
| reviews | Scores and comments | submission\_id, marker\_id, scores (jsonb), total, comments, status, published\_at | Marker write, student read once published |
| notifications | In app messages | profile\_id, kind, body, read\_at | Owner only |
| email\_outbox | Queued email with retry | to\_hash, template, payload, status, attempts | Server only |
| consents | POPIA consent and notice versions | profile\_id, notice\_version, accepted\_at | Owner read |
| audit\_log | Append only, hash chained | actor\_id, action, target, detail, prev\_hash, hash, at | Admin read, no update or delete |
| plans | Membership products | name, months, price\_cents, currency (ZAR), active, terms\_version | Public read, admin write |
| orders | A member's purchase | profile\_id, plan\_id, reference (unique), price\_cents\_snapshot, status, terms\_version | Owner read, admin manage |
| payment\_proofs | Evidence of payment | order\_id, method (upload or email), file\_key, sha256, scan\_status, received\_at, decision, decided\_by, reason | Owner insert and read own, admin manage |
| entitlements | What a member may use | profile\_id, type (PLATFORM\_ACCESS or PRACTICAL\_TASKS), state (PROVISIONAL, ACTIVE, SUSPENDED, REVOKED), starts\_at, ends\_at, order\_id | Owner read, server and admin write |
| settings | Banking details and switches | key, value, updated\_by | Server read, admin write |

### Rules that matter

- A student can only ever read their own drafts, submissions and published reviews. This is enforced in the database, not only in the API.
- A model answer is readable by a student only when its release rule is met. The default follows the business plan: after the student submits. This differs from the design boards, which release it after the mark is published, so it is an open question in section 19.
- Published task versions never change. An edit creates a new version, and students keep the version they started.
- Lateness is calculated on the server from the due time and the grace minutes. The browser clock is never trusted.
- The audit log is write once. A nightly job re checks the hash chain and alerts on a break.
- Student names are hidden from markers until the mark is published, using a view that exposes a reference only.
- Retention: marker data is deleted 30 days after the account expires, and audit entries are kept 90 days after the matter closes. These are proposals for the Information Officer to confirm.

**Payment and entitlement rules.** Profiles also hold first name, last name, degree, year of study and school. Entitlement state is decided on the server only, and the browser never sends it. A provisional entitlement is created only after the proof file passes the scan. Prices are copied into the order when it is created. Reusing a proof file hash or a reference raises a flag for the administrator. Banking details and prices are read from settings, never typed into the code.

### Migration of demo data

Demo data is not carried into production. The pilot starts clean. A script exists only to load the demo scenario as a sample task for admin to copy.

## 10. API changes and contract

The demo has 20 endpoints under /api. The MVP keeps those shapes where it can and adds the rest. Every route has a schema for input and output, returns a stable error shape, and is covered by a contract test. The OpenAPI file is generated from the schemas and checked into the repo.

### Conventions

- Versioned prefix: /api/v1.
- JSON only. Errors look like code, message and a request reference, never a stack trace.
- Every state changing call needs the CSRF token and a valid session.
- Rate limits are stored in the database or a shared cache, not in process memory.
- Lists are paged with a cursor. Nothing returns an unbounded list.
- Dates are ISO 8601 in UTC. Display converts to South African time.

### New and changed endpoints

| Area | Endpoint | Change |
| --- | --- | --- |
| Auth | POST /auth/sign-in, /auth/sign-out, GET /auth/session | Kept, now backed by the session table |
| Auth | POST /auth/accept-invite | New. For marker and administrator invites only |
| Auth | POST /auth/forgot, /auth/reset, /auth/verify | New |
| Auth | POST /auth/totp/enrol, /auth/totp/verify | New, administrators and owner |
| Student | GET /matters, GET /matters/:id | New list, matter now versioned |
| Student | PUT /matters/:id/draft | Kept, now with a revision check so two tabs cannot overwrite each other |
| Student | POST /matters/:id/submit | Kept, server decides lateness |
| Student | GET /feedback/:submissionId | Kept, model answer included only after publish |
| Student | GET /progress, GET /progress/export | New |
| Student | GET /me/export, POST /me/delete-request | New, POPIA |
| Marker | GET /marker/queue, POST /marker/claim/:id | Queue and claim, so two markers do not mark the same work |
| Marker | PUT /marker/review/:id, POST /marker/review/:id/publish | Draft save and publish are separate |
| Admin | GET and POST /admin/tasks, PUT /admin/tasks/:id | New task authoring |
| Admin | POST /admin/tasks/:id/publish and /schedule | New, creates the immutable version and the release |
| Admin | GET and POST /admin/users, POST /admin/invites | New, replaces create marker |
| Admin | GET /admin/audit, GET /admin/audit/verify | Kept, verify is new |
| Admin | POST /admin/reset | Removed from production. Exists only in the demo build |
| System | GET /health, GET /ready | New, for monitoring |
| Public | GET /plans | New. Plans and prices from settings |
| Auth | POST /auth/register | New. Creates an account with no entitlements and sends the verify email |
| Member | POST /orders, GET /orders/:id | New. Creates the order and its unique reference |
| Member | POST /orders/:id/proof | New. Upload with malware scan. Grants provisional access when it passes |
| Member | POST /orders/:id/proof/email-notice | New. Records that proof will be emailed and sends the 24 hour message |
| Member | GET /me/entitlements | New. Used by the front end to show access and renewal |
| Admin | GET /admin/payments, POST /admin/payments/:id/verify, POST /admin/payments/:id/reject | New. Payments queue and decisions, audited |
| Admin | POST /admin/entitlements/:id/suspend, GET and PUT /admin/settings | New. Withdraw access, and manage plans, prices and banking details |

### Removed on purpose

- The seeded demo accounts and printed marker password never exist in production.
- The one click reset endpoint is not built into the production image.
- The demo's open sign up endpoint is replaced by registration, which creates an account with no entitlements.

## 11. Security and privacy hardening

The rule for this whole section: no security control is weakened for speed or convenience. Where the demo was good, we keep it. Where it was a demo shortcut, it is fixed before real students sign in.

| Area | Demo today | MVP requirement | Check |
| --- | --- | --- | --- |
| Password hashing | scrypt, N 4096 | Argon2id with 19 MiB memory, 2 passes, 1 lane. Where scrypt must stay, N of 2 to the power 17, r 8, p 1 | Unit test reads the stored parameters |
| Password rules | Not documented | At least 12 characters, no composition rules, checked against a breached password list | Test with known weak passwords |
| Sessions | HttpOnly, SameSite Lax, 8 hours | Same flags plus Secure, rotation on sign in, idle timeout, revoke all on password change | Session test suite |
| CSRF | Token bound to session | Kept, and checked on every state changing route | Automated route sweep |
| Rate limiting | In memory, 5 per 5 minutes | Shared store, per account and per address, with slow down and a lockout notice | Load test |
| Sign up | Open | Public, gated by entitlements | Test that an account with no entitlement cannot reach any member route |
| Admin accounts | Password only | TOTP second factor | Test that admin routes refuse without it |
| Input handling | Hand written sanitiser | Schema validation on every route, plain text for student input, a vetted sanitiser for admin rich text | Fuzz tests |
| Authorisation | Role checks in routes | Role checks in routes and row level security in the database | Test that student A cannot read student B through the API or the database |
| Secrets | Not documented | Environment variables from a secret store, none in the repo, secret scanning in CI | Secret scan in the pipeline |
| Dependencies | None | Every package verified on the real registry before install, lockfile committed, audit in CI | Pipeline gate |
| Transport | Local only | HTTPS only, HSTS, modern TLS | External scan |
| Headers | Not documented | Content Security Policy without inline script, frame denial, no sniffing, strict referrer policy | Header test |
| Logging | Audit log | Audit log plus structured application logs with no passwords, tokens or full email addresses | Log review |
| Demo accounts | Seeded with known passwords | Do not exist in production. Seeding is blocked when the environment is production | Startup refuses to seed in production |

### POPIA baseline

| Duty | What we do |
| --- | --- |
| Information Officer | Named person registered with the Information Regulator before launch |
| Lawful basis and notice | Plain language notice at sign up, versioned, with consent recorded in the consents table |
| Purpose and minimisation | We collect name, email, work and marks. Nothing else |
| Operators (section 21) | Written agreements with the host, email provider and monitoring vendor |
| Cross border transfer (section 72) | Prefer South African regions. Where a vendor is abroad, record the gateway we rely on |
| Access and deletion | Self service export and a deletion request, answered within 30 days |
| Breach plan | Written plan, owner, notification templates, tested once before launch |
| Retention | Schedule in section 9, run by a job and logged |

This is a working plan, not legal advice. A South African attorney should review the notice, the terms and the operator agreements before launch.

### Threats we plan for

- A student reading another student's work: blocked in the API and the database, tested.
- A marker seeing student names: hidden by the review view.
- Stolen sessions: short lifetime, rotation, revoke on password change.
- Credential stuffing: rate limits, breached password check, lockout notices.
- A malicious pasted document: plain text rendering and a strict content policy.
- A rogue admin edit: audit log with a hash chain and a nightly check.

**Payments.** Proof of payment files are limited to PDF, PNG and JPG up to 5 MB, checked by content and not by file name, scanned for malware, stored in private storage and served only by short lived signed links. No card data is ever handled, because payment is by EFT. Provisional access is the main fraud exposure, so it is granted only after a clean scan, limited to the paid plan, logged, and reviewed by an administrator within 24 hours. Proof files contain bank details, so they are personal information under POPIA and need a retention period agreed with the Information Officer.

## 12. Notifications and email

Email comes first because students are not in the app all day. An in app banner mirrors the important ones.

| Message | Trigger | Channel | Student can switch off |
| --- | --- | --- | --- |
| Invite | Admin invites a person | Email | No |
| Verify email | Account created | Email | No |
| Password reset | Student asks | Email | No |
| New matter open | Release time reached | Email and in app | Yes |
| Deadline reminder | 48 hours and 4 hours before due | Email and in app | Yes |
| Submission received | Student submits | In app and email receipt | No |
| Feedback published | Marker publishes | Email and in app | Yes |
| Marker queue digest | Daily at 08:00 when work is waiting | Email | Yes, for markers |
| Account changes | Password or email changed | Email | No |
| Order created | Member creates an order | Email with the reference and banking details | No |
| Proof uploaded | Upload passes the scan | Email and in app, saying access is provisional | No |
| Proof by email expected | Member chooses to email proof | Popup on the site and an automatic email: activation within 24 hours of receipt | No |
| Payment verified | Administrator verifies | Email and in app | No |
| Payment rejected or access withdrawn | Administrator rejects or suspends | Email with the reason and how to resubmit | No |
| Practical tasks ending | 30 days and 7 days before the end date | Email and in app, with a renewal link | Yes |
| Unverified payment alert | Proof still unverified after 24 hours | Email to administrators | Not applicable |

### Rules

- Emails go through an outbox table with retries, so a provider outage never loses a message.
- Each email has a plain text version, one clear action and no marks in the body. Marks are read in the app.
- Links expire. Invite links last 7 days, reset links 1 hour.
- Sending addresses use SPF, DKIM and DMARC before the pilot.
- Marketing email is out of scope. Product news is a separate opt in.
- Copy is written in plain, friendly language. Templates are reviewed once for tone before launch.

## 13. Infrastructure, environments, pipeline, monitoring and backups

### Hosting decision to confirm

We want application and database in South Africa. The candidates are Microsoft Azure (South Africa North in Johannesburg, South Africa West in Cape Town), Google Cloud (Johannesburg) and Amazon Web Services (Cape Town). Region availability and prices change, so before committing, confirm current availability of each managed Postgres and object storage service in the region, and get the price in rand from the provider calculator. Until then every cost in this document is marked as an estimate.

### Environments

| Environment | Purpose | Data | Who deploys |
| --- | --- | --- | --- |
| Local | Development | Synthetic seed data only | Developer |
| Preview | One per pull request, short lived | Synthetic | Pipeline |
| Staging | Same shape as production, used for acceptance and pilot rehearsal | Synthetic, plus the sample scenario | Pipeline on merge |
| Production | Pilot and live students | Real | Pipeline on tagged release, with approval |

### Pipeline

1. Pull request opens. Install from the lockfile only.
2. Lint, type check, unit tests, contract tests.
3. Secret scan, dependency audit, licence check.
4. Contrast check on the token file.
5. Build, then run the end to end suite against a preview.
6. Merge deploys to staging and runs migrations on a copy first.
7. A tagged release needs one approval and runs migrations with a backup taken first.
8. After deploy, smoke checks hit /health and /ready and a scripted sign in. A failure rolls back.

### Monitoring and alerts

- Uptime check on the public page and the sign in flow, every minute.
- Error tracking with personal data scrubbed.
- Metrics: request rate, error rate, slow queries, job lag, email failures, queue age.
- Alerts go to one on call channel. A marker queue older than 4 working days alerts the administrator.
- A status page for the pilot, even if it is a simple page.

### Backups and recovery

| Item | Target |
| --- | --- |
| Database backups | Daily full plus point in time recovery |
| Retention of backups | 30 days |
| Restore test | Once before pilot, then monthly, recorded |
| Recovery point | 15 minutes or better |
| Recovery time | Under 4 hours for the pilot |
| Uploaded exports | Object storage with versioning |

These targets are proposals for the pilot and will be tightened after it.

### Estimated running cost for the pilot

| Item | Estimate per month | Note |
| --- | --- | --- |
| Application hosting | \[CONFIRM IN RAND\] | Small instance with a second for staging |
| Managed Postgres | \[CONFIRM IN RAND\] | Smallest production tier with backups |
| Email provider | \[CONFIRM IN RAND\] | Under 5 000 messages a month |
| Monitoring and error tracking | \[CONFIRM IN RAND\] | Free or entry tier |
| Domain and certificates | \[CONFIRM IN RAND\] |  |

Fill this table from the provider calculators in the first week of Phase 1 so the pilot budget in section 17 uses real rand figures.

## 14. Testing and quality strategy

The demo has one shell script, test\_flow.sh. The MVP needs a layered suite that runs on every pull request. This follows the coding standards and AI coding rules: nothing merges that weakens a test, and no test is deleted to make a build pass.

| Layer | What it covers | Tooling idea | Gate |
| --- | --- | --- | --- |
| Unit | Lateness, word count, scoring maths, token contrast, validators | Vitest | 90 percent on core logic |
| Contract | Every route against its schema, error shapes, CSRF, role checks | Schema driven tests | Every route has a test |
| Database | Migrations up and down, row level security with two students and a marker | Test database per run | All policies tested |
| End to end | Register, pay by EFT, upload proof, get verified, work a matter, submit, mark, publish, read feedback, in light and dark | Playwright | Core journeys green |
| Accessibility | Keyboard path, focus order, contrast, 200 percent text, reduced motion | axe plus manual pass | No serious issues |
| Visual | Screens in both themes at desktop and phone width | Snapshot per page | Reviewed diffs only |
| Security | Route sweep, header test, dependency audit, secret scan, a manual review before pilot | CI plus checklist | No high findings open |
| Load | 150 students submitting inside one hour, 10 markers working | k6 or similar | Median under 300 ms, no errors |
| Restore | Restore a backup into staging and sign in | Scripted | Once before pilot |

### Definition of done for any task

- Acceptance test from section 5 exists and passes.
- Types are strict and no new warnings.
- Light and dark checked on the affected pages, keyboard path walked.
- Security checklist for the change ticked, no new secrets, no unverified packages.
- Migration has a down step and was run on a copy.
- Docs and the changelog updated.

### Manual review before the pilot

One independent review of auth, row level security and the audit log, by someone who did not write them. A short written report is kept with the launch checklist.

## 15. Execution plan

One developer, seven phases, 14 weeks. This is an estimate for planning, not a promise. It assumes about five focused days a week, no scope added without something removed, and a decision on hosting in week 1. Every phase ends with a working build on staging and a short demo to you.

&#91;embedded content: execution roadmap, 6 phases, 3 gates\]

| Phase | Weeks | Goal | Done when |
| --- | --- | --- | --- |
| 1 Harden | 1 to 2 | Know the demo code and close the security gaps in place | Audit written, Argon2id live, session table, demo accounts blocked in production, hosting chosen |
| 2 Data | 3 to 4 | Move from JSON files to Postgres with row level security | Every demo flow passes on Postgres, policy tests green |
| 3 Student | 5 to 6 | New TypeScript app shell, tokens, light and dark, student pages | Dashboard, matters, workspace, submit and feedback built from the skeletons, keyboard walked |
| 4 Authoring | 7 to 8 | Task builder, rubric and model answer editors, scheduling, invites, email | Admin builds the sample task in under 60 minutes and schedules a release |
| 5 Marking | 9 to 10 | Marker queue and review, progress, portfolio, admin users and audit | A marker clears a queue of 10 with autosave and publish |
| 6 Pilot ready | 11 to 12 | Monitoring, backups, load check, compliance pages, review, rehearsal | Launch checklist in section 18 is green |
| 7 Commerce | 13 to 14 | Pricing, registration changes, orders, proof of payment, entitlements, payments queue | A test member pays by EFT, uploads proof, gets provisional access, and an administrator verifies it and the entitlements turn active |

### Gates

| Gate | After | We proceed only if |
| --- | --- | --- |
| 1 Secure core | Phase 2 | Section 11 checks pass, row level security tests pass, no demo credentials in any non local build |
| 2 Feature complete | Phase 5 | Every Must item in section 5 outside the PY epic passes its acceptance test |
| 3 Go or no go | Phase 6 | Launch checklist green, every PY Must item passes, an end to end payment rehearsal with a real EFT is done, restore test done, independent review has no open high finding |

Gate 3 now follows Phase 7, because the pilot cannot start until payments and entitlements work end to end. The roadmap figure above still shows six phases and needs to be redrawn.

### Working rhythm

- Each phase starts with a one page plan and ends with a demo build and a short written note on what changed and what slipped.
- Scope moves only by swap. If something is added, something of equal size leaves the phase.
- Small pull requests, one concern each, merged when the pipeline is green.
- A weekly look at the risk register in section 19.

## 16. Work breakdown

Estimates are in focused days for one developer. They are planning numbers with about 20 percent contingency built into the phase totals. Each task points to the requirement epics in section 5.

| Phase | Task | Days | Depends on | Requirements |
| --- | --- | --- | --- | --- |
| 1 | Read the demo code, list endpoints, write the audit | 2 | None | All |
| 1 | Choose hosting and region, set up accounts, record the decision | 1 | None | CP |
| 1 | Argon2id with migration of hashes on next sign in | 1 | Audit | AC |
| 1 | Session table, rotation, idle timeout | 2 | Audit | AC |
| 1 | Remove demo credentials from non local builds | 0.5 | Audit | AC |
| 1 | Repo standards, lint, types, CI skeleton, secret scan | 2 | None | Quality |
| 1 | Phase buffer | 1.5 |  |  |
| 2 | Postgres schema and migrations | 3 | Hosting | Section 9 |
| 2 | Repository layer replacing the JSON store | 2 | Schema | Section 9 |
| 2 | Row level security policies and tests | 3 | Schema | AC, ST, MK |
| 2 | Move the demo flows onto Postgres | 1.5 | Repository layer | ST, MK |
| 2 | Phase buffer | 0.5 |  |  |
| 3 | Vite and TypeScript app, token file, theme switch | 2 | CI | Section 7 |
| 3 | Component library with all states | 3 | Tokens | Section 7 |
| 3 | Public and auth pages, invite, reset, verify | 2.5 | Components | AC |
| 3 | Dashboard, matters list, workspace, submit, feedback | 3 | Components | ST, SB |
| 3 | Accessibility pass and visual snapshots | 1 | Pages | Section 14 |
| 3 | Phase buffer | 1.5 |  |  |
| 4 | Block model and renderer for the 7 block types | 2 | Phase 3 | BL |
| 4 | Task builder UI, rubric and model answer editors | 3.5 | Block model | TK |
| 4 | Versioning, publish and release scheduler job | 2 | Builder | TK |
| 4 | Invites and cohorts | 1 | Auth | AD |
| 4 | Email outbox and templates | 1.5 | Provider chosen | NT |
| 4 | Phase buffer | 1 |  |  |
| 5 | Marker queue, claim, review with autosave | 3 | Phase 3 | MK |
| 5 | Publish rules, model answer release | 1 | Review | MK, ST |
| 5 | Progress, portfolio and export | 2 | Reviews | PR |
| 5 | Admin overview, users, audit verify | 2 | Phase 4 | AD |
| 5 | Account, data export, deletion request | 1.5 | Auth | CP |
| 5 | Phase buffer | 0.5 |  |  |
| 6 | Monitoring, alerts, status page | 1.5 | Hosting | Section 13 |
| 6 | Backups and a recorded restore test | 1 | Hosting | Section 13 |
| 6 | Load test and fixes | 1.5 | Phase 5 | Section 14 |
| 6 | Privacy notice, terms, consent record, Information Officer | 1.5 | Attorney review | CP |
| 6 | Independent security review and fixes | 2 | Phase 5 | Section 11 |
| 6 | Pilot rehearsal and runbook | 1 | All | Section 17 |
| 7 | Pricing page, registration fields, plans and banking details in settings | 2 | Phase 3 | PY, AC |
| 7 | Orders, unique references, payment screens and order emails | 1.5 | Settings | PY |
| 7 | Proof upload with malware scan, the email proof path and provisional entitlements | 2.5 | Orders, storage | PY |
| 7 | Administrator payments queue, verify, reject, withdraw access, audit | 2 | Proofs | PY, AD |
| 7 | Entitlement engine, expiry job, renewal and the access gate on every route | 1.5 | Orders | PY, AC |
| 7 | Phase buffer | 0.5 |  |  |
|  | Total | about 72 |  |  |

About 72 focused days over 14 weeks needs roughly five full days a week. If you can give fewer hours, the plan stretches. The first thing to cut is polish, never security, tests or the compliance work.

## 17. Pilot plan, metrics and unit economics

### The pilot

A 4 week pilot with about 100 members and 3 to 5 markers. Whether pilot members pay is an open question in section 19. The goal is to learn whether the loop works with real people, not to prove scale. Proposed targets, to be agreed before it starts:

| Measure | Target | How we know |
| --- | --- | --- |
| Admin builds a new task | 60 minutes or less | Timed with the sample task |
| Weekly submission rate | 60 percent or more of active students | Submissions over active students |
| Median review time | 10 minutes or less | Time between claim and publish |
| Feedback turnaround | 90 percent within 5 working days | Publish time minus submit time |
| Availability | 99.5 percent | Uptime monitor |
| Student confidence | A short survey each Friday, 3 questions | In app form |
| Serious defects | None open at the end of week 2 | Issue tracker |

### Weekly rhythm during the pilot

1. Monday 08:00 new matter opens.
2. Wednesday reminder.
3. Friday 17:00 deadline.
4. Monday to Thursday following week, marking window.
5. Friday review: numbers, survey, defects, one thing to change.

### Marker cost per review, in rand

These are assumptions to test, not facts. The marker rate of R150 an hour is a planning figure. Replace it with the rate you actually agree.

| Minutes per review | Cost per review | Pilot cost, 100 students for 4 weeks | Break even price per student per month, marking only |
| --- | --- | --- | --- |
| 8 | R20.00 | R8 000 | R86.67 |
| 10 | R25.00 | R10 000 | R108.33 |
| 15 | R37.50 | R15 000 | R162.50 |

How to read it: cost per review is minutes divided by 60 times R150. The pilot cost is that figure times 100 students times 4 weekly submissions. The break even price multiplies the cost per review by 4.33 weeks in a month. It covers marking only. Hosting, email, support and your own time come on top, and the hosting lines in section 13 are still to be filled in rand.

### What the numbers say

If a review takes 10 minutes, marking costs about R108 per student per month. Any membership price has to sit comfortably above that plus platform costs. If the price you have in mind is \[YOUR PRICE\], the margin is that price minus R108.33 minus a share of hosting and support. This is the number investors will ask about, so the pilot measures review time carefully. Faster review is where AI assisted marking, a later phase, would help most.

### The plan prices against marking cost

The business plan's illustrative prices are R699 for 12 months and R449 for 6 months, with a new task every week. At the planning figures above (10 minutes a review at R150 an hour, so R25.00 a review), marking alone takes most of the fee. The second column shows the price a month, and the last two show the cost if every weekly task is marked, and at the pilot target of 60 percent submitting.

| Plan | Price | Price a month | Marking cost, every task marked | Marking cost at 60 percent submitting | Left after marking only, at 60 percent |
| --- | --- | --- | --- | --- | --- |
| 12 months, 52 tasks | R699.00 | R58.25 | R1 300.00 | R780.00 | Short by R81.00 |
| 6 months, 26 tasks | R449.00 | R74.83 | R650.00 | R390.00 | R59.00 |

This covers marking only, before hosting, email, payment administration and support. The business plan says an administrator reviews responses and gives feedback "if needed", so marking every submission by hand is a choice, not a given. The options are sampled marking, marking only some tasks, a higher price or fewer weeks of marked tasks. This needs a decision before pricing is final.

### Pilot exit decision

At the end of week 4 we decide: extend, adjust, or stop. The decision uses the table above, the survey and a short interview with each marker.

## 18. Launch checklist and go or no go gates

Gate 3 is passed only when every item below is ticked and you have signed it off.

### Product

- [ ] Every Must requirement in section 5 passes its acceptance test
- [ ] Core journey works end to end on staging in light and dark
- [ ] Sample task built by an administrator in the builder, not seeded
- [ ] Phone width checked on the student pages
- [ ] Empty, loading and error states present on every page

* [ ] A real EFT payment, proof upload, provisional access, administrator verification and active entitlements work end to end

### Security

- [ ] No demo or seed credentials exist in production
- [ ] Argon2id live, session rotation live, TOTP on administrator accounts
- [ ] Row level security tests pass with two students and a marker
- [ ] Security headers and TLS scan clean
- [ ] Dependency audit and secret scan clean
- [ ] Independent review done, no open high finding

### Privacy and legal

- [ ] Information Officer named and registered
- [ ] Privacy notice and terms reviewed by a South African attorney
- [ ] Operator agreements signed with host, email and monitoring vendors
- [ ] Cross border transfers recorded where any vendor is abroad
- [ ] Export and deletion requests tested
- [ ] Breach plan written and walked through once

* [ ] Proof of payment retention period agreed with the Information Officer, and refund terms published

### Operations

- [ ] Monitoring and alerts live, on call channel agreed
- [ ] Backup restored into staging and recorded
- [ ] Email domain verified with SPF, DKIM and DMARC
- [ ] Runbook for sign in problems, late work, a marker leaving, a bad task
- [ ] Status page ready

* [ ] Plans, prices and banking details set and checked by the owner, and two administrators named for payment checks

### People

- [ ] Markers trained on the rubric and a calibration round done
- [ ] Marker invites sent and the first members ready to register
- [ ] Pilot targets from section 17 agreed in writing

## 19. Risks, assumptions and open questions

### Risks

| Risk | Likelihood | Impact | What we do |
| --- | --- | --- | --- |
| One developer is a single point of failure | Medium | High | Written runbook, small pull requests, everything in the repo, a named backup person for emergencies |
| Scope grows during the build | High | Medium | Swap rule, Must and Should labels, a weekly look at the plan |
| Marking is slower than planned | Medium | High | Measure review time from day one, a calibration round, cap the cohort size |
| Markers are hard to find or keep | Medium | High | Agree the rate and the weekly hours early, recruit a reserve |
| Hosting region or service is not available as hoped | Low | Medium | Confirm in week 1, keep the code portable |
| A data protection issue after launch | Low | High | POPIA plan, attorney review, minimal data, breach plan |
| The demo code is weaker than the README suggests | Medium | Medium | Phase 1 audit, and we are ready to rebuild a module rather than patch it |
| Students do not submit weekly | Medium | High | Reminders, short matters, a pilot survey to find out why |
| A fake or invalid proof of payment gets provisional access | Medium | Medium | Provisional only, clean scan first, reused file flags, 24 hour review, withdraw access and log it |
| Marking cost is higher than the plan price | High | High | Decide the marking model before pricing is final, using the table in section 17 and the pilot review times |
| Payments are not verified within the promised 24 hours | Medium | Medium | Queue alerts after 24 hours, two named administrators, and a clear message to the member when a delay happens |

### Assumptions

- This plan was written from the README only. The code has not been read yet.
- One developer working about five days a week for 12 weeks.
- Public registration with paid membership, around 100 members and 3 to 5 markers for the pilot.
- Marker rate of R150 an hour and about 10 minutes per review, both to be tested.
- No AI marking, no file uploads for task answers and no payment gateway in the MVP. Payment is manual EFT, checked by an administrator.
- Hosting in a South African region is possible for the services we need.

### Open questions

- [ ] Are R699 for 12 months and R449 for 6 months the final prices, do they include VAT, and does the pilot charge anything?
- [ ] Who are the first 3 to 5 markers, and what rate and weekly hours are agreed?
- [ ] Who is the Information Officer for the pilot?
- [ ] Which cloud region and provider do we confirm in week 1?
- [ ] Is a Word or PDF upload needed for the pilot, or is typed work enough?
- [ ] Is the CCMA scenario the right first matter, or should the sample task be another area?
- [ ] Should markers see student names after publishing, or never?
- [ ] Who reviews the privacy notice and terms, and by when?
- [ ] What is the pilot start date, so we can work back from it?

* [ ] Model answers: the business plan releases them after a student submits, the design boards after the mark is published. Which one is right?
* [ ] Is every submission marked by hand, given that the plan prices do not cover that at 52 tasks a year?
* [ ] Refund and cancellation terms for memberships
* [ ] How long are proof of payment files kept?
* [ ] Which bank account and reference format will members use, and who are the two administrators who verify payments?
* [ ] Does the 6 month plan include practical tasks for the whole 6 months?
* [ ] When a member's tasks end after 12 months, what exactly stays available while Phases 2 and 3 are not built?

## 20. Sources

Standards and guidance used:

- [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) for Argon2id and scrypt settings
- [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) for principles, type size, target size and spacing
- [Apple HIG, Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode) for dark colour and contrast
- [WCAG 2.2, Contrast Minimum](https://www.w3.org/TR/WCAG22/#contrast-minimum) for contrast ratios
- [taste skill repository](https://github.com/Leonxlnx/taste-skill) for the UI standard you named, read through public mirrors because the repository was not directly reachable
- The apple design skill file you attached, for motion, spring and material rules
- Figma variable and component practice, from a vendor guide rather than official documentation
- [Information Regulator South Africa](https://inforegulator.org.za/) for POPIA guidance and Information Officer registration
- [Azure geographies](https://azure.microsoft.com/en-us/explore/global-infrastructure/geographies/), [Google Cloud locations](https://cloud.google.com/about/locations) and [AWS regions](https://aws.amazon.com/about-aws/global-infrastructure/regional-product-services/) to confirm South African regions

Your own material: the LM Legal Phase 1 developer requirements, the demo README, your coding standards and your AI coding rules.

Business plan: LM Legal business concept and processes (confidential), supplied by you. It defines the registration and payment flow, the roles, the entitlements, the illustrative prices, and Phases 2 and 3.

Note: the page skeleton canvas, LM Legal MVP Page Skeletons, is the visual companion to sections 6 and 7.
