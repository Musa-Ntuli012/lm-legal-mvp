# LM Legal MVP: UI and Screens Specification

Version 1.0, 24 November 2026. Prepared for Musa Ntuli, Kyvrex. Prices are in South African Rand. This document is confidential.

## 1. Purpose, sources and how to read this document

This document describes every screen of the LM Legal MVP so that a designer or developer can build it without asking questions: what is on the screen, exactly where it sits from top to bottom, how big it is, what colour it is in light and in dark mode, and how it changes on a phone, a tablet and a desktop.

It is built from three sources, in this order of authority:

* The two Design canvases, "LM Legal MVP Page Skeletons" (Part 1) and Part 2. Every colour, font, radius, size and layout stated here that comes from a board is exact. These are called the boards.
* The LM Legal business concept and processes document, which adds the public paid sign up, payment and proof of payment, entitlements, and the later phases.
* The MVP requirements and execution plan, which holds the requirement identifiers (AC, PY, TK, BL, ST, SB, MK, MA, PR, AD, CP, NT, LP) that appear as small tags on each screen.

How the sources are marked on each screen:

* **Board:** drawn on a board. Sizes and colours are exact.
* **Board, adapted:** drawn on a board but changed to follow the business plan (for example the landing page now says Join, not Accept your invite).
* **Derived:** no board exists. The screen is built from the same tokens and components, following the rules in sections 7 and 8. It still needs a board before build. Section 18 lists these gaps.

Rules for reading measurements:

* Sizes are in CSS pixels. "44 px" means 44 by 44 or a minimum height of 44, as the sentence says.
* "Token" names such as canvas, raised and brass refer to section 3. A hex value is given the first time on a screen and wherever it matters.
* "Desktop" means 1024 px and wider. "Tablet" means 768 to 1023. "Phone" means under 768. Sizes in section 6.
* The boards draw desktop frames 1000 px wide and phones 390 by 844. Tablet layouts are derived from the rules in section 6 and have no board.
* Every screen is described top to bottom in the order the eye and the screen reader meet it.

## 2. The product model these screens serve

A visitor reads the public pages, registers, verifies an email, creates an order for the 12 month plan (R699.00) or the 6 month plan (R449.00), pays by EFT using a unique reference, and sends proof of payment. These two prices are the illustrative figures from the business plan and are settings, never typed into a screen.

* Proof by upload gives provisional access straight away. The member is told access is provisional and may be withdrawn if the money does not arrive or the document is not valid.
* Proof by email shows a popup and sends an automatic email saying the account will be activated within 24 hours of receipt.
* An administrator checks each payment and verifies it, or rejects it with a reason.
* A member holds two entitlements: platform access and practical tasks. Practical tasks run for the paid period. After that the member keeps the rest of the platform and no longer receives new tasks until they renew.
* Each week every member with practical tasks sees the same matter. They work it through six stages, submit, and a marker scores it against a five criterion rubric out of 20 and publishes the mark with comments.
* Tutorship, events and the career readiness hub are later phases. The MVP shows them only as "Coming soon".

Roles: visitor, student (member), marker, administrator, owner. The owner sees the administrator screens plus settings and data requests.

## 3. Colour system

One accent, brass, used sparingly. Light is ivory paper with navy ink. Dark is navy black with ivory text and a brass primary button. Every text and control pair in the table below is contrast checked in the plan at WCAG 2.2 AA or better.

### 3.1 Core tokens

| Token | Role | Light | Dark |
| --- | --- | --- | --- |
| canvas | Page background | #F7F3EC | #0B1017 |
| raised | Cards, inputs, dialogs, menus | #FDFBF7 | #111823 |
| sunken | Placeholder bars, skeletons, progress track, chart plate, QR plate, sets of wells | #E9E1CD | #172130 |
| text | Headings, body that must be read first | #0B1726 | #ECE7DB |
| textSecondary | Body paragraphs, table cell text, inactive nav | #3E4A5A | #B4B0A4 |
| textMuted | Captions, helper text, tags, column headings | #566170 | #8E8B80 |
| brass | Accent text, eyebrow, progress fill, selected borders, focus ring, large numbers | #7A5A1E | #C8A56A |
| primary | Primary button fill | #14263F | #C8A56A |
| onPrimary | Text and icons on primary | #F7F3EC | #0B1017 |
| controlBorder | Borders of inputs, secondary buttons, option cards, score squares | #8A8577 | #6F7886 |
| hairline | Card borders, dividers, table rules | rgba(11,23,38,0.12) | rgba(236,231,219,0.10) |
| error | Errors, destructive actions, Needs attention | #A32A2A | #F08A8A |
| success | Published, saved, verified, success banners | #1F6B4A | #6CCBA0 |
| warning | Due soon, late, draft, caution banners | #8A5A00 | #E3B35A |
| info | Heads up banners | #1F4E79 | #8FB8E8 |

### 3.2 Derived tokens (not on a board, set by the rules below)

| Token | Use | Light | Dark | Note |
| --- | --- | --- | --- | --- |
| primaryHover | Primary button on hover | #1D3557 | #D8B97F | Contrast with onPrimary is 11.17 in light and 10.14 in dark |
| primaryPressed | Primary button while pressed | #0E1B2E | #B8935A | Derived. Verify in the build contrast test |
| secondaryHoverFill | Secondary button and chip on hover | rgba(11,23,38,0.05) | rgba(236,231,219,0.06) | Fill laid over the parent surface |
| scrim | Behind dialogs and sheets | rgba(11,23,38,0.48) | rgba(0,0,0,0.60) | Derived |
| disabledFill | Disabled button and input fill | sunken | sunken | Text becomes textMuted, border becomes hairline |
| errorFill | Field background in error | none | none | Error shows with a 2 px error border, the message and an icon, never colour alone |

### 3.3 Status colour map

Pills are always an outline in the status colour with the same colour for text, 1 px border, fill none (the page surface shows through).

| Status | Colour token | Where it appears |
| --- | --- | --- |
| Published, Marked, Live, Open, Active, Verified, Saved | success | Marks, task status, member status, payment verified |
| Late, Draft, Due in 4 days, Scheduled warning, Invited, Provisional | warning | Deadlines, unfinished work, provisional access |
| Needs attention, Inactive, Rejected, Overdue soon, Failed, Suspended | error | Failures, rejected payments, paused access |
| New, Awaiting mark, Archived, Scheduled, Resend, Open (marker) | brass | Neutral progress states |
| Heads up | info | Informational banners and notices |

### 3.4 Where brass may appear

Allowed: eyebrow labels, the progress bar fill, the selected border of a choice, the active nav underline or top bar, the focus ring, large score numbers, step number circles, the toggle in the on state, unread dots, the primary button in dark mode, and the chart bars. Not allowed: body text, large filled areas other than the dark primary button, or more than three brass elements in one viewport apart from the dark primary button.

### 3.5 Dark mode conventions

* Depth comes from lighter surfaces (canvas, then raised, then sunken) and hairline edges, not from shadows. The only shadow is on dialogs.
* The primary button turns brass with a near black label.
* Images and illustrations are dimmed by 8 percent (an overlay of canvas at 0.08).
* The 404 numeral, the score numeral and the stat numbers keep their light mode roles but take the dark token values.
* The theme follows the system setting. A manual switch lives in Account and in the public footer. The choice is remembered per device.

## 4. Typography

Font: Geist (weights 400, 500, 600, 700) for text and Geist Mono (weight 500) for tags, receipts, references and codes. Fallback stack: SF Pro Text, system UI, sans serif. Load only the weights used, with font display swap.

| Style | Size and line height | Weight | Tracking | Colour | Use |
| --- | --- | --- | --- | --- | --- |
| Display | 54 / 1.05 | 700 | minus 0.035 em | text | Landing hero headline, desktop only |
| Display phone | 40 / 1.08 | 700 | minus 0.035 em | text | Landing hero headline, phone and tablet |
| H1 | 34 / 1.1 | 700 | minus 0.03 em | text | Page title on member, marker and admin pages |
| H1 workspace | 30 / 1.1 | 700 | minus 0.03 em | text | Matter stage titles, review, builder, schedule, admin tables pages |
| H1 phone | 26 / 1.1 | 700 | minus 0.03 em | text | Page title on phones |
| H2 landing | 28 / 1.15 | 600 | minus 0.025 em | text | Landing section titles |
| H2 | 22 / 1.2 | 600 | minus 0.02 em | text | Section titles inside pages |
| H2 card | 24 / 1.15 | 700 | minus 0.02 em | text | Titles inside auth and state cards |
| H2 compact | 20 / 1.2 | 600 | minus 0.01 em | text | Legal sections, admin sub sections |
| H3 | 17 / 1.3 | 600 | 0 | text | Card titles |
| H3 compact | 16 / 1.3 | 600 | 0 | text | Dense cards, stage cards |
| Body large | 19 / 1.5 | 400 | 0 | textSecondary | Landing hero paragraph |
| Body | 17 / 1.5 | 400 | 0 | textSecondary | Page intro paragraphs |
| Body card | 16 / 1.5 | 400 | 0 | textSecondary | Text inside cards |
| Body dense | 15 / 1.5 | 400 | 0 | textSecondary | Table cells, banners, legal list items, phone body |
| Legal body | 16 / 1.6 | 400 | 0 | textSecondary | Privacy and terms |
| Small | 14 / 1.5 | 400 | 0 | textMuted | Helper text, captions, timestamps |
| Caption | 13 / 1.4 | 600 | 0 | textMuted | Table column headings, pill text |
| Label | 14 / 1.4 | 600 | 0 | textSecondary | Field labels (13 in dense forms) |
| Button | 16 / 1 | 600 | 0 | onPrimary or text | Buttons (15 on landing header and phone nav buttons, 14 on table row buttons) |
| Eyebrow | 13 / 1.2 | Geist Mono 500 | plus 0.04 em, uppercase | brass | Small label above a title |
| Tag | 12 / 1.2 | Geist Mono 500 | 0 | textMuted | Requirement ids, references, receipts |
| Mono body | 13 / 1.4 | Geist Mono 500 | 0 | textSecondary | Audit log times and references |
| Stat | 40 / 1 | 700 | minus 0.03 em | text | Dashboard and admin figures (30 on phone) |
| Score | 64 / 1 | 700 | minus 0.04 em | brass | Feedback total, 404 numeral. The "/ 20" part is 28, textMuted |
| Score inline | 28 / 1 | 700 | 0 | brass | Marker review running total |
| Code box | 20 / 1 | Geist Mono 600 | 0 | text | One character boxes |

Rules: sentence case everywhere. Text never goes below 12 px. Paragraph line length is 60 to 75 characters. Numbers in tables use tabular figures. Money is "R699.00" in tables and cards, with a thin space as the thousands separator ("R1 300.00"). Dates read "Fri 13 Nov, 17:00" with "SAST" only on deadlines where there is room. The words "per month" are never used for the memberships, which are priced for 12 or 6 months.

## 5. Spacing, grid, radius, borders and elevation

Spacing scale (px): 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 28, 32, 40, 48, 56, 64.

| Item | Value |
| --- | --- |
| Page side padding | 32 on desktop and tablet member pages, 48 on the landing page, 16 on phones |
| Page top padding below the nav | 40 (32 on workspace, builder and admin tables pages, 20 on phones) |
| Gap between stacked blocks on a page | 22 (24 on the dashboard, 18 on workspace pages, 14 on phones) |
| Card padding | 24 default, 20 dense or workspace, 28 auth and state cards, 32 large state cards, 14 to 16 on phones, 8 vertical by 24 horizontal for table cards |
| Gap inside a card | 12 (14 in forms, 10 in dense cards) |
| Gap between buttons in a row | 12 (16 on the dashboard actions) |
| Form field stack | 6 between label and input, 14 between fields |
| Table row | 52 to 64 minimum height, 1 px hairline top rule, header row 44 |

Radius: controls and inputs 12, cards 16, dialogs 20, toasts 14, decision cards 14, option cards 12, score squares 10 on desktop and 12 on the review panel, code boxes 10, pills and filter chips 99, progress bars 4 (6 on stage cards), chart bars 6 on the top corners, phone frame (illustration only) 36.

Borders: cards 1 px hairline. Inputs and secondary buttons 1 px controlBorder. Selected option, selected filter, selected tab, current block: 2 px brass. Destructive button: 1 px error. Dashed 1 px controlBorder for block palette items and the "coming next" card.

Elevation: none for cards. Dialogs: shadow 0 12 px 40 px rgba(0,0,0,0.18), plus the hairline. Sheets on phones: same shadow upward. Toasts: no shadow, filled with primary.

Grid: member pages are a single column with side padding, stacked cards, and two or three card rows built with equal flex columns and a 20 px gap. Content is centred and capped at a 1120 px inner width on screens wider than 1280.

## 6. Devices, breakpoints and how layouts change

| Class | Width range | Reference devices | Frame used in this document |
| --- | --- | --- | --- |
| Small phone | 320 to 389 | iPhone SE (375 by 667), small Android (360 by 740) | Content must work down to 320 |
| Phone | 390 to 767 | iPhone 15 (390 by 844), iPhone Pro Max (430 by 932), most Android | The board frame is 390 by 844 |
| Tablet portrait | 768 to 1023 | iPad Mini (744 or 768 by 1024), iPad (810 or 820 by 1180) | Derived |
| Tablet landscape and small laptop | 1024 to 1279 | iPad landscape (1024 by 768, 1180 by 820), 1280 by 720 laptops | Same as desktop, tighter |
| Desktop | 1280 to 1599 | 1366 by 768, 1440 by 900 | The board frame is 1000 px wide, the real page fills the window |
| Wide desktop | 1600 and up | 1920 by 1080 | Content capped at 1120 inner width, canvas colour fills the sides |

Rules that move layouts between devices:

* Mobile first: the phone layout is the base and wider layouts add columns.
* Navigation: desktop and tablet use the top bar (64 px). Phones use a 56 px top bar with the page title and initials, plus a 56 px bottom tab bar for signed in areas. Public pages use a menu button that opens a full height sheet.
* Tables: on desktop and tablet they are tables with a header row. On phones each row becomes a stacked card (title line, one value line, one status pill, one action) with a 12 px gap between cards. Columns never scroll sideways, except the audit log which gives each entry a two line card.
* Side panels (matter stage list, builder palette and inspector, review score panel) become: a horizontal stage strip on top of the page on tablet, and a stepper sheet plus a sticky action bar on phones. The inspector becomes a bottom sheet.
* Two and three column card rows: three columns on desktop, two on tablet, one on phones.
* Sticky action bars on phones: 72 px high with 16 px padding, hairline top border, canvas background, safe area inset added below. They hold the primary action only, or the primary and one secondary side by side.
* Touch targets are 44 by 44 minimum on every device, 48 high for primary buttons on phones.
* Text scales to 200 percent without clipping. At that size layouts fall back to the phone layout.
* Orientation: phone landscape (under 768 wide, under 500 high) hides the bottom tab bar and shows the top bar only. Content scrolls.
* Safe areas: top bars add the top inset, bottom bars add the bottom inset.
* Hover exists only where a pointer exists. Nothing depends on hover.

## 7. Shells and layout recipes

Screens refer to these by code.

### R1 Public header

* Height 64 on desktop and tablet, 56 on phones. Background canvas. A 1 px hairline rule at the bottom. Padding 0 32 (0 16 on phones).
* Left: wordmark "LM Legal", 18 px 700, minus 0.02 em tracking, text colour, 44 px high link to the landing page.
* Desktop and tablet: after the wordmark a flexible gap, then links 15 px textSecondary each 44 px high (How it works, Pricing, Privacy), a 24 px gap between them, then the Sign in secondary button (44 high, 18 px side padding, 15 px label) and the Join now primary button (44 high, 18 px side padding, 15 px label), 12 px apart. On tablet the Privacy link moves to the footer.
* Phone: right side holds a 44 by 44 menu button. It opens a full height sheet (raised surface, 16 px padding) with the links stacked as 56 px rows, then Sign in (secondary, 48 high, full width) and Join now (primary, 48 high, full width) at the bottom of the sheet above the safe area, and a theme switch row.
* The header is sticky on the landing and pricing pages and not sticky elsewhere.

### R2 Member shell

* Desktop and tablet top bar: height 64, canvas background, 1 px hairline rule below, padding 0 32. Left to right: wordmark (18 px 700, 12 px right margin), links Dashboard, Matters, Progress, Notifications (15 px textSecondary, 44 px high, 20 px gap). The active link is text colour, weight 600, with a 2 px brass inset line along its bottom edge. Right: avatar circle 36 by 36, sunken fill, 1 px hairline, initials 13 px 600 text colour, pushed right with automatic left margin. It opens the account menu (Account and data, Theme, Sign out).
* Phone top bar: height 56, padding 0 16, wordmark or page title on the left at 17 px 700, initials at 14 px textMuted on the right, 1 px hairline rule below.
* Phone bottom tab bar: four equal tabs Home, Matters, Progress, Alerts, each 56 high, label 13 px textSecondary. The active tab is text colour, weight 600, with a 2 px brass inset line along its top edge. Canvas background, 1 px hairline rule above, bottom safe area added.
* Provisional banner: while an entitlement is provisional, a warning banner sits directly under the top bar on every member screen (see 8.9).

### R3 Marker shell

* Same as R2 with links Queue and Calibration and initials such as TM. Phone bottom tabs: Queue, Calibration.

### R4 Administrator shell

* Same as R2 with links Overview, Tasks, Payments, Users, Audit and initials such as AD. Phone bottom tabs: Overview, Tasks, Payments, Users, Audit, five equal tabs of 78 px at 390 width. The boards show four tabs, and Payments is the added fifth (derived).
* The administrator top bar shows a count badge on Payments when proofs are waiting: 20 px circle, warning border, 12 px Geist Mono text.

### R5 Centred card page

* Used for auth, state and short flow screens. Public header above (R1) or the member shell. Page canvas. The card is centred horizontally, top margin 64 below the header on desktop, 40 on tablet, 24 on phones, card width 480 on desktop and tablet, full width minus 32 on phones. Card: raised surface, 1 px hairline, radius 16, padding 28 (24 on phones), vertical gap 14, left aligned content. Below the card, 16 px gap and a requirement tag line in Tag style is not shown to users in production, only on the boards.

### R6 Two column form page

* Used for registration and payment. Desktop: the main form card on the left, 60 percent of the inner width, and a sticky summary card on the right, 40 percent, with a 24 px gap, aligned to the top, sticky 88 px below the viewport top. Tablet: the same two columns at 62 and 38 percent with a 20 px gap and a 24 px side padding. Phone: one column, summary card first (collapsed to a one line bar that expands) then the form card.

### R7 Content page with table of contents

* Used for privacy and terms. Desktop: contents column 220 wide on the left, 32 px gap, document column filling the rest up to 680 for text. Tablet: contents column hidden and replaced by a 44 high "Jump to section" menu button above the document. Phone: the same menu button, full width.

### R8 Stage workspace

* Used for the matter stages. Desktop: a 230 wide left column (stage list), 24 px gap, main column. Tablet: the stage list becomes a horizontal strip across the top of the main column. Phone: a stage header bar (stage name and "3 of 6") above content and a sticky action bar below.

### R9 Two panel review

* Used for the marker review. Desktop: left work column filling the width, right score column 360 wide, 24 px gap. Tablet: the score column becomes a bottom drawer 360 high that expands to full height. Phone: stacked cards and a sticky total and publish bar.

### R10 Builder three panel

* Used for the task builder. Desktop: palette 200, canvas column filling the width, inspector 240, 24 px gaps. Tablet: palette collapses into an "Add block" button that opens a menu, the inspector opens as a right drawer 320 wide. Phone: palette and inspector are bottom sheets, canvas is a single column.

## 8. Component specifications

Sizes and colours below apply on every screen. Screens only say what they change.

### 8.1 Buttons

* Primary: minimum height 44 (48 on landing hero, on phones and on payment actions), side padding 20 (24 on the landing hero), radius 12, fill primary, label onPrimary 16 px 600, no border. Hover primaryHover, pressed primaryPressed, focus ring 2 px brass with 2 px offset, disabled disabledFill with textMuted label. A working state keeps the width and replaces the label with a 18 px spinner and the word "Working".
* Secondary: same size, transparent fill, 1 px controlBorder, label text 16 px 600. Hover secondaryHoverFill.
* Small secondary (table rows, filters): minimum height 44, side padding 16, label 14 px 600.
* Destructive: transparent fill, 1 px error border, label error colour 16 px 600. Confirmation always in a dialog.
* Icon button: 44 by 44, radius 12, 24 px icon, stroke 1.6.
* Link: textSecondary, underline, 44 px high hit area. In running text, brass is not used for links, the underline is.
* Full width on phones when it is the only action in its row.

### 8.2 Fields

* Label above, 14 px 600 textSecondary, 6 px gap to the input. Optional fields say "optional" in textMuted after the label.
* Input: minimum height 44, radius 12, 1 px controlBorder, fill raised, padding 0 14, text 16 px 400 text colour (16 prevents zoom on iPhone). Placeholder textMuted.
* Focus: 2 px brass ring with 2 px offset and the border stays controlBorder.
* Error: 2 px error border, an error icon 16 px at the start of the message, message 14 px error colour below the field, never colour alone. A summary banner at the top of the form lists the errors as links.
* Helper text: 14 px textMuted below the field.
* Password: show toggle as a 44 by 44 icon button inside the right end. Strength meter 6 px high, track sunken, fill success, with the sentence "Strong. Not found in known leaks." in success 14 px.
* Select and searchable select: same as input with a 20 px chevron. The list is a raised menu, radius 12, hairline, shadow as dialog, rows 44 high, selected row has a 2 px brass left bar.
* Checkbox: 22 by 22, radius 6, 1.5 px controlBorder, checked state fill success is not used for consent boxes: consent boxes check with primary fill and onPrimary tick. Row minimum height 44 with a 12 px gap to the label.
* Radio option card: minimum height 48, radius 12, 1 px controlBorder, raised, padding 0 14, a 20 px radio circle at the left (1.5 px controlBorder, selected shows a 6 px brass ring) and 15 px label text. Selected: 2 px brass border.
* Toggle: 52 by 32, radius 99, on fill brass with a 24 px canvas coloured knob at the right 4 px inset, off fill sunken with 1 px controlBorder and a controlBorder knob at the left.
* Segmented digit boxes (codes): each 44 by 52, radius 10, 1 px controlBorder, raised, Geist Mono 20 px 600, 8 px gaps.
* Score squares: 44 by 44, radius 12 (40 by 40 radius 10 in calibration), 1 px controlBorder, number 15 px textSecondary. Selected: fill primary, label onPrimary weight 600, border primary.
* Dropzone: raised, 2 px dashed controlBorder, radius 16, padding 24, centred icon 24, text "Drop your file here or choose a file", small text for rules. Hover and drag over: border brass.
* Text area and rich editor: minimum height 80 (250 for the memo), radius 12, 1 px controlBorder, raised, padding 12 to 16.

### 8.3 Cards

* Raised, 1 px hairline, radius 16, padding per section 5. Card title H3. A card can hold a pill at its top left (aligned to the start, never stretched).
* Table card: padding 8 24, rows with 1 px hairline top rules, first row without a rule.
* Dashed card: 1 px dashed hairline, raised, used for "opens Monday" notices.
* Card as link: the whole card is clickable only when it has a single action, with the action shown as a visible button anyway.

### 8.4 Pills

* 13 px 600, padding 4 10, radius 99, 1 px border in the status colour, text in the same colour, no fill. Align to the start in a column layout.
* A pill always carries words, never colour alone.

### 8.5 Filter chips

* Minimum height 44, side padding 16, radius 99, 1 px controlBorder, label 15 px textSecondary. Selected: 2 px brass border, label text colour, weight 600. A count after the label ("Waiting 6") is part of the label.

### 8.6 Tabs

* Same shape as filter chips with 14 px labels, 6 px gap. Used in the builder and the document viewer.

### 8.7 Progress

* Bar: 8 px high (6 on stage cards), radius 4, track sunken, fill brass, with the sentence "Step 3 of 6: questions" below in 14 px textMuted. Values are announced to screen readers.
* Stepper (stages): see R8. Each stage row is 44 minimum high, radius 12, padding 0 14, a 20 px circle with the stage number (11 px). Done: success fill with a canvas coloured number. Current: raised fill, 1 px hairline, label text weight 600. Upcoming: 1 px controlBorder circle, textSecondary label.

### 8.8 Tables

* Header row 44, Caption style, textMuted, no rule above. Rows 52 to 64 minimum, 15 px textSecondary, the main cell in text colour weight 600. Pills sit in a status column of 70 to 130. Action buttons at the right edge, 90 wide. Zebra stripes are not used.

### 8.9 Banners

* Layout: radius 12, 1 px border in the status colour, fill raised, padding 14 16, gap 12, an icon 20 at the start, text 15 px (14 px in dense forms) in text colour with the first words in bold status colour ("Heads up.", "Saved.", "Due soon.", "Not saved."). Status colours: info, success, warning, error.
* Full width banners (provisional, offline) sit between the top bar and the page, radius 0, no side borders, 1 px status border top and bottom, same fill, same text.
* Dismiss: only informational banners can be dismissed, with a 44 by 44 close button at the end.

### 8.10 Dialogs and sheets

* Dialog: raised, 1 px hairline, radius 20, padding 28, gap 14, width 480 (560 for the payment popup), centred on the scrim, shadow per section 5. Title H3 17 px 600 text. Body 16 px textSecondary. Actions in a row at the bottom, right aligned on desktop, 12 px gap, secondary first and primary last. On phones the dialog becomes a bottom sheet: full width, radius 20 on the top corners, padding 24 and the bottom safe area, buttons stacked and full width with the primary first.
* Focus is trapped, Escape closes, the first control is focused, focus returns to the trigger.

### 8.11 Toasts

* Fill primary, label onPrimary 15 px 500, padding 14 18, radius 14, left aligned. Desktop: bottom left of the viewport, 24 px from the edges. Phones: above the bottom tab bar, 16 px from the sides, full width. Auto dismiss after 6 seconds, paused on hover or focus. Announced politely.

### 8.12 Loading

* Skeleton: sunken bars 12 high, radius 6, shaped like the final content (cards keep their padding and radius). A slow 1.4 second shimmer, a static fill under reduced motion. Buttons show the working state.

### 8.13 Empty and error states

* Card, centred or left aligned per section 7, a 56 circle icon holder (1 px brass border, 24 px icon in brass, stroke 1.6, error colour for errors), H2 card title, a 16 px sentence, at most two buttons, and a requirement tag on the boards only. Large state cards use minimum height 380 and padding 32.

### 8.13b Chips for documents

* Document tab pills: minimum height 44, radius 99, side padding 14, 14 px label, selected 2 px brass border.

### 8.14 Avatars and badges

* Avatar 36 circle, sunken fill, hairline, 13 px 600 initials. Count badge 20 circle with 12 px Geist Mono and a warning border.

### 8.15 Icons

* 24 by 24 grid, stroke 1.6, round caps and joins, currentColor. Success tick stroke 2.2 inside a 56 circle with a 1.5 px success border. Icons never carry meaning alone.

### 8.16 Chart

* Bar chart in a sunken plate 160 high, radius 12, padding 16, bars flex 1 with 14 gaps, fill brass, radius 6 on the top corners. A future week shows at 8 percent height and 0.4 opacity. The chart has a text alternative and a caption line below.

## 9. States, feedback, motion and accessibility

* Every screen has loading (skeleton), empty, error and success states. Errors say what happened, what it means and what to do, with a reference such as "Reference a1b2c3d4" in Tag style.
* Every screen handles: sign in required (401, re authenticate in place with a sheet), no access (403 card), not found (404), too many requests (429, calm message with a countdown) and offline (a full width warning banner "You are offline. Your work is kept on this device." with a Try again button).
* Autosave pill (workspace): "Saving", "Saved 14:02" (success pill), "Not saved" (error pill with a Retry link).
* Dates and money follow section 4. Time zone is South African time and is stated on schedules.
* Motion: springs are interruptible. Hover and press changes take 120 ms. Dialogs and sheets enter in 240 ms with an ease out and a 8 px rise. Page changes use a 160 ms cross fade. Reduced motion replaces all movement with a cross fade or no change.
* Focus: the visible ring is 2 px brass with 2 px offset on every interactive element. Focus moves to the page H1 after navigation. A skip link "Skip to content" is the first tab stop and appears at the top left on focus.
* Screen readers: one H1 per page, landmarks (banner, navigation, main, contentinfo), form errors tied to fields, status messages in polite live regions, dialogs labelled by their titles.
* Colour never carries meaning alone: every status has words and often an icon.
* Contrast: all text pairs meet WCAG 2.2 AA. Large numerals meet 3 to 1. Controls meet 3 to 1 against their surface.
* Keyboard: every control reachable in a logical order. Shortcuts are optional and listed in a help panel.

## 10. Screen index

Groups: P public, M payment and onboarding, S member app, K marker, A administrator, E emails, O overlays.

| ID | Screen | Route | Source |
| --- | --- | --- | --- |
| P01 | Landing page | / | Board, adapted |
| P02 | Pricing | /pricing | Derived |
| P03 | Registration | /register | Derived |
| P04 | Check your email | /register/sent | Board, adapted |
| P05 | Verify email | /verify/:token | Derived |
| P06 | Sign in | /signin | Board |
| P07 | Staff two step code | /signin/code | Derived |
| P08 | Forgot password | /forgot | Board |
| P09 | Reset password | /reset/:token | Derived |
| P10 | Privacy notice | /privacy | Board |
| P11 | Terms of use | /terms | Board, adapted |
| P12 | Cookie and storage note | /cookies | Derived |
| P13 | Contact | /contact | Derived |
| P14 | Not found | /404 | Board |
| P15 | Something went wrong | error boundary | Board |
| P16 | Session expired | /signin?expired | Board |
| P17 | Sign in paused | /signin?locked | Board |
| P18 | Accept staff invite | /invite/:token | Board, adapted |
| M01 | Payment and proof | /app/payment/:orderId | Derived |
| M02 | Proof received | /app/payment/:orderId/done | Derived |
| M03 | Waiting for activation | /app/payment/:orderId/pending | Derived |
| M04 | Payment needs attention | /app/payment/:orderId/issue | Derived |
| M05 | Membership not active | /app/membership | Board, adapted |
| S01 | Dashboard | /app | Board |
| S02 | Matters list | /app/matters | Board |
| S03 | Matter stage 1, Brief | /app/matters/:id | Board |
| S04 | Matter stage 2, Documents | /app/matters/:id/documents | Board |
| S05 | Matter stage 3, Questions | /app/matters/:id/questions | Board |
| S06 | Matter stage 4, Decision | /app/matters/:id/decision | Board |
| S07 | Matter stage 5, Draft memo | /app/matters/:id/memo | Board |
| S08 | Matter stage 6, Submit | /app/matters/:id/submit | Board |
| S09 | Submitted receipt | /app/matters/:id/done | Board |
| S10 | Feedback | /app/matters/:id/feedback | Board |
| S11 | Progress and portfolio | /app/progress | Board |
| S12 | Notifications and email preferences | /app/notifications | Board |
| S13 | Account and your data | /app/account | Board |
| S14 | Change password | /app/account/password | Board |
| S15 | Download your data | /app/account/export | Board |
| S16 | Delete my account | /app/account/delete | Board |
| S17 | No matter this week | /app (empty) | Board |
| S18 | Tasks ended, renew | /app (lapsed tasks) | Derived |
| K01 | Marking queue | /marker | Board |
| K02 | Review | /marker/review/:id | Board |
| K03 | Calibration, handover and reassign | /marker/calibration | Board |
| K04 | Mobile review | /marker/review/:id | Board |
| A01 | Overview | /admin | Board |
| A02 | Tasks list | /admin/tasks | Board |
| A03 | Task builder, blocks | /admin/tasks/:id | Board |
| A04 | Rubric editor | /admin/tasks/:id/rubric | Board |
| A05 | Model answer editor | /admin/tasks/:id/model | Board |
| A06 | Release schedule | /admin/tasks/:id/schedule | Board |
| A07 | Student preview mode | /admin/tasks/:id/preview | Board |
| A08 | Cohorts | /admin/cohorts | Board |
| A09 | Members and invites | /admin/users | Board, adapted |
| A10 | Audit log | /admin/audit | Board |
| A11 | Payments queue | /admin/payments | Derived |
| A12 | Payment detail | /admin/payments/:id | Derived |
| A13 | Plans, prices and banking details | /admin/settings | Derived |
| A14 | Two factor setup | /admin/security | Board |
| A15 | Data requests | /admin/privacy | Derived |
| E01 to E12 | Emails | not applicable | Board and derived |
| O01 to O08 | Overlays and shared states | not applicable | Board and derived |

## 11. Public screens

### P01 Landing page
* Route `/`. Visible to everyone, signed in or not (a signed in member sees the same page with "Go to dashboard" in the header in place of Sign in and Join now). Source: Board (Landing), adapted to the business plan. Tags: AC1, PY1, PY2, LP1, CP1.

**Intention.** In ten seconds a law student understands what LM Legal is, believes it is a credible practice, and starts joining. It should feel like a proper firm, not a start up, and it must never promise a job or a result. Success is a click on "Join LM Legal". The page also tells the truth about phases: only the weekly practical work is live, Tutorship and the Career Readiness Hub are marked "Coming soon".

**Desktop, 1024 px and wider.** Layout is R1 public header, then one column of sections inside a 1120 px inner width (centred above 1280, canvas colour filling the sides).
1. Skip link "Skip to content", first tab stop, top left on focus.
2. R1 public header, sticky, 64 px high, canvas, 1 px hairline rule below, padding 0 32. Wordmark "LM Legal" 18 px 700 on the left. Flexible gap. Links "How it works" (scrolls to section 8), "Pricing" (goes to /pricing), "Privacy", each 15 px textSecondary, 44 px high, 24 px apart. Then "Sign in" secondary (44 high, 18 px padding, 15 px label) and "Join now" primary (44 high, same size), 12 px apart. The board header shows only a Sign in button and the links "How it works", "For students", "Privacy"; "For students" is dropped and Pricing and Join now are added.
3. Main starts 64 px below the header with padding 64 48 (the board padding) and a 56 px gap between sections.
4. Hero text block, left aligned, maximum width 720, 24 px gap between its lines. Eyebrow "Practical legal training" in Eyebrow style, brass (#7A5A1E light, #C8A56A dark). Headline H1 in Display style (54 / 1.05, 700, minus 0.035 em, text): "Practise the work before you do the work." Paragraph in Body large (19 / 1.5, textSecondary, about 60 characters per line): "Real matters, a weekly deadline and a marker who tells you what to fix. Built for South African law graduates." Row of two buttons, 16 px apart, each 48 high with 24 px side padding: primary "Join LM Legal" (goes to /register) and secondary "See how it works" (scrolls to section 8, moves focus to its heading). Under the buttons a Small line in textMuted: "12 months or 6 months. Pay by EFT. Weekly tasks for the paid period." The board's "Hero image or short product loop goes below" tag is not shown to users.
5. Preview media area, full inner width, height 320, radius 16, 1 px hairline, sunken fill (#E9E1CD light, #172130 dark). It holds a product preview built from real components: a matter card on the left and a feedback card (score "16 / 20", brass numeral) overlapping it on the right, all text in Small, with the label "Sample, not a real submission" in Tag style at the bottom left. If the image fails, the plain sunken plate remains with the centred text "Product preview" in 14 px textMuted (the board placeholder reads "Product screenshot placeholder"). Alt text describes the two cards in one sentence.
6. Section "How a week works". H2 landing (28 / 1.15, 600) "How a week works", 20 px gap to a row of four equal cards, 16 px gaps.
7. Four step cards, each flex 1 (about 247 px at 1120), raised, 1 px hairline, radius 16, padding 24, gap 12. Top: a 36 px circle with a 1 px brass border, brass numeral 600. Then H3 (17 px 600), then one Body card line (16 px, textSecondary, two lines at most). 1 "Read the brief" "A new matter opens every Monday at 08:00 SAST." 2 "Work the matter" "Go through six short stages at your own pace." 3 "Submit by Friday" "Send your memo before the deadline. Late work is flagged, not hidden." 4 "Get marked feedback" "A marker scores you out of 20 and writes comments."
8. Three value cards in one row, equal, 16 px gaps, same card style, padding 24. H3 plus a Small (15 px) textMuted line. "Marked by practising people" "Rubric based scoring and written comments on every submission." "Your record, kept for you" "Every submission and mark builds a portfolio you can export." "Your data, handled properly" "Built to POPIA. Hosted in South Africa where possible."
9. Section "Three phases", H2 landing "What LM Legal is growing into", 20 px gap, three equal cards. Phase 1 "Practical experience", a pill "Live" in success outline, one line "Weekly practical tasks, marked against a rubric." Phase 2 "Tutorship", pill "Coming soon" (brass outline, 13 px 600), one line "Learn from fellow members." Phase 3 "Career Readiness Hub", pill "Coming soon", one line "Career guidance, current affairs and opportunities." Coming soon cards use a 1 px dashed hairline border and have no buttons, so nothing looks clickable. Each card has a 24 px icon (stroke 1.6, brass) above the title.
10. Membership card (full width, flex none, raised, hairline, radius 16, padding 24). Left: H2 landing "Membership" and Small "Two ways to join, priced in rand. Pay by EFT and send proof." Middle: the pricing summary, two plan blocks side by side, 16 px apart, each a sunken well (radius 12, padding 16) with the plan name in H3 ("12 months", "6 months"), the price in Stat style 40 / 1 700 text ("R699.00", "R449.00"), and Small "once off for 12 months" / "once off for 6 months". Values and names come from settings and are never typed in. Right: primary "Join LM Legal" (48 high, 24 padding) and below it a link "See full pricing" (textSecondary, underline, 44 high). Below the plans a Small line: "Prices include VAT" or "Prices exclude VAT", shown only when the setting exists. This replaces the board's "[YOUR PRICE] per month, in rand, cancel any time" and "Request an invite" button.
11. Footer, 24 px 48 padding, 1 px hairline top rule, a row with 24 px gaps, Small textMuted: left "LM Legal, Pretoria" and "[COMPANY NAME]" (flex 1), then links "Privacy", "Terms", "Cookies", "Contact" (each 44 high), then a theme switch (system, light, dark) as a 3 option segmented control, 44 high.

**Tablet, 768 to 1023 px.**
1. Skip link as desktop.
2. R1 header 64 px, padding 0 32. The Privacy link moves to the footer. Remaining: wordmark, links "How it works" and "Pricing", "Sign in" secondary, "Join now" primary.
3. Main padding 48 32, gap 48 between sections.
4. Hero text block full width, headline in Display phone style (40 / 1.08), paragraph Body large, buttons 48 high side by side, 16 px apart.
5. Preview media area height 260, same content, the feedback card sits below and to the right.
6. "How a week works" heading, then the four cards in a 2 by 2 grid, 16 px gaps, each about 346 px wide at 768.
7. Value cards in a 2 column grid (the third card spans both columns, full width).
8. Phase cards in one row of three at 768 (each about 220 px) with Small text, or two plus one if the title wraps beyond two lines.
9. Membership card stacks: title and text on top, plans side by side below, the Join button full width at the bottom, 48 high.
10. Footer links wrap in one row, theme switch on its own row at the end.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. R1 header 56 px, padding 0 16: wordmark left, 44 by 44 menu button right. The menu opens a full height raised sheet (16 px padding): links How it works, Pricing, Privacy, Terms and Contact as 56 px rows, then at the bottom above the safe area "Sign in" (secondary, 48 high, full width), "Join now" (primary, 48 high, full width) and a theme switch row.
2. Content padding 16, top 20, gap 14 to 32 between sections (hero 24).
3. Eyebrow, then headline in Display phone (40 / 1.08), then paragraph in 17 px, then the two buttons stacked, full width, 48 high, 12 px apart, primary first.
4. Preview media area full width, height 200, radius 16, one card only (the feedback card) so the text stays at 14 px or larger.
5. "How a week works" with four cards stacked, 12 px apart, padding 16, the number circle at the left of the title in one row.
6. Value cards stacked, padding 16.
7. Phase cards stacked, the Coming soon pill aligned to the start at the top of each card.
8. Membership card padding 16: title, then the two plan blocks stacked full width (each 12 px gap), then "Join LM Legal" full width 48 high, then the link.
9. Footer stacked: company line, links in a two column grid of 44 px rows, theme switch full width.
10. After the hero buttons scroll off screen, a sticky bar appears at the bottom: 72 px high, 16 px padding, canvas, hairline top rule, safe area added, holding one full width primary "Join LM Legal". It hides again when the membership card is on screen. Content gets 72 px bottom padding so nothing hides behind it.
11. At 320 the display headline drops to 34 px, plan blocks and buttons stay full width, nothing scrolls sideways.

**States.**
* Default: static page, prerendered, with meta title and description and a share image.
* Loading pricing: the two plan blocks show sunken skeleton bars (a 12 px bar for the name, a 40 px bar for the price) with the 1.4 second shimmer, or a static fill under reduced motion. The rest of the page is already visible.
* Pricing error or no settings: the plan area is replaced by the line "Pricing is being updated. Please check back shortly." in Body card, with a "Try again" secondary small button. The Join button still works.
* Signed in: header shows "Go to dashboard" primary and avatar menu, hero primary button becomes "Go to dashboard" and the membership card keeps its plans only if the member has no active membership.
* Offline: full width warning banner "You are offline. Your work is kept on this device." with "Try again"; the page itself still reads from cache.
* Image failed: plain sunken plate and text, no broken icon.

**Behaviour and copy.**
* "Join LM Legal" appears at least three times (hero, membership card, phone sticky bar) and always goes to /register, carrying the plan only when a plan block was chosen.
* "See how it works" scrolls smoothly to "How a week works" (instant under reduced motion) and moves focus to that heading.
* One H1 only (the headline). Landmarks: banner, main, contentinfo. Sections are labelled by their H2.
* The header stays sticky. Anchor jumps leave 80 px of space under it so headings are not hidden.
* No guaranteed outcome language anywhere, no employer logos, no testimonials until real ones exist.
* Key copy: "Join LM Legal", "See how it works", "Coming soon", "Pricing is being updated. Please check back shortly."
* The pricing numbers are read from the plans setting (name, price in rand, months, VAT flag), formatted "R699.00".

**Dark theme.**
* Canvas #0B1017, cards #111823, sunken preview plate #172130, hairlines rgba(236,231,219,0.10). Primary buttons are brass #C8A56A with an onPrimary label #0B1017 (hover #D8B97F). The preview image carries an 8 percent canvas overlay. Eyebrow and step numerals use #C8A56A. Brass appears no more than three times in the first viewport apart from the primary button: eyebrow, step circles (below the fold), nothing else. No shadows.

**Board notes.** Matches Landing. Overruled by the business plan: "Accept your invite" becomes "Join LM Legal"; "Request an invite" becomes "Join LM Legal"; "[YOUR PRICE] per month, cancel any time" becomes the two plans from settings with no "per month"; the header gains Pricing and Join now; a three phase section is added with Tutorship and Career Readiness Hub marked Coming soon. The board has no phase section, no pricing blocks and no phone frame, so those need a board. The two claims "Marked by practising people" and "Hosted in South Africa where possible" must be confirmed as true before launch.

### P02 Pricing
* Route `/pricing`. Visible to everyone. Source: Derived (earlier intent S03 in m1). Tags: PY1, PY2, PY3, AC1.

**Intention.** Make the choice and the payment method clear so nobody is surprised later. The visitor should feel the prices are straight, understand that payment is by EFT with proof, and leave with a plan chosen and no open questions. Success is a click on "Choose this plan".

**Desktop, 1024 px and wider.**
1. R1 public header, sticky, with the Pricing link in text colour 600 weight and a 2 px brass inset line along its bottom edge.
2. Page content centred, 1120 maximum inner width, padding 48 32, top 40, 22 px gap between blocks.
3. Page header block, 12 px gap: eyebrow "Membership", H1 (34 / 1.1) "Choose how long you want weekly tasks", Body (17 px, textSecondary, 60 to 75 characters) "Both plans give you the same platform. The difference is how long new weekly tasks arrive."
4. Plan row, two equal cards, 20 px gap. Each card: raised, 1 px hairline, radius 16, padding 28, gap 14. Top: plan name H2 (22 / 1.2) "12 months" or "6 months". A "Best value" pill (success outline, 13 px) is shown on one card only and is calculated from the lowest price per month, never typed. Price in Stat style at 40 px 700 text: "R699.00", with Small textMuted "once off for 12 months" beneath. Then a Small line with the price per month equivalent only if the settings flag allows it, written "About R58.25 a month" (the words "per month" are not used for the plan itself). Then an included list, four rows 44 high with a 20 px check icon (stroke 1.6, success) and Body card text: "Weekly practical tasks for the whole period", "Marked feedback on every submission", "Your portfolio and export", "Everything else in the platform, as it is released". Then a primary button "Choose this plan" (48 high, full width of the card).
5. VAT line in Small textMuted under the cards: "Prices include VAT" or "Prices exclude VAT", only when the setting exists.
6. "How payment works" band: H2 (22 / 1.2), then three step cards in a row (equal, 16 px gaps, padding 20, number circle 36 px brass border): 1 "Pay by EFT" "We give you a unique reference. Use it so we can match your payment." 2 "Send your proof" "Upload it for access straight away, or email it." 3 "Get access" "Upload gives provisional access now. Email proof is activated within 24 hours of receipt."
7. Honest notice banner (R banner 8.9, info) under the steps: "Heads up. Access from an upload is provisional. We may withdraw it if the payment does not arrive or the document is not valid."
8. Refund and renewal card (raised, padding 24): H3 "Refunds and renewing" and Body card "[REFUND SUMMARY, written with the attorney.] After your tasks period ends you keep the rest of the platform and can renew for new tasks." with a link "Read the terms" to /terms.
9. Questions block: H2 "Common questions" and an accordion of four to six rows, each 56 high collapsed, radius 12, 1 px hairline, chevron 20 px. Suggested: "How do I pay?", "What is provisional access?", "What happens after my weekly tasks end?", "Can I change plan?", "Which degrees is this for?".
10. Footer as P01.

**Tablet, 768 to 1023 px.**
1. Header 64 px with Pricing link, Privacy in the footer.
2. Padding 40 32. Page header as desktop, H1 at 30 px.
3. Plan cards stay side by side (each about 340 px), padding 24, price at 36 px.
4. Payment steps in a 3 column row at 768 with Small text, or stacked if titles wrap.
5. Banner, refund card and questions full width. Footer as P01 tablet.

**Phone, 360 to 767 px.**
1. Header 56 px with menu sheet.
2. Padding 16, top 20, gap 14. H1 phone 26 / 1.1.
3. Plan cards stacked, 12 px apart, padding 16, the order is 12 months then 6 months, even when the 6 month plan shows as best value. The "Choose this plan" button is full width, 48 high, inside each card.
4. Payment steps stacked, number circle left of the title.
5. Banner full width. Refund card full width. Accordion rows 56 high.
6. No sticky bar here, the buttons are already inside the cards. Footer stacked.
7. At 320 price drops to 34 px and the check list wraps cleanly.

**States.**
* Loading: two card skeletons with the final padding and radius, shimmer 1.4 seconds.
* Error: card replaces the plan row, "Pricing is being updated. Please check back shortly." with "Try again".
* Signed in without a membership: button reads "Choose this plan" and goes straight to order creation, then to payment M01.
* Signed in with an active membership: buttons read "Renew" only inside the last 30 days of the paid period (setting), otherwise the plan cards are shown read only with the line "You already have an active membership."
* Offline: warning banner as in section 9.

**Behaviour and copy.**
* "Choose this plan" goes to /register?plan=12 or /register?plan=6 for visitors. Registration shows a plan chip. Signed in members go to order creation.
* All names, prices, VAT flag and period lengths come from settings. Nothing is typed.
* Accordion: Enter and Space toggle, one open at a time is not required, answers stay in the DOM for search.
* Focus order: header, H1, plan one button, plan two button, steps, accordion, footer.
* Key copy: "Choose this plan", "Best value", "Prices include VAT".

**Dark theme.** Cards #111823 on canvas #0B1017. Primary buttons brass #C8A56A. The "Best value" pill uses success #6CCBA0. Prices stay text colour #ECE7DB. Check icons #6CCBA0.

**Board notes.** No board exists. It reuses the Landing membership card, the card components and the banner. Needs a board for the plan cards, the "Best value" pill and the FAQ.

### P03 Registration
* Route `/register` (optional `?plan=12` or `?plan=6`). Visible to visitors; a signed in member is sent to the dashboard. Source: Derived (earlier intent S04 in m1, updated for the business plan). Tags: AC1, AC3, PY1, CP1, CP4.

**Intention.** Collect only what is needed, quickly and without fear. The person is giving personal details and is about to pay, so the page must feel safe and plain. Success is "Create account" pressed with no errors, followed by the email check.

**Desktop, 1024 px and wider.** Layout R6, two columns inside the 1120 inner width, 24 px gap, aligned to the top.
1. R1 public header (not sticky on this page).
2. Page padding 48 32, top 40. H1 (34 / 1.1) "Join LM Legal" spanning the full width, then a Body line "It takes about two minutes. You pay in the next step." 22 px gap below.
3. Left column, 60 percent: the form card, raised, 1 px hairline, radius 16, padding 28, gap 14 inside, form field stack 14 between fields.
4. Inside the card, top: a plan chip row (a pill, brass outline) "12 months, R699.00" with a "Change" link (44 high). Shown only when a plan is chosen.
5. Error summary banner (hidden until needed), at the top of the form, listing each error as a link.
6. Row of two fields, 14 px apart, each half: "First name" (autocomplete given name) and "Last name" (family name).
7. "Email address", type email, autocomplete email, mobile keyboard email. Helper "We send a confirmation link here."
8. "Degree": four radio option cards in a 2 by 2 grid, 12 px gaps, each 48 high, radius 12, labels "BCom Law", "BA Law", "LLB", "Other". Selected: 2 px brass border.
9. "Year of study": a select, 44 high, options "1st year", "2nd year", "3rd year", "4th year", "Postgraduate".
10. "School or university": a searchable select (combobox), 44 high. Typing filters the list of South African institutions, rows 44 high, the selected row has a 2 px brass left bar. A last row "My school is not listed" turns the field into a free text input. Helper "Start typing the name."
11. "Password": input with a 44 by 44 show toggle inside the right end, autocomplete new password, paste allowed. Helper "At least 12 characters. A phrase works well." Below it the strength meter (6 px, sunken track, success fill) and, when strong, "Strong. Not found in known leaks."
12. Checkbox 1, required, 22 px box: "I am 18 or older".
13. Checkbox 2, required: "I accept the terms of use and the privacy notice" where the two phrases are links that open in a new tab (they say "opens in a new tab" for screen readers).
14. Checkbox 3, optional, unticked, with the word "optional" in textMuted: "Send me news and offers by email. I can stop at any time."
15. Bot check, a privacy friendly challenge widget, 65 px high, full width, with a text alternative and a retry link.
16. Primary button "Create account", full width of the card, 48 high. Beneath it Small "Already a member? Sign in" with "Sign in" as an underlined link.
17. Right column, 40 percent: sticky summary card, 88 px below the viewport top, raised, hairline, radius 16, padding 24, gap 12. Eyebrow "Your plan", plan name H3 (17 px 600), price in Stat style 40 px, Small "once off for 12 months", the included list (three rows with check icons, Body dense), then a sunken well with Small "You pay in the next step by EFT. We never ask for card details." If no plan is chosen the card shows both plans as two radio option cards.
18. Footer as P01.

**Tablet, 768 to 1023 px.**
1. Header 64 px. H1 at 30 px.
2. Two columns at 62 and 38 percent, 20 px gap, side padding 24. The summary card stays sticky at 88 px, padding 20, the included list hides under a "What is included" disclosure to save height.
3. First and last name stay in one row. The degree grid stays 2 by 2. Everything else as desktop.

**Phone, 360 to 767 px.**
1. Header 56 px with menu sheet. Padding 16, top 20.
2. H1 phone 26 / 1.1, Body line 17 px.
3. Summary card first, collapsed to a one line bar (56 high, radius 12): "12 months, R699.00" with a chevron, 44 high tap target, expands in place to show the list.
4. Form card, padding 16, gap 14. Every field full width, first name above last name. The degree cards stay 2 by 2 (each about 160 wide, 48 high) and drop to one column at 320. Keyboards: email for the email field, text elsewhere, and the password field keeps the show toggle.
5. The searchable select opens as a bottom sheet (radius 20 top corners, search box at the top, rows 48 high, safe area added).
6. "Create account" is full width, 48 high, and sits inline at the end of the form, not sticky, because the keyboard would cover a sticky bar.
7. At 320 the checkbox labels wrap, rows keep a 44 px minimum height.

**States.**
* Default: empty fields, "Create account" enabled (it is disabled only while working).
* Validation: on first blur, then on every change. Each error shows a 16 px icon, the message in error colour, and a 2 px error border. The summary banner lists all errors as links, and focus moves to its first link on a failed submit.
* Working: button keeps its width and shows a spinner and "Working". Fields are read only.
* Duplicate or unusable email: the same neutral result as success, the person goes to P04. The page never says whether an email exists.
* Rate limited: banner "Too many attempts. Try again in 0:45." with a live countdown, button disabled.
* Bot check failed: "We could not check that you are human. Try again." with the widget reset.
* Offline: full width warning banner, button disabled, form values kept.
* Plan load failure: summary card shows "Pricing is being updated." and the form still works.
* Success: goes to /register/sent.

**Behaviour and copy.**
* Focus starts on the H1, then the first name field. Tab order follows the visual order. Enter submits.
* Field errors: "Enter your first name", "Enter your last name", "Enter an email address like name@example.co.za", "Choose your degree", "Choose your year of study", "Choose your school or university", "Use at least 12 characters", "Tick this to continue" for the two required checkboxes.
* Password rules: at least 12 characters, checked against known leaks on the server. Message when found: "This password has appeared in a known leak. Choose another."
* The neutral message shown on the next screen: "Check your inbox. If this email can be used, we have sent a link."
* The account is created unverified. No payment details are collected on this screen.
* Every field has the right autocomplete attribute. Password managers and paste are allowed.
* POPIA: the marketing checkbox is never pre ticked and consent is stored with the time.

**Dark theme.** Input fill #111823, border #6F7886, brass focus ring #C8A56A. Selected degree card border #C8A56A. "Create account" is brass with #0B1017 text. Strength fill #6CCBA0.

**Board notes.** No board. Built from the Auth board fields and the plan card on Landing. The business plan sets the fields: first name, last name, email, degree, year of study, school. Needs a board for the degree option cards, the searchable school list and the phone summary bar.

### P04 Check your email
* Route `/register/sent`. Visible to visitors who have just pressed "Create account" on P03 (the page is also safe to open by itself). A signed in member is sent to the dashboard. Source: Board adapted (Auth, "Verify email" card, with the earlier intent S05 in m1). Tags: AC3, NT1.

**Intention.** Reassure and unblock. The person has just handed over personal details and must know exactly what happened and what to do if nothing arrives. The page must feel calm, never says whether the address already had an account, and succeeds when the person opens the link in their inbox.

**Desktop, 1024 px and wider.** Layout R5 centred card with the R1 public header.
1. Skip link "Skip to content", first tab stop.
2. R1 public header, 64 px, not sticky, canvas, 1 px hairline rule below, padding 0 32.
3. Main area on canvas. The card sits 64 px below the header, centred, width 480.
4. Card: raised (#FDFBF7 light, #111823 dark), 1 px hairline, radius 16, padding 28, 14 px vertical gap, content aligned to the start (the board card uses align items flex start).
5. Eyebrow "Verify email" in Eyebrow style, brass (#7A5A1E light, #C8A56A dark).
6. Icon holder, 56 by 56 circle, 1 px brass border, 24 px envelope icon (rectangle with a folded flap, stroke 1.6, brass). Decorative, hidden from screen readers.
7. H1 in H2 card style (24 / 1.15, 700) "Check your inbox". It is the one H1 on the page.
8. Body card paragraph (16 / 1.5, textSecondary): "We sent a confirmation link to your email. Open it on this device to finish."
9. Address line, Body card with the address in text colour weight 600, partly hidden: "Sent to n*****@example.co.za". It shows only when the address was passed from P03 in memory. It is not carried in the web address. After a reload or when the page is opened directly the line is left out and the paragraph reads "We sent a confirmation link to the email you gave us."
10. Neutral line, Small (14, textMuted): "If this email can be used, we have sent a link." This is the same words as P03 so that the page never confirms an account.
11. Secondary button "Send it again", minimum height 44, padding 0 20, radius 12, 1 px controlBorder. While the countdown runs it is disabled and reads "Send it again in 0:42".
12. Small line (textMuted): "You can resend once every 60 seconds." Below it a polite live region that is empty until something changes.
13. Links row, 44 px high each, 24 px apart, textSecondary underline: "Use a different email" (goes back to /register with the form values kept in memory, never the password) and "Need help? Contact us" (goes to /contact).
14. Footer as P01, links Privacy, Terms, Cookies, Contact and the theme switch.

**Tablet, 768 to 1023 px.**
1. Skip link and R1 header as desktop, 64 px, Privacy link moved to the footer.
2. Card 480 wide, centred, top margin 40, padding 28, same inner order 5 to 13.
3. The links row stays on one line (about 380 px of text fits in 424).
4. Footer wraps into one row of links with the theme switch on its own row.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. R1 header 56 px, padding 0 16, wordmark left, 44 by 44 menu button right.
2. Card full width minus 32 (358 at 390), top margin 24, padding 24, gap 14, radius 16.
3. Eyebrow, icon holder (56), H1 24 px, paragraph 16 px, address line (long addresses wrap, never cut), neutral line 14 px.
4. "Send it again" is full width, 48 high, and keeps the countdown text. Small line beneath.
5. The two links are stacked, full width rows of 48 high, start aligned.
6. Footer stacked as P01 phone. No sticky bar here because the keyboard is never open.
7. At 320 the card is 288 wide with 24 px padding, the countdown label drops to "Resend in 0:42" so it fits on one line, nothing scrolls sideways.

**States.**
* Idle (default): "Send it again" enabled the first time only after 60 seconds, so on arrival the countdown is already running.
* Counting: button disabled with the seconds shown. The countdown is not announced each second. It is announced once when it starts ("You can send it again in 60 seconds") and once when it ends ("You can send it again").
* Sending: button keeps its width, shows the 18 px spinner and "Working".
* Sent: a success banner above the button, "Sent. Check your inbox and your spam folder." The countdown restarts at 60 seconds. The same words go into the polite live region.
* Rate limited: error banner "Too many attempts. Try again in 0:45." with a live countdown, button disabled.
* Offline: full width warning banner "You are offline. Your work is kept on this device." with "Try again", button disabled.
* Opened directly with no address in memory: the address line is omitted and "Send it again" asks for the address in a small inline field (label "Email address", 44 high) before it sends.
* Signed in member who is already verified: sent to the dashboard.

**Behaviour and copy.**
* Focus goes to the H1 on arrival. Tab order: "Send it again", "Use a different email", "Need help? Contact us".
* Resend always answers with the same neutral result, whether or not the address has an account or is already verified. The page sends nothing to an address that cannot receive it and says nothing about that.
* The link in the email works for 24 hours [setting] and is single use (see P05).
* Key copy: "Check your inbox", "We sent a confirmation link to your email. Open it on this device to finish.", "Send it again", "You can resend once every 60 seconds.", "Use a different email".
* The page has a robots noindex meta tag and carries no tracking of the address.

**Dark theme.** Canvas #0B1017, card #111823, hairline rgba(236,231,219,0.10). Eyebrow and icon holder border #C8A56A. Secondary button border #6F7886 and label #ECE7DB. The success banner uses #6CCBA0, the rate limit banner #F08A8A. No shadows.

**Board notes.** Matches the Auth board card "Verify email" (same copy, icon, button and helper text). Adapted: the board title "Check your inbox" is kept and the earlier intent title "Check your email" is the route name only. The masked address line, the "Use a different email" link, the countdown on the button and the contact link come from the earlier intent S05 and have no board. The board shows no phone frame, so the phone layout is derived.

### P05 Verify email
* Route `/verify/:token`. Visible to anyone who holds the link (signed in or not). Source: Derived (earlier intent S06 in m1, card style from the Auth board). Tags: AC3, NT1.

**Intention.** Confirm the address in one step and move the member to payment. The person should see at once that it worked, or why it did not, and always have a next action. Success is the line "Your email is verified" and a press on "Continue to payment".

**Desktop, 1024 px and wider.** Layout R5 centred card. The card changes content with the state, it never changes size more than the text needs, minimum height 320.
1. Skip link, then R1 public header (64 px, not sticky).
2. Card 64 px below the header, width 480, raised, 1 px hairline, radius 16, padding 28, 14 px gap, start aligned.
3. Eyebrow "Verify email" in brass.
4. State icon holder, 56 circle. Verifying: 1 px brass border with an 24 px spinner in brass. Success: 1.5 px success border (#1F6B4A light, #6CCBA0 dark) with a tick, stroke 2.2, success colour. Problem: 1 px error border with a circle and exclamation mark in error colour.
5. H1 (24 / 1.15, 700): "Verifying your email", then "Your email is verified", or "This link has expired" or "This link was already used".
6. Body card paragraph for each state (see States).
7. Actions, at most two buttons, 12 px apart, each 44 high minimum with padding 0 20: primary "Continue to payment" on success, primary "Send a new link" on a problem, secondary "Back to sign in".
8. Polite live region (visually hidden) that announces the result.
9. Footer as P01.

**Tablet, 768 to 1023 px.**
1. Header 64 px. Card 480, top margin 40, padding 28.
2. Same order as desktop. The two buttons stay in one row (about 424 px available).
3. Footer as P01 tablet.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Header 56 px with menu button.
2. Card full width minus 32, top margin 24, padding 24, gap 14.
3. Same order. Buttons stack, full width, 48 high, 12 px apart, primary first.
4. The inline email field for "Send a new link" (see States) is full width, 44 high, and the page scrolls so the field and the button stay visible above the keyboard.
5. At 320 the headline wraps to two lines at most, text stays at 16 px or larger.

**States.**
* Verifying: shown for the short time the token is checked. Spinner, "Verifying your email", paragraph "One moment. This does not take long." A skeleton is not used. If it lasts more than 8 seconds the paragraph adds "This is taking longer than usual."
* Success: "Your email is verified", paragraph "You can now choose how to pay. Your account stays safe until your payment is checked." Primary "Continue to payment". The verification does not sign the person in. If they are not signed in the button first goes to P06 and then straight on to payment M01 (the return path is validated and relative). If they are signed in, it goes to M01 directly.
* Expired or used: error icon, "This link has expired" or "This link was already used", paragraph "Links work once and for 24 hours. We can send you a new one." An inline field "Email address" (type email, 44 high) and the primary "Send a new link". The answer is the neutral P04 message, never a statement about the account. If the address is already verified the page for a used link also shows a secondary "Sign in".
* Network failure: error icon, "We could not check this link", paragraph "Check your connection and try again. Reference a1b2c3d4." Primary "Try again".
* Rate limited: banner "Too many attempts. Try again in 0:45." with a live countdown, "Send a new link" disabled.
* Offline: full width warning banner "You are offline. Your work is kept on this device."

**Behaviour and copy.**
* The token is read once, then removed from the address bar with a history replace, so it is not left in browser history or shared by a copied address. The page is sent with a no store rule and a no referrer rule so the token does not leak.
* Focus moves to the H1 when the result arrives, and the result is read out in the polite live region.
* Tab order: primary action, secondary action.
* Key copy: "Verifying your email", "Your email is verified", "Continue to payment", "Send a new link".
* The link does not sign anyone in by itself.

**Dark theme.** Card #111823 on canvas #0B1017. Success icon and border #6CCBA0, error icon #F08A8A, brass spinner #C8A56A. Primary button brass #C8A56A with label #0B1017.

**Board notes.** The Auth board draws only the "Check your inbox" card. The verify result states come from the earlier intent S06 and the States board card pattern (56 circle, H2 card, one sentence, buttons). Needs a board for the verifying, expired and used cards.

### P06 Sign in
* Route `/signin` (accepts `?next=` with a validated relative path). Visible to visitors. A signed in member is sent to the dashboard. Source: Board (Auth, "Sign in" card, earlier intent S07 in m1). Tags: AC2, AC4, AC5, AC9.

**Intention.** Fast, calm entry that never reveals which part of the details was wrong. A member should be in the dashboard within seconds. Staff are handed on to the second step without confusion. Success is a signed in session.

**Desktop, 1024 px and wider.** Layout R5 centred card.
1. Skip link, then R1 public header, 64 px, not sticky, with "Sign in" shown as the current page (text colour, weight 600) and "Join now" primary.
2. Card 64 px below the header, width 480, raised, 1 px hairline, radius 16, padding 28, gap 14.
3. Eyebrow "Sign in" in brass.
4. H1 in H2 card style (24 / 1.15, 700) "Welcome back".
5. Error banner area (hidden until needed), 8.9 banner in error colour. It holds the sentence for a failed attempt.
6. Field "Email address": Label style, 6 px gap, input 44 high, radius 12, 1 px controlBorder, type email, username autocomplete, placeholder "name@example.co.za" in textMuted.
7. Field "Password": input 44 high with a 44 by 44 show toggle inside the right end (eye icon, stroke 1.6), current password autocomplete. The error line sits under this field as on the board: "Email or password is not right. 2 tries left." with a 16 px error icon, 14 px error colour, and the 2 px error border on both fields.
8. Primary button "Sign in", full width of the card, 48 high (board 44, raised to 48 here to match the phone), radius 12.
9. Small line (14, textMuted): "Forgot your password? Reset it" with "Reset it" as an underlined link, 44 px hit area, goes to /forgot.
10. Second Small line: "New here? Join LM Legal" with "Join LM Legal" as an underlined link to /register.
11. Footer as P01.

**Tablet, 768 to 1023 px.**
1. Header 64 px, Privacy link in the footer.
2. Card 480, top margin 40, padding 28.
3. Same order 3 to 10. Footer as P01 tablet.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Header 56 px with menu button.
2. Card full width minus 32, top margin 24, padding 24, gap 14.
3. Fields full width, 44 high minimum, font 16 px so iPhone does not zoom. Keyboard for the email field is the email keyboard, no automatic capitals.
4. "Sign in" is full width, 48 high, inline after the fields (not sticky, the keyboard would cover a bar).
5. The two link lines stack, each a 44 px row.
6. At 320 the card is 288 wide, nothing scrolls sideways, the error text wraps.

**States.**
* Default: empty fields, button enabled (it is disabled only while working).
* Validation: on blur, then on change. "Enter an email address like name@example.co.za" and "Enter your password" with the 2 px error border, error icon and message. A failed submit moves focus to the first field in error.
* Working: button shows spinner and "Working", fields read only.
* Wrong details: banner is not used, the line under the password reads "Email or password is not right." and, while the server reports a count, " 2 tries left." The same words are used for an unknown email so the page never says which part was wrong.
* Unverified email: warning banner "Confirm your email first. We sent you a link." with a "Send it again" small secondary button (same rules as P04).
* Paused after too many attempts: goes to P17.
* Session ended: goes to P16.
* Staff account (correct password): goes to P07 for the code, without showing the dashboard.
* Rate limited: banner "Too many attempts. Try again in 0:45." with a live countdown, button disabled.
* Offline: warning banner "You are offline. Your work is kept on this device." with "Try again", button disabled, values kept.
* Success: member to the validated `next` path, otherwise to /app. If the membership is not active the person lands on M05. If an order is unpaid they land on M01.

**Behaviour and copy.**
* Focus starts in the "Email address" field, an exception to the rule that focus goes to the H1, because this page exists for typing. The page title "Sign in" is still announced by the document title.
* Enter submits. The show toggle announces "Show password" and "Hide password". Paste and password managers are allowed.
* A failed attempt keeps the email and clears the password.
* The redirect target must be a relative path on this site. Anything else is ignored.
* Key copy: "Welcome back", "Email or password is not right. 2 tries left.", "Forgot your password? Reset it", "Sign in".

**Dark theme.** Inputs fill #111823, border #6F7886, focus ring #C8A56A. Error text and border #F08A8A. Primary button brass #C8A56A, label #0B1017, hover #D8B97F.

**Board notes.** Matches the Auth board "Sign in" card (eyebrow, title, fields, error line, button, reset line). The board button is 44 high and is 48 here for consistency with phones. "New here? Join LM Legal" is added because the business plan has public registration, so there is no invite route for members.

### P07 Staff two step code
* Route `/signin/code`. Visible only to a person who has passed the password step on P06 and whose account needs a second step. Anyone else is sent to /signin. Source: Derived (earlier intent S08 in m1, code boxes from the Security board). Tags: AC9, AD1.

**Intention.** Make strong security feel quick. A staff member types six digits and is in. If they lose their phone they have a clear way through with a recovery code. Success is a valid code, followed by the staff home screen.

**Desktop, 1024 px and wider.** Layout R5 centred card.
1. Skip link, then R1 public header, 64 px, not sticky.
2. Card 64 px below the header, width 480, raised, hairline, radius 16, padding 28, gap 14, start aligned.
3. Eyebrow "Two step check" in brass.
4. Icon holder, 56 circle, 1 px brass border, 24 px shield icon in brass.
5. H1 in H2 card style "Enter your code".
6. Body card paragraph: "Open your authenticator app and type the 6 digit code for LM Legal."
7. Code row: six boxes, each 44 wide by 52 high, radius 10, 1 px controlBorder, raised, Code box style (Geist Mono 20 / 1, 600, text), 8 px gaps (304 px wide in all). Under the boxes is one real text input, visually hidden but covering the row, so the row behaves as a single field: numeric keyboard, one time code autocomplete, maximum 6 characters, group label "Code". The active box shows a 2 px brass ring.
8. Error line under the boxes (hidden until needed): "That code did not work" with a 16 px icon, 14 px error colour, boxes get the 2 px error border.
9. Primary button "Verify", full width of the card, 48 high. It is optional to press because the code submits by itself on the sixth digit, but it stays for keyboard and switch users.
10. Toggle link "Use a recovery code" (underline, 44 high). Pressed, the six boxes are replaced by one text input (44 high, Geist Mono 16, label "Recovery code", placeholder "xxxx xxxx", spaces ignored) and the link reads "Use an authenticator code".
11. Small line: "Lost both? Ask an owner to reset your second step." The word owner refers to the role.
12. Link "Back to sign in" (44 high).
13. Footer as P01.

**Tablet, 768 to 1023 px.**
1. Header 64 px. Card 480, top margin 40, padding 28.
2. Same order as desktop. The code row is 304 px inside the 424 px of content, left aligned.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Header 56 px with menu button.
2. Card full width minus 32, top margin 24, padding 24.
3. Code boxes share the inner width equally, each up to 44 wide and 52 high with 8 px gaps. At 390 (inner 310) they are 44 wide. At 360 (inner 280) they are 40 wide. At 320 (inner 240) the gap drops to 6 and boxes are 35 wide. The whole row is one tap target 52 high that focuses the hidden input and opens the numeric keypad.
4. "Verify" full width, 48 high, inline. The recovery code input is full width.
5. Links are stacked 48 px rows.
6. Nothing scrolls sideways at 320.

**States.**
* Default: empty boxes, focus in the first box, button disabled until six digits are typed (it enables as the sixth digit arrives).
* Typing: digits fill left to right, a backspace clears the last box, pasting six digits fills all.
* Checking: after the sixth digit the form submits itself, the boxes are read only, the button shows "Working".
* Wrong code: "That code did not work", boxes cleared, focus back in the first box. The count of tries comes from the server.
* Too many wrong codes: error banner "Too many attempts. Try again in 5:00." and the page goes to P17 style wording for a staff lock. The password is not asked again for the first wrong code.
* Code expired by clock: "That code has expired. Type the new one." No difference to the user between wrong and late, except the wording.
* Recovery code mode: as in item 10. A used recovery code shows "That recovery code was already used".
* Signed in staff without a second step set up: not shown here. The person is sent to the two step setup (A14) first.
* Offline: warning banner as in section 9, "Verify" disabled.
* Success: administrator or owner goes to /admin, marker to /marker, or to the validated return path.

**Behaviour and copy.**
* Focus starts in the code field. Screen readers hear "Enter your code, 6 digits".
* Every wrong or successful result is announced in a polite live region.
* The recovery code message after use: "You signed in with a recovery code. You have 7 left." in a toast.
* The page cannot be opened without a pending password step. The pending step lasts 10 minutes, then the person returns to /signin with "Your session expired. Sign in again."
* Key copy: "Enter your code", "That code did not work", "Use a recovery code".

**Dark theme.** Boxes fill #111823, border #6F7886, digits #ECE7DB, active ring #C8A56A, error border #F08A8A. Shield icon and holder #C8A56A. Primary button brass with #0B1017 label.

**Board notes.** The Security board shows the setup card (QR code and six boxes) and not this sign in step, so this screen is derived from the box dimensions (44 by 52, radius 10, 8 px gaps) and the earlier intent S08. Open question: the board says "Admin and owner, two factor". Whether markers also need two step is not settled and this page works for any role the setting turns it on for. Needs a board for the recovery code mode.

### P08 Forgot password
* Route `/forgot`. Visible to visitors. A signed in member is sent to Account (S14 is for changing a known password). Source: Board (Auth, "Forgot password" card). Tags: AC6, AC7.

**Intention.** Recover access without leaking whether an account exists. The person types one field, presses one button and is told, in the same words every time, that a link is on its way. Success is a sent request and a clear idea of what happens next.

**Desktop, 1024 px and wider.** Layout R5 centred card.
1. Skip link, then R1 public header, 64 px, not sticky.
2. Card 64 px below the header, width 480, raised, hairline, radius 16, padding 28, gap 14.
3. Eyebrow "Forgot password" in brass.
4. H1 in H2 card style "Reset by email".
5. Body card paragraph: "Enter your email and we will send a link that works for one hour."
6. Field "Email address": 44 high, type email, username autocomplete, placeholder "name@example.co.za".
7. Primary button "Send reset link", full width, 48 high.
8. Result line, hidden until sent. On the board it is a 14 px success line: "If that address has an account, a link is on its way." Here it is a success banner (8.9) in the same place with the same words, with the bold lead "Sent."
9. Small line, shown after sending: "Nothing yet? Check your spam folder. You can ask again in 0:60." and a secondary small button "Send it again" disabled for 60 seconds.
10. Link "Back to sign in" (underline, 44 high).
11. Footer as P01.

**Tablet, 768 to 1023 px.**
1. Header 64 px, card 480, top margin 40, padding 28.
2. Same order as desktop. Footer as P01 tablet.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Header 56 px, menu button.
2. Card full width minus 32, top margin 24, padding 24.
3. Email field full width with the email keyboard. "Send reset link" full width, 48 high, inline.
4. Success banner full width inside the card, text 15 px. "Send it again" full width, 48 high. "Back to sign in" a 48 px row.
5. At 320 the paragraph wraps to four lines at most, nothing scrolls sideways.

**States.**
* Default: empty field, button enabled.
* Validation: on blur "Enter an email address like name@example.co.za".
* Working: button keeps its width, spinner and "Working", field read only.
* Sent: the result banner, the field stays filled and read only, the button changes to "Send it again" (disabled for 60 seconds). The same state is shown for an address with no account, an unverified account or a locked account.
* Rate limited: banner "Too many attempts. Try again in 0:45." with a live countdown, button disabled.
* Offline: full width warning banner with "Try again", button disabled, value kept.
* Server error: banner "We could not send that. Try again. Reference a1b2c3d4."

**Behaviour and copy.**
* Focus starts in the email field. Enter submits.
* The result is announced in a polite live region.
* The link in the email works for one hour and once only. A newer link replaces an older one.
* Mail is always sent in the same time whether or not the account exists, so response time does not give the answer away.
* Key copy: "Reset by email", "Enter your email and we will send a link that works for one hour.", "Send reset link", "If that address has an account, a link is on its way."

**Dark theme.** Input fill #111823 and border #6F7886. Success banner border and bold lead #6CCBA0. Primary button brass #C8A56A with #0B1017 label.

**Board notes.** Matches the Auth board "Forgot password" card word for word. Added: a banner in place of the plain success line, the resend countdown and the back link, taken from the earlier intent S10.

### P09 Reset password
* Route `/reset/:token`. Visible to anyone with the link. Source: Derived (earlier intent S11 in m1, password pattern from the Security board "Change password" card). Tags: AC6, AC7, AC10.

**Intention.** Let the person choose a new password safely and get back in. It must be obvious when the link has expired and how to start again. Success is "Your password is updated" followed by a sign in.

**Desktop, 1024 px and wider.** Layout R5 centred card.
1. Skip link, then R1 public header, 64 px, not sticky.
2. Card 64 px below the header, width 480, raised, hairline, radius 16, padding 28, gap 14.
3. Eyebrow "Reset password" in brass.
4. H1 in H2 card style "Choose a new password".
5. Body card paragraph: "Pick something at least 12 characters long. A phrase works well."
6. Field "New password": 44 high, show toggle 44 by 44 at the right end, new password autocomplete, helper "At least 12 characters. A phrase works well."
7. Strength meter, 6 px high, radius 3, sunken track, success fill (80 percent in the board). Under it, success line 14 px "Strong. Not found in known leaks." Weak or leaked states in the States list.
8. Field "Confirm new password": 44 high, show toggle, new password autocomplete. Error "Passwords do not match".
9. Primary button "Set new password", full width, 48 high.
10. Small line: "Other devices are signed out when you change it."
11. Footer as P01.

**Tablet, 768 to 1023 px.**
1. Header 64 px. Card 480, top margin 40, padding 28.
2. Same order 3 to 10. Footer as P01 tablet.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Header 56 px with menu button. Card full width minus 32, top margin 24, padding 24.
2. Fields full width, show toggles stay 44 by 44. The strength meter and its line sit directly under the first field.
3. "Set new password" full width, 48 high, inline after the fields.
4. At 320 the helper text wraps and nothing scrolls sideways.

**States.**
* Checking the link: on arrival the token is checked. A skeleton shaped like the card content shows for the short wait (three sunken bars, one 44 high bar, a 48 high bar), shimmer 1.4 seconds.
* Default: both fields empty, button enabled.
* Weak: meter at 25 percent in warning colour, line "Use at least 12 characters".
* Leaked: meter in error colour, "This password has appeared in a known leak. Choose another."
* Strong: success fill and "Strong. Not found in known leaks."
* Mismatch on blur: "Passwords do not match" under the second field, 2 px error border.
* Working: button keeps its width with spinner and "Working", fields read only.
* Success: the card swaps to a success card (56 circle with a tick, success border): H1 "Your password is updated", paragraph "Other devices are signed out. Sign in with your new password.", primary "Sign in" (goes to /signin). Staff accounts add "You will be asked for your two step code."
* Expired or used link: error card, H1 "This link has expired", paragraph "Reset links work for one hour and once only.", primary "Start again" (goes to /forgot), secondary "Back to sign in".
* Rate limited and offline: as P08.

**Behaviour and copy.**
* The token is removed from the address bar after it is read, as in P05.
* Focus starts in "New password". After success focus moves to the H1.
* A successful change signs the account out everywhere, ends all other sessions, and emails the person to say the password changed. It does not sign them in by itself.
* The server checks the breach list. The page never shows the password anywhere except behind the show toggle.
* Key copy: "Choose a new password", "Set new password", "Your password is updated", "This link has expired".

**Dark theme.** Meter track #172130, fill #6CCBA0, error fill #F08A8A, warning fill #E3B35A. Inputs fill #111823. Primary button brass with #0B1017 label.

**Board notes.** The Security board card "Change password" supplies the meter and the sentence, and the Auth board supplies the card. Reset by link has no board. Needs a board for the expired card and the success card.

### P10 Privacy notice
* Route `/privacy`. Visible to everyone. Source: Board (Legal, privacy page). Tags: CP1, CP2, CP3.

**Intention.** Legal clarity that people can actually read. The notice is short, plain and dated, and it tells a student what LM Legal collects, why, where it is kept and how to ask for it back. It is a draft until a South African attorney has checked it, and the screen says so. Success is a reader who finds the answer in under a minute.

**Desktop, 1024 px and wider.** Layout R7, content page with a table of contents.
1. Skip link, then R1 public header, 64 px, not sticky, canvas, hairline rule. Links "Privacy" (current: text colour, weight 600, 2 px brass inset line below) and "Terms", then "Sign in" primary (board: a single primary "Sign in" button, 44 high, padding 0 18, 15 px label).
2. Body padding 40 32, a row with a 32 px gap, the pair centred (220 plus 32 plus up to 680 is about 932 px).
3. Table of contents column, 220 wide, flex none, sticky 88 px from the top, 2 px gaps. Eight rows, each minimum 44 high, 15 px textSecondary, padding 0 12, radius 10: "Who we are", "What we collect", "Why we use it", "Who helps us", "Where it is kept", "How long we keep it", "Your rights", "Contact us". The current row (set from scroll position and the first on arrival) has raised fill, 1 px hairline, text colour, weight 600, and is marked as current. Under the list, 18 px gap, a link "Print or save as PDF" (Small, underline, 44 high).
4. Document column, flex 1, maximum 680, 18 px gap between blocks.
5. Small line (14, textMuted): "Privacy notice, version 1.0, last updated [DATE]".
6. H1 (34 / 1.1, 700) "How we look after your information".
7. Legal body (16 / 1.6): "We keep this short and plain. It explains what LM Legal collects, why, and what you can ask us to do."
8. Draft banner (8.9, warning, radius 12, 1 px warning border #8A5A00 light, #E3B35A dark, raised fill, padding 14 16, 14 px text): bold lead "Draft for attorney review." then "This notice must be checked by a South African attorney before launch." Removed once the attorney approves, controlled by a setting.
9. Section "Who we are": rule above (1 px hairline, padding top 16), H2 compact (20 / 1.2, 600) then Legal body: "[COMPANY NAME] runs LM Legal. Our Information Officer is [INFORMATION OFFICER NAME]." and "[REGISTERED ADDRESS]".
10. Section "What we collect" (8 px gap). A list with 8 px between items, Legal body dense 15 px: "Account details: first name, last name, email address, degree, year of study and school or university."; "Your password, kept only in a scrambled form that cannot be read back."; "Your work: drafts, submissions, marks and written feedback."; "Payment details: the payment reference, the plan you chose, and any proof of payment file you upload or email to us."; "How you use LM Legal: sign in times, device and browser type, and network address, kept for security and the audit log."; "Your choices: when you accepted the terms and this notice, and whether you opted in to news by email." Directly under the list a placeholder note styled as a warning banner (14 px): bold lead "Note for the attorney." then "[Proof of payment files are personal information. A bank statement or EFT confirmation can show a name, an account number and other transactions. State what we keep, why, who can see it (administrators only), where it is stored, how long we keep it, and whether members should hide lines that are not about this payment. Attorney to confirm the wording.]"
11. Section "Why we use it": two to five short list items with placeholders: "To run your account and your weekly tasks.", "To check your payment and give you access.", "To mark your work and send you feedback.", "To keep the service safe and meet our legal duties.", "To email you news, only if you said yes." then "[Lawful basis for each purpose, attorney to confirm.]"
12. Section "Who helps us": Legal body: "Some companies and people handle information for us: [HOSTING PROVIDER], [EMAIL SENDING PROVIDER], [BOT CHECK PROVIDER]. Markers see your work without your name until your mark is published."
13. Section "Where it is kept": "[HOSTING LOCATION. State where data is stored and whether any of it leaves South Africa.]"
14. Section "How long we keep it": a small table card (8.8 pattern, raised, padding 8 24, rows 52 high) with two columns "Information" and "How long": "Account and profile" / "[PERIOD]", "Submissions, marks and feedback" / "[PERIOD]", "Proof of payment files" / "[PERIOD]", "Security and audit records" / "[PERIOD]".
15. Section "Your rights": "See your data, correct it, export it or ask us to delete it. We answer within 30 days. Use Account and data in the app." with a link "Open Account and data" (goes to /app/account) and "[INFORMATION REGULATOR CONTACT DETAILS, attorney to confirm]".
16. Section "Contact us": "Information Officer: [INFORMATION OFFICER NAME], [INFORMATION OFFICER EMAIL]" and a link "Contact page" to /contact.
17. Summary card: raised, 1 px hairline, radius 16, padding 20, gap 8, H2 compact "Terms of use, summary", two lines of Legal body about the terms, Small line "Full terms on the next page. Honest work, no sharing of matters or model answers." and a link "Read the terms" (goes to /terms). The board text "Invite only access" is not used.
18. Footer as P01.

**Tablet, 768 to 1023 px.**
1. Header 64 px, the Privacy link and Terms link in the header remain, Privacy marked current.
2. The contents column is hidden. Above the document a 44 high secondary button "Jump to section" with a chevron opens a raised menu (radius 12, hairline, rows 44 high, current section with a 2 px brass left bar). The button is sticky at 72 px below the viewport top while scrolling.
3. Document column full width up to 680, padding 40 32, centred.
4. Items 5 to 17 as desktop. H1 at 30 px. The retention table keeps two columns.
5. Footer as P01 tablet.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Header 56 px with menu button.
2. Padding 20 16. "Jump to section" is full width, 48 high, and opens a bottom sheet (radius 20 on the top corners, rows 48 high, safe area added).
3. H1 26 / 1.1. Legal body stays 16 / 1.6 (never below 15).
4. Sections stacked with 16 px of padding above each rule, 14 px gaps.
5. The retention table becomes four stacked cards (title line "Account and profile", one value line "[PERIOD]"), 12 px apart.
6. Summary card full width, padding 16. Footer stacked as P01.
7. At 320 long words and placeholders wrap, nothing scrolls sideways.

**States.**
* Default: static, prerendered page with meta title and description.
* Draft: banner shown (item 8). After attorney approval the banner is hidden and the Small line shows the real date.
* Contents current row: follows the section nearest the top, with a 120 ms change.
* Print: contents and header hidden, 12 pt Legal body, links followed by their web address in brackets.
* Offline: the page reads from cache, with the full width warning banner.
* Signed in: the header shows the member shell instead (R2), the page is the same.

**Behaviour and copy.**
* Each section has an anchor id, 80 px of scroll margin under the sticky bars. Choosing a contents row scrolls smoothly (instant under reduced motion) and moves focus to that section heading.
* One H1. The contents is a navigation landmark labelled "On this page".
* The page keeps the version number and date so a consent record can point to it.
* Key copy: "How we look after your information", "Draft for attorney review.", "Your rights".

**Dark theme.** Canvas #0B1017. Current contents row fill #111823 with hairline rgba(236,231,219,0.10). Draft banner border and lead #E3B35A. Rules between sections rgba(236,231,219,0.10). Links underlined in #ECE7DB.

**Board notes.** Matches the Legal board (8 contents rows, draft banner, six drawn sections, terms summary card). Changes: the board draws placeholder grey bars for four sections, which are replaced here by the structure above. The proof of payment note is added because the business plan has uploaded proof of payment files, which the board does not mention. The board line "Invite only access" is overruled by public paid registration. Needs the attorney's text for every bracketed item.

### P11 Terms of use
* Route `/terms`. Visible to everyone. Source: Board adapted (Legal board layout and its "Terms of use, summary" card). Tags: CP1, CP2, CP3, PY1.

**Intention.** Say plainly what each side expects. A student about to pay should be able to read the terms in a few minutes and know about access, payment, honest work and ending a membership. It is a draft until an attorney checks it, and it never promises a job or a mark.

**Desktop, 1024 px and wider.** Layout R7, same as P10.
1. Skip link, then R1 public header (Terms current, text colour weight 600, 2 px brass inset line below), 64 px, not sticky.
2. Body padding 40 32, row gap 32, contents column 220 wide sticky at 88 px, document up to 680.
3. Contents rows (44 high, 15 px): "Who we are", "Your membership", "Payment and refunds", "Honest work", "Marks and feedback", "Your content", "Using the site", "Suspending or ending access", "Changes to these terms", "Contact us". The current row has the raised fill and a 1 px hairline. Under the list the link "Print or save as PDF".
4. Small line: "Terms of use, version 1.0, last updated [DATE]".
5. H1 (34 / 1.1) "Terms of use".
6. Legal body (16 / 1.6): "These are the rules for using LM Legal. We have kept them short and in plain words."
7. Draft banner as P10, warning: "Draft for attorney review. These terms must be checked by a South African attorney before launch."
8. "Who we are": "[COMPANY NAME] runs LM Legal, a practical legal training service for law students. [REGISTRATION DETAILS]."
9. "Your membership": a short list. "You join by registering, confirming your email and paying for a plan, 12 months or 6 months. Prices are shown on the pricing page." "Your membership gives you platform access and, for the paid period, new weekly practical tasks." "When the period ends you keep the rest of the platform. New tasks stop until you renew." "Access you get from an uploaded proof of payment is provisional. We may withdraw it if the payment does not arrive or the document is not valid."
10. "Payment and refunds": "You pay by EFT using the reference we give you, then send proof by upload or email. An administrator checks every payment. Email proof is activated within 24 hours of receipt." and "[REFUND SUMMARY, written with the attorney.]"
11. "Honest work": "Do your own work. Do not share matters, other people's work or model answers, and do not use the platform to cheat anyone."
12. "Marks and feedback": "Markers score your work against a rubric out of 20 and write comments. A published mark is final. Marks and feedback are about your work and are not a promise of a job or a result." The model answer line reads "Model answers are released when their release rule is met."
13. "Your content": "[WHO OWNS SUBMITTED WORK AND WHAT LM LEGAL MAY DO WITH IT, attorney to confirm.]"
14. "Using the site": "Keep your password private. Do not try to break or overload the service. Tutorship and the Career Readiness Hub are coming soon and are not part of these terms until they launch."
15. "Suspending or ending access": "[WHEN AND HOW ACCESS CAN BE SUSPENDED OR ENDED, attorney to confirm.] You can ask to delete your account at any time in Account and data."
16. "Changes to these terms": "[HOW WE TELL YOU, attorney to confirm.]"
17. "Contact us": "[COMPANY NAME], [REGISTERED ADDRESS], [SUPPORT EMAIL]" and "[GOVERNING LAW AND JURISDICTION]". Link "Contact page".
18. Card "Privacy notice, summary" (raised, radius 16, padding 20) with a link "Read the privacy notice". Footer as P01.

**Tablet, 768 to 1023 px.**
1. Header 64 px, Privacy and Terms links kept, Terms current.
2. Contents hidden, replaced by the 44 high "Jump to section" menu button above the document, sticky 72 px below the viewport top.
3. Document column up to 680, padding 40 32, H1 30 px. Items 4 to 18 as desktop. Footer as P01 tablet.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Header 56 px, menu button. Padding 20 16.
2. "Jump to section" full width, 48 high, opens a bottom sheet with rows 48 high.
3. H1 26 / 1.1. Legal body 16 / 1.6. Sections 16 px apart, rules 1 px.
4. Lists keep 8 px gaps and a 44 px minimum for any link inside.
5. Footer stacked. At 320 nothing scrolls sideways.

**States.**
* Default: static and prerendered.
* Draft: banner shown, removed after attorney approval.
* Print: as P10.
* Offline: read from cache with the warning banner.
* New version available to someone who accepted an older one: a member sees an info banner at the top of the app, "Heads up. We updated the terms.", with a "Read what changed" link. Accepting again is only asked when the attorney marks the change as major.

**Behaviour and copy.**
* Section anchors, scroll margin 80 px, smooth scroll, focus moves to the heading.
* The registration checkbox links to this page and opens it in a new tab.
* Key copy: "Terms of use", "Honest work", "Draft for attorney review."

**Dark theme.** As P10: banner #E3B35A, current contents row #111823, hairlines rgba(236,231,219,0.10).

**Board notes.** The Legal board draws only a summary card for the terms, so the full page uses the same layout as the privacy board. The board summary says "Invite only access", which is overruled because the business plan opens paid registration to the public. Every bracketed item needs the attorney. The refund summary matches the placeholder on P02. The model answer line follows the open timing question (business plan: after submit, boards: after the mark is published), so it points to the release rule.

### P12 Cookie and storage note
* Route `/cookies`. Visible to everyone. Source: Derived from the Legal board layout. Tags: CP1, CP4.

**Intention.** Tell people honestly what LM Legal stores on their device and why, in one short page. Most of it is essential and needs no choice from the reader. The page should leave no suspicion that anyone is tracking them.

**Desktop, 1024 px and wider.** Layout R7.
1. Skip link, then R1 public header, 64 px, not sticky.
2. Body padding 40 32, row gap 32, contents column 220 wide sticky at 88 px, document up to 680.
3. Contents rows: "What we store", "Essential items", "Your choices on this device", "What we do not use", "Contact us". Same row style as P10.
4. Small line: "Cookie and storage note, version 1.0, last updated [DATE]".
5. H1 (34 / 1.1) "Cookies and what we store on your device".
6. Legal body: "LM Legal keeps a few small items on your device so that you stay signed in and your settings are remembered."
7. Draft banner, warning, as P10: "Draft for attorney review. Confirm which items are essential and whether a consent notice is needed."
8. "What we store": Legal body "Cookies and similar storage are small pieces of data that your browser keeps for a site." and a table card (raised, hairline, radius 16, padding 8 24): header row 44 (Caption style) columns "Name", "What it is for", "How long", "Kind". Rows minimum 56: "[SESSION COOKIE NAME]" / "Keeps you signed in" / "[PERIOD]" / "Essential"; "[CSRF TOKEN NAME]" / "Protects forms from forged requests" / "Session" / "Essential"; "theme" / "Remembers light, dark or system" / "[PERIOD]" / "Preference"; "[DRAFT STORAGE NAME]" / "Keeps your unsaved draft on this device" / "Until you submit" / "Essential"; "[BOT CHECK NAME]" / "Tells people and robots apart on forms" / "[PERIOD]" / "Essential". Column widths 22, 38, 20 and 20 percent. Names are placeholders to be filled from the build.
9. "Essential items": "These are needed for sign in, safety and saving your work. You cannot switch them off, because the site would not work."
10. "Your choices on this device": a theme switch (system, light, dark, 3 option segmented control, 44 high) and a line "You can also clear cookies and site data in your browser settings. You will be signed out." Marketing email choice sits in Account, not here.
11. "What we do not use": "[CONFIRM BEFORE LAUNCH: no advertising cookies, no tracking across other sites, no analytics. If analytics is added, list it above and add a consent choice.]"
12. "Contact us": link to the Information Officer details on /privacy and to /contact.
13. Footer as P01.

**Tablet, 768 to 1023 px.**
1. Header 64 px. Contents column replaced by the 44 high "Jump to section" button above the document, sticky at 72 px.
2. Document up to 680 wide, padding 40 32, H1 30 px.
3. The table keeps four columns, widths 24, 36, 20, 20 percent. Items 4 to 12 as desktop. Footer as P01 tablet.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Header 56 px. Padding 20 16. "Jump to section" full width 48 high, opens a bottom sheet.
2. H1 26 / 1.1.
3. The table becomes five stacked cards, 12 px apart, padding 16: title line (the name in Tag style, Geist Mono 12), a body line with what it is for, then a line "How long: [PERIOD]" and a pill "Essential" or "Preference" in the neutral brass outline.
4. The theme switch is full width, 44 high.
5. Footer stacked. At 320 names wrap, nothing scrolls sideways.

**States.**
* Default: static page.
* Draft: banner shown until the attorney approves.
* Theme switch: selecting an option changes the theme at once and keeps it on this device, announced as "Theme set to dark".
* Storage blocked: the page still reads. The theme switch shows "Your browser is blocking storage, so this will not be remembered."
* Print: as P10.
* Offline: read from cache, warning banner.

**Behaviour and copy.**
* No cookie banner is shown while only essential items exist. If that changes, a consent notice is needed and this page becomes its second layer.
* The theme choice is kept per device, as in section 3.5.
* Key copy: "Cookies and what we store on your device", "You cannot switch them off, because the site would not work."

**Dark theme.** As P10. Table card #111823 with hairline rows. Pills keep brass #C8A56A outlines.

**Board notes.** There is no board for this page, so it is the Legal board layout (contents column 220, document 680, draft banner, section rules) with a table. The footer link "Cookies" points here. Needs a board for the table card and the phone cards, and the real names and periods from the build.

### P13 Contact
* Route `/contact`. Visible to everyone, signed in or not. Source: Derived (earlier intent S16 in m1, form fields from the Auth board). Tags: CP1, CP2, NT1.

**Intention.** A route to a human. A student with a payment, access or data question should be able to ask in one minute and know when to expect an answer. Success is a sent message with a reference.

**Desktop, 1024 px and wider.** Layout R6, two columns inside the 1120 inner width, 24 px gap.
1. Skip link, then R1 public header (R2 member shell if signed in), 64 px, not sticky.
2. Page padding 48 32, top 40. Page header, 12 px gap: eyebrow "Contact", H1 (34 / 1.1) "Talk to us", Body (17 / 1.5) "Tell us what you need and we will reply by email. For a payment, include your reference."
3. Left column, 60 percent: form card, raised, hairline, radius 16, padding 28, gap 14.
4. Error summary banner (hidden until needed) listing each error as a link.
5. Row of two fields, 14 px apart: "Name" (name autocomplete), "Email address" (type email, email autocomplete). Prefilled and read only when signed in, with a "Change" link.
6. "Topic": select, 44 high, options "Payment and proof of payment", "My account or sign in", "Marks and feedback", "My data and privacy", "Something else".
7. "Payment reference", optional, shown only when the topic is Payment. 44 high, Geist Mono, helper "Copy it from your payment page." Prefilled from the order when signed in.
8. "Message": text area, minimum height 160, radius 12, 1 px controlBorder, character counter "0 / 2000" in Small, right aligned.
9. Checkbox, required: "I agree to LM Legal using these details to reply to me" with a link to the privacy notice that opens in a new tab.
10. Bot check as P03, 65 px high, full width, text alternative and retry link.
11. Primary button "Send message", full width, 48 high.
12. Right column, 40 percent: help card (raised, hairline, radius 16, padding 24, gap 12), sticky 88 px. H3 "Other ways to reach us". Lines: "Email: [SUPPORT EMAIL]", "Proof of payment by email: [PROOF EMAIL ADDRESS]. Put your reference in the subject line.", "Information Officer: [INFORMATION OFFICER NAME]", "We reply within [RESPONSE TIME]." Under it a sunken well with Small text "Sending proof of payment? You can also upload it in your payment page.", with a link "Go to payment" for signed in members with an open order.
13. Footer as P01.

**Tablet, 768 to 1023 px.**
1. Header 64 px. Padding 40 32. H1 30 px.
2. Columns 62 and 38 percent, 20 px gap, side padding 24. The help card keeps sticky 88 px, padding 20.
3. Name and email stay in one row. The text area keeps 160 high.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Header 56 px with menu button. Padding 16, top 20. H1 26 / 1.1, body 17 px.
2. Help card first as a collapsed bar (56 high, radius 12) "Other ways to reach us" with a chevron, 44 tap target, expanding in place.
3. Form card padding 16, fields full width, name above email. Topic select opens a bottom sheet (rows 48 high). Text area minimum 140.
4. "Send message" full width, 48 high, inline at the end (not sticky).
5. At 320 labels wrap, nothing scrolls sideways.

**States.**
* Default: empty (prefilled when signed in), button enabled.
* Validation on blur then on change: "Enter your name", "Enter an email address like name@example.co.za", "Choose a topic", "Write a message of at least 10 characters", "Tick this to continue".
* Working: button keeps its width, spinner and "Working", fields read only.
* Success: the form card is replaced by a success card (56 circle, success tick), H1 "Message sent", paragraph "Thank you. We will reply to the email you gave us.", a reference line in Tag style "Reference a1b2c3d4", and a secondary button "Back to home" (a member sees "Back to dashboard"). The same words go to a polite live region.
* Bot check failed: "We could not check that you are human. Try again."
* Rate limited: banner "Too many attempts. Try again in 0:45." with a countdown, button disabled.
* Server error: error banner "We could not send that. Your message is still here. Reference a1b2c3d4."
* Offline: warning banner, button disabled, values kept.

**Behaviour and copy.**
* Focus starts on the H1, then the first field. Enter does not submit from the text area.
* The sender receives an automatic email with the reference.
* Messages are not shown back to anyone but staff. The page stores only what the person typed, for the retention period in the privacy notice.
* Key copy: "Talk to us", "Send message", "Message sent", "Other ways to reach us".

**Dark theme.** Input fill #111823, border #6F7886, focus ring #C8A56A. Help card #111823, well #172130. Success tick #6CCBA0. Primary button brass #C8A56A with #0B1017 label.

**Board notes.** No board. Built from the Auth board fields and the R6 two column pattern of registration. Needs a board for the help card and the sent state. The details in brackets come from the company and the attorney.

### P14 Not found
* Route `/404` (any unknown address, also shown for a record the person may not see so that it does not confirm it exists). Visible to everyone. Source: Board (States, "404" card). Tags: none given on the board, the page serves every route.

**Intention.** Say plainly that the page is not there and put the person back on a path. Nobody should feel they did something wrong. Success is one press to a place that works.

**Desktop, 1024 px and wider.** Layout R5 with a large state card.
1. Skip link, then the shell by state: R2 member shell (64 px top bar, links, avatar) when signed in, R1 public header otherwise.
2. The card sits 64 px below the header, centred, width 480, raised, 1 px hairline, radius 16, padding 32, minimum height 380, gap 14, start aligned.
3. Numeral "404" in Score style (64 / 1, 700, minus 0.04 em), brass (#7A5A1E light, #C8A56A dark), decorative and hidden from screen readers.
4. H1 in H2 card style (24 / 1.15, 700): "We could not find that page".
5. Body card paragraph: "The link may be old, or the page may have moved."
6. Actions, 12 px apart. Signed in: primary "Go to dashboard" (44 high minimum, padding 0 20) goes to /app. Public: primary "Go to home page" goes to /, and secondary "See pricing" goes to /pricing.
7. Small line (14, textMuted), public variant only: "Looking for something else? Contact us." with "Contact us" as an underlined link.
8. Footer as P01.

**Tablet, 768 to 1023 px.**
1. Header 64 px. Card 480, top margin 40, padding 32, minimum height 380.
2. Same order as desktop, buttons side by side.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Header 56 px (R2 phone bar with the bottom tab bar when signed in, R1 with menu button otherwise).
2. Card full width minus 32, top margin 24, padding 24, minimum height 320, gap 14.
3. "404" at 56 px, H1 24 px, paragraph 16 px.
4. Buttons stacked, full width, 48 high, 12 px apart, primary first.
5. At 320 the card is 288 wide and nothing scrolls sideways.

**States.**
* Public: home page button and pricing button.
* Signed in: dashboard button, the member shell stays so the tabs still work.
* Signed in staff: the button goes to the staff home (/marker or /admin).
* Offline: warning banner with "Try again". The page is cached.
* A route that exists but the person may not open (403) shows the same card so the page does not confirm that it exists, with the H1 unchanged.

**Behaviour and copy.**
* The page returns an HTTP 404 status and has a robots noindex meta tag. Title "Page not found".
* Focus moves to the H1. Tab order: primary, secondary, footer.
* Key copy: "We could not find that page", "The link may be old, or the page may have moved.", "Go to dashboard".

**Dark theme.** Card #111823, numeral #C8A56A, hairline rgba(236,231,219,0.10). Primary button brass with #0B1017 label.

**Board notes.** Matches the States board 404 card (numeral, title, sentence, one button) and its tag "Public and signed in variants". The public variant's second button, the contact line and the staff variant are added.

### P15 Something went wrong
* Route: not a route. It is the error boundary shown in place of any page that fails to draw. Visible to everyone. Source: Board (States, "Something went wrong" card). Tags: none given on the board.

**Intention.** Keep trust when something breaks. The person is told their work is saved, given a reference they can quote, and one button to try again. No stack trace, no jargon, no blame.

**Desktop, 1024 px and wider.** Layout R5 with a large state card.
1. The shell stays if it is still working (R2 or R1). If the shell itself failed, a minimal header is drawn by the boundary: wordmark "LM Legal" at 18 px 700, 64 px high, hairline rule, no links.
2. The card sits 64 px below the header, centred, width 480, raised, 1 px hairline, radius 16, padding 32, minimum height 380, gap 14, start aligned.
3. Icon holder, 56 circle, 1 px error border (#A32A2A light, #F08A8A dark), 24 px circle with an exclamation mark in error colour, stroke 1.6, hidden from screen readers.
4. H1 in H2 card style (24 / 1.15, 700): "Something went wrong".
5. Body card paragraph: "Your work is saved. Try again, and if it keeps happening quote this reference when you contact us."
6. Reference line, Tag style (Geist Mono 12, textMuted): "Reference a1b2c3d4", with a small icon button "Copy reference" 44 by 44 beside it. Copying announces "Copied".
7. Actions, 12 px apart: primary "Try again" (44 high minimum, padding 0 20), secondary "Go to home page" (signed in: "Go to dashboard").
8. Small line: "Still stuck? Contact us and give the reference." with "Contact us" as an underlined link to /contact.
9. Footer as P01 if the shell is working.

**Tablet, 768 to 1023 px.**
1. Header 64 px, or the minimal header. Card 480, top margin 40, padding 32, minimum height 380.
2. Same order as desktop. Buttons side by side.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Header 56 px, or the minimal header at 56 px.
2. Card full width minus 32, top margin 24, padding 24, minimum height 320.
3. H1 24 px, paragraph 16 px. Reference line wraps if needed, the copy button stays 44 by 44.
4. Buttons stacked, full width, 48 high, 12 px apart, primary first.
5. At 320 nothing scrolls sideways.

**States.**
* Default: as above.
* Trying again: "Try again" shows "Working" and reloads only the part that failed. If it still fails the card stays with a new reference.
* Offline: title "You are offline" and paragraph "Your work is kept on this device. Try again when you are back online." with the same button. This is a variant of the card, not a failure.
* Failure in a single card on a page (a widget): a smaller inline card with the same words and a "Try again" button, the rest of the page stays usable.
* Server unavailable (maintenance): paragraph "We are working on it. Your work is saved." with no reference.

**Behaviour and copy.**
* The reference id is eight characters from the server log and is never made of personal data. The stack trace stays in the logs.
* Focus moves to the H1. The card is announced politely.
* A draft in the memo editor is saved to the device before the boundary draws, which is why the page can say "Your work is saved".
* Key copy: "Something went wrong", "Your work is saved. Try again, and if it keeps happening quote this reference when you contact us.", "Try again".

**Dark theme.** Card #111823, icon border and mark #F08A8A, reference text #8E8B80. Primary button brass #C8A56A with #0B1017 label.

**Board notes.** Matches the States board card (error icon, title, sentence, reference tag, "Try again", and the note "Error boundary, no stack traces shown"). Added: the copy button, the second button, the contact line and the offline and maintenance variants. The claim "Your work is saved" depends on the autosave rule being true for every screen and must be checked in the build.

### P16 Session expired
* Route `/signin?expired` (also shown as a sheet when a request returns 401 inside the app, see section 9). Visible to a person whose session ended. Source: Board (Security, "Session expired" card). Tags: AC4, AC5.

**Intention.** Tell the person they were signed out for their own safety, assure them their draft is safe and let them continue where they left off. It should feel like a pause, not a failure. Success is a sign in that returns to the same matter.

**Desktop, 1024 px and wider.** Layout R5 centred card.
1. Skip link, then R1 public header, 64 px, not sticky.
2. Card 64 px below the header, width 480, raised, 1 px hairline, radius 16, padding 28, gap 14.
3. Eyebrow "Session expired" in brass.
4. H1 in H2 card style "You were signed out".
5. Warning banner (8.9): bold lead in warning colour (#8A5A00 light, #E3B35A dark) "For your safety." then "You were idle for 30 minutes. Your draft was saved before you left." The idle minutes come from the setting. The draft sentence appears only if a draft was saved.
6. Field "Email address", 44 high, type email, filled with the address of the last session (kept in memory for this tab only), editable.
7. Field "Password": 44 high, show toggle 44 by 44, current password autocomplete.
8. Primary button "Sign in and return to Week 7", full width, 48 high. "Week 7" is the title of the matter or page the person left. If there is no return place the label is "Sign in".
9. Small line: "Forgot your password? Reset it" as on P06.
10. Footer as P01.

**Tablet, 768 to 1023 px.**
1. Header 64 px. Card 480, top margin 40, padding 28.
2. Same order as desktop. The button label may wrap to two lines, the button grows to fit.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Header 56 px with menu button.
2. Card full width minus 32, top margin 24, padding 24.
3. Fields full width, 44 high. Banner text 15 px.
4. "Sign in and return to Week 7" is full width, 48 high, inline, the label wraps to two lines on narrow widths.
5. At 320 the banner and button label wrap, nothing scrolls sideways.

**States.**
* Default: as above, email prefilled when known, focus in the password field.
* Validation, working, wrong details, rate limited and offline: as P06.
* Draft not saved: the banner reads "For your safety. You were idle for 30 minutes." and a second line "Part of your last change may not have been saved. We will show you what we have when you return."
* Staff account: after the password the person goes to P07, then returns to where they were.
* Session ended on another device or by a password change: the banner reads "For your safety. You were signed out because your password changed." with the same fields.
* Paused after too many attempts: goes to P17.
* Success: goes to the validated return place.

**Behaviour and copy.**
* Focus goes to the password field when the email is known, otherwise the email field. The banner is announced politely on arrival.
* The return place is stored as a relative path and checked before use. Any draft in the browser is kept until the person returns, then merged with the server copy.
* Key copy: "You were signed out", "For your safety. You were idle for 30 minutes. Your draft was saved before you left.", "Sign in and return to Week 7".

**Dark theme.** Warning banner border and lead #E3B35A, fill #111823. Inputs fill #111823, border #6F7886. Primary button brass #C8A56A with #0B1017 label.

**Board notes.** Matches the Security board card "Session expired" (eyebrow, title, warning banner, two fields, button). Added: the unsaved draft, password changed and staff variants. The in app sheet version (re authenticate in place) is described under overlays, not here.

### P17 Sign in paused
* Route `/signin?locked`. Visible to a person who has made too many wrong attempts. Source: Board (Security, "Too many attempts" card). Tags: AC2, AC6.

**Intention.** Slow things down without making the person feel like a suspect. They need to know it is temporary, how long, and what they can do at once. Success is either a reset password link or a calm return after the wait.

**Desktop, 1024 px and wider.** Layout R5 centred card.
1. Skip link, then R1 public header, 64 px, not sticky.
2. Card 64 px below the header, width 480, raised, 1 px hairline, radius 16, padding 28, gap 14.
3. Eyebrow "Too many attempts" in brass.
4. H1 in H2 card style "Take a short break".
5. Error banner (8.9, error colour #A32A2A light, #F08A8A dark): bold lead "Sign in is paused for 10 minutes." then "We saw several wrong attempts for this email address."
6. Countdown line, Body card, text colour weight 600, tabular figures: "You can try again in 9:41". It counts down once a second on screen but a screen reader hears it only at the start and every 60 seconds ("9 minutes left"), and at the end ("You can sign in again").
7. Body card paragraph: "You can reset your password now, or try again later. If an account uses this address, we have emailed it."
8. Button row, 12 px apart: primary "Reset password" (goes to /forgot) and secondary "Back" (goes to /signin, which stays paused until the time is up). Each 44 high minimum, padding 0 20, radius 12.
9. Footer as P01.

**Tablet, 768 to 1023 px.**
1. Header 64 px. Card 480, top margin 40, padding 28.
2. Same order as desktop, buttons side by side.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Header 56 px with menu button.
2. Card full width minus 32, top margin 24, padding 24.
3. Banner text 15 px, countdown 17 px.
4. Buttons stacked, full width, 48 high, 12 px apart, "Reset password" first.
5. At 320 the buttons keep full width and the banner wraps, nothing scrolls sideways.

**States.**
* Counting: as above. The pause length (10 minutes) comes from settings.
* Ended: the banner turns to an info banner "Heads up. You can sign in again.", the countdown line is removed, the primary becomes "Sign in" and goes to /signin.
* Pause on a second step code (staff): the banner reads "Sign in is paused for 5 minutes. We saw several wrong codes." and the paragraph adds "Use a recovery code or ask an owner to reset your second step."
* Opened with no pause in force: the person is sent to /signin.
* Rate limited reset request: as P08.
* Offline: warning banner, buttons stay usable.

**Behaviour and copy.**
* The pause applies to the email address and the network address together, so it cannot be used to check whether an account exists. The page reads the same for an address with no account.
* Focus goes to the H1. The banner and the countdown start are announced politely.
* The email to the address is sent only if an account exists, and says that a wrong attempt was made and how to reset.
* Key copy: "Take a short break", "Sign in is paused for 10 minutes.", "Reset password", "Back".

**Dark theme.** Banner border and lead #F08A8A on #111823. Primary button brass #C8A56A with #0B1017 label. Secondary border #6F7886.

**Board notes.** Matches the Security board "Too many attempts" card (eyebrow, title, error banner, paragraph, two buttons). Overruled: the board says "We saw several wrong attempts on this account" and "We have emailed the account owner". That would confirm that an account exists and "account owner" clashes with the Owner role, so the copy is neutral ("for this email address", "If an account uses this address, we have emailed it"). The live countdown is added.

### P18 Accept staff invite
* Route `/invite/:token`. Visible to a person holding a valid invite for a marker or an administrator. Members never use this page, they join through P03. Source: Board adapted (Auth, "Sign up by invite" card). Tags: AC1, AC3, AC9, CP1.

**Intention.** Let a new marker or administrator set up their account from an invite in one short step, and know what happens next. It should feel official and brief. Success is "Create account" with no errors, followed by sign in and, for administrators, the second step setup.

**Desktop, 1024 px and wider.** Layout R5 centred card.
1. Skip link, then R1 public header, 64 px, not sticky.
2. Card 64 px below the header, width 480, raised, hairline, radius 16, padding 28, gap 14.
3. Eyebrow "Staff invite" in brass (the board eyebrow reads "Sign up by invite").
4. H1 in H2 card style "Set up your account".
5. Role pill at the start of its line, 13 px 600, padding 4 10, radius 99, 1 px brass outline: "Marker" or "Administrator". Beside it a Small line "Invited by [INVITER NAME]".
6. Field "Invited email": 44 high, type email, read only, fill sunken, border hairline, text textSecondary. Helper "This is the address your invite was sent to."
7. Field "Full name": 44 high, name autocomplete, placeholder "Full name".
8. Field "Choose a password": 44 high, show toggle 44 by 44, new password autocomplete, helper "At least 12 characters. A phrase works well." Strength meter (6 px, sunken track, success fill) and the line "Strong. Not found in known leaks." when strong.
9. Small line (board text): "By continuing you accept the terms and the privacy notice, in line with POPIA." with "terms" and "privacy notice" as underlined links that open in a new tab ("opens in a new tab" for screen readers). Because it is a staff account, this is an agreement by continuing, with no tick box, as on the board.
10. Primary button "Create account", full width, 48 high.
11. Small line for administrators only: "Next you will set up a second step for signing in." For markers: "Markers see work without student names until a mark is published."
12. Footer as P01.

**Tablet, 768 to 1023 px.**
1. Header 64 px. Card 480, top margin 40, padding 28.
2. Same order 3 to 11. Footer as P01 tablet.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Header 56 px with menu button.
2. Card full width minus 32, top margin 24, padding 24, gap 14.
3. Role pill and inviter line stack, pill first.
4. Fields full width, 44 high, 16 px text. "Create account" full width, 48 high, inline (not sticky).
5. At 320 the legal line and helper text wrap, nothing scrolls sideways.

**States.**
* Checking the invite: a skeleton card (three sunken bars and a 48 high bar), shimmer 1.4 seconds.
* Default: invited email filled and locked, the other fields empty.
* Validation: on blur then on change. "Enter your full name", "Use at least 12 characters", "This password has appeared in a known leak. Choose another." A summary banner lists the errors as links on a failed submit and focus moves to its first link.
* Working: button keeps its width, spinner and "Working".
* Invite expired, used or withdrawn: a state card (56 circle with a clock icon, error border), H1 "This invite is no longer valid", paragraph "Ask the administrator who invited you to send a new one.", secondary "Go to sign in". The page does not say which of the three it is.
* Already has an account: the same neutral invalid card, with the secondary "Go to sign in".
* Rate limited: banner "Too many attempts. Try again in 0:45." with a countdown.
* Offline: warning banner, button disabled, values kept.
* Success: the person is taken to /signin with a success banner "Account created. Sign in to continue." A marker then signs in as P06. An administrator is sent from sign in to the two step setup (A14) before any admin screen.

**Behaviour and copy.**
* The token is read once, then removed from the address bar. The invite is single use and expires after [INVITE LIFETIME] days (setting).
* The invited email cannot be changed here. To use another address the administrator sends a new invite. Because the invite reached that inbox, the address counts as confirmed, and the account is still not signed in until the person signs in. This confirmation rule is a decision for the owner to confirm.
* Focus starts on the "Full name" field. Tab order follows the visual order. Enter submits.
* Key copy: "Set up your account", "This is the address your invite was sent to.", "By continuing you accept the terms and the privacy notice, in line with POPIA.", "Create account".

**Dark theme.** Inputs fill #111823, border #6F7886, locked email fill #172130. Pill outline and eyebrow #C8A56A. Primary button brass with #0B1017 label. Strength fill #6CCBA0.

**Board notes.** Adapted from the Auth board "Sign up by invite" card (invited email, full name, password with the 12 character helper, POPIA line, "Create account"). The board imagines invites for everyone, but the business plan makes member registration public and paid (P03), so this page serves only marker and administrator invites. Added: the role pill, the inviter line, the invalid invite card and the next step line. The page assumes administrators send invites from A09, which lists "Members and invites" and needs a matching role field in the invite form.

## 12. Payment and onboarding screens

### M01 Payment and proof
* Route /app/payment/:orderId. Visible to a signed in member whose email is verified and who owns the order (a 403 card for anyone else). Source: Derived, from the intent for S12 and the Submitted and Main (Part 2) banner, receipt and dialog styles. Tags: PY1 PY2 PY3 PY4 PY5 SB1 CP2 NT1.

**Intention.** This is the most important onboarding screen. The member has just joined and is about to move money, so it must feel calm, exact and honest. It shows what to pay, the reference that lets us match the payment, where to send it, and then two clear ways to send proof. Success is a proof sent with the right reference and no doubt about what happens next, including that upload access is provisional.

**Desktop, 1024 px and wider.** R2 member shell in its limited form with R6 two column form page. The inner width is capped at 1120. Page side padding 32, top padding below the bar 40, gap between stacked blocks 22.
1. Top bar, 64 high, canvas, hairline rule below. Wordmark "LM Legal" at the left, then no member links (the member has no entitlement yet), then a "Help" link (15 px textSecondary, 44 high) and the avatar circle (36, sunken, initials) pushed right. The avatar menu holds Account and data, Theme and Sign out.
2. Page header block, full inner width, gap 6. Eyebrow "Order a1b2c3d4" in Eyebrow style (Geist Mono 13, brass #7A5A1E light, #C8A56A dark). H1 "Pay and send your proof" (34 / 1.1, text). Intro in Body (17, textSecondary), 60 to 75 characters wide: "Pay by EFT using your own reference, then send us proof. It takes about five minutes."
3. Two columns start here, 24 gap. Left column 60 percent (about 664 at a 1120 inner width). Right column 40 percent (about 432), sticky 88 below the viewport top.
4. Left, step indicator, 56 high, no card. Two steps in a row joined by a 2 px hairline line 48 wide. Each step is a 28 circle (1.5 px brass border, number 13 px 600 in brass) followed by a Label style word: "Step 1 Pay" and "Step 2 Send proof". The current step has a filled brass circle with canvas coloured number and label in text colour, weight 600. A done step shows a 14 px tick in the circle. The indicator is a navigation aid: each step is a link (44 high hit area) that scrolls to its card. It marks Step 2 current when the proof card is mostly in view.
5. Left, instruction card (8.3), raised, hairline, radius 16, padding 24, gap 14. Top: H2 "Pay by EFT" (22 / 1.2 600).
6. Amount block inside the card. Small label "Amount to pay" (Label, 14 textSecondary). Amount "R699.00" in Stat size 40 / 1, Geist Mono 500, text colour, tabular figures. Below it Small text (14, textMuted): "12 month plan. This is the exact amount, with no extra fees from us."
7. Reference block, a well on sunken (#E9E1CD light, #172130 dark), radius 12, padding 16, 12 gap, 1 px hairline. Label "Your payment reference". The reference in Geist Mono 500 at 28 / 1.2, tracking plus 0.04 em, text colour, grouped in fours with thin spaces: "LM4K 7F3A 91C2". To its right a Copy button (small secondary, 44 high, 96 wide, copy icon 20 and the word "Copy"). The reference stays on one line at this width. The grouping is visual only. The copied value has no spaces.
8. Notice banner (8.9, warning, dense 14 px), radius 12, 1 px warning border (#8A5A00 light, #E3B35A dark), raised fill. Text: "**Use this exact reference.** If it is missing or different we cannot match your payment." First words in bold warning colour.
9. Banking details list, no extra card, inside the instruction card. Heading Label style "Pay into this account". Five rows, each minimum height 56, 1 px hairline top rule (none on the first row). Left: label in Small (14 textMuted), 160 wide. Middle: value in Geist Mono 500 16, text colour. Right: Copy button (small secondary, 44 high, 88 wide). Rows in order: "Bank" [BANK NAME], "Account name" [ACCOUNT NAME], "Account number" [ACCOUNT NUMBER], "Branch code" [BRANCH CODE], "Account type" [ACCOUNT TYPE]. All values come from settings, never typed on the screen.
10. Below the instruction card, 22 gap, the proof card, raised, radius 16, padding 24, gap 14. H2 "Send your proof" (22). Intro Body card (16): "Choose one way. You can only use one for this order."
11. Option cards, a radio group labelled by the H2, two cards stacked with a 12 gap. Each card is a radio option (8.2): minimum height 76, radius 12, 1 px controlBorder, raised, padding 14 16, a 20 px radio circle at the left. Title 16 600 text, description 14 textMuted. Card one: "Upload now for immediate access", description "Get provisional access straight away while we check your payment." Card two: "I will email it", description "Send it from your own email. We activate you within 24 hours of receiving it." Selected: 2 px brass border, 6 px brass ring in the radio. At first load neither is selected and the panel below is not shown.
12. Upload panel, shown when card one is selected, 16 gap below the cards, enters with a 160 ms cross fade. Inside it: a promise banner (8.9, warning, 15 px): "**Provisional access.** You get access straight away while we verify your payment. We may withdraw access if the payment is not received or the document is not valid."
13. Dropzone (8.2): raised, 2 px dashed controlBorder, radius 16, padding 24, minimum height 176, centred. Upload icon 24, text "Drop your file here or choose a file" (16 text), Small helper "PDF, PNG or JPG, up to 5 MB." Under it a secondary button "Choose a file" (44 high). On drag over the border turns brass. The whole zone is a button for keyboard users.
14. File row, appears under the dropzone after a file is chosen. Card, raised, radius 12, 1 px hairline, padding 12 16, minimum height 64, gap 12. Left: file icon 24. Middle: file name 15 600 text (middle truncated), second line Small "proof.pdf, 1.2 MB". Right: a status pill (8.4) then a 44 by 44 icon button (remove, or retry when it failed). Under the content a 6 px progress bar (track sunken, fill brass) shows only while uploading. States: "Uploading 62%" (brass pill), "Checking" (brass pill with a small spinner, 16), "Ready" (success pill, #1F6B4A light, #6CCBA0 dark), "Rejected" (error pill, #A32A2A light, #F08A8A dark) with a reason line under the name in Small error colour and a "Replace file" small secondary button.
15. Upload action row: primary button "Send proof and get access", minimum height 48, radius 12, disabled (disabledFill, textMuted label) until the file shows Ready. Working state: spinner and "Working", same width.
16. Email panel, shown when card two is selected, replaces the upload panel. Contents: an info banner (8.9): "**What happens next.** We activate your account within 24 hours of receiving your proof." Then a row with Label "Send your proof to", the address [PROOF EMAIL ADDRESS] in Geist Mono 16 and a Copy button. Then a checklist in Body card: "Attach your proof of payment." and "Put your reference in the subject line: LM4K 7F3A 91C2." Then primary button "I will email my proof", minimum height 48. Pressing it records the choice, sends the automatic email and opens the dialog O02.
17. Right column, order summary card, sticky. Raised, radius 16, padding 24, gap 12. H3 "Your order" (17). Tag line "Order a1b2c3d4" (Tag style, 12 Geist Mono, textMuted). Rows in the receipt style (Submitted board key and value rows): padding 12 0, 1 px hairline top rule, 15 px textSecondary label left and value in text colour 600 right. Rows: "Plan" "12 months", "Covers" "[START DATE] to [END DATE]" (dates are set when access starts and the row says "From the day we activate you" until then), "Amount" "R699.00". Then Label "What is included" and four lines with 16 px tick icons: "Weekly practical matters for the paid period", "Marker feedback with a mark out of 20", "Your progress and portfolio", "Model answers when their release rule is met". Last row, brass large number is not used. A Small note: "Prices are set by us and shown here as read only."
18. Right column, help card below the summary, 16 gap. Raised, radius 16, padding 20, gap 10. H3 compact (16) "Need a hand?". Body dense: "Paid the wrong amount or lost your reference? Tell us and we will sort it out." Link "Contact us" (44 high). Small: "Replies within [SUPPORT RESPONSE TIME]." If the two cards together are taller than the viewport minus 88, the column stops being sticky.
19. Footer, public footer links (Privacy, Terms, Contact) in Small at 40 below the content.

**Tablet, 768 to 1023 px.** R2 top bar as on desktop. Side padding 24. R6 tablet: two columns at 62 and 38 percent with a 20 gap (about 434 and 266 at 768). The summary is sticky at 88 below the top.
1. Top bar as on desktop with Help link.
2. Header block: eyebrow, H1 at 34, intro.
3. Step indicator as on desktop, 52 high.
4. Left column: instruction card with padding 20. Amount at 36. Reference at 24 px so that "LM4K 7F3A 91C2" fits on one line at 434 inner width, with the Copy button under it, full width of the well, 44 high. Bank rows stack: label above value (Small then mono 16), Copy button at the right of the value row, 88 wide.
5. Proof card padding 20. Option cards stacked, minimum height 76. Dropzone minimum height 160. File row as desktop but the status pill moves under the name when the row is narrower than 400.
6. Right column 266 wide: the order summary only shows plan, amount and a "What is included" list collapsed under a 44 high disclosure button "What is included". Help card stays but with the body text shortened to one line plus the link.
7. Footer as desktop.

**Phone, 360 to 767 px (board frame 390 by 844).** R6 phone: one column, 16 gutters, top padding 20, gap 14. Member bar of 56 high, bottom tab bar is not shown (the member has no entitlement), so the page uses the full height.
1. Top bar 56 high, wordmark "LM Legal" 17 px 700 at the left, initials "MN" 14 px textMuted at the right, hairline rule below.
2. Order summary first, collapsed to one line bar: raised, radius 16, 1 px hairline, minimum height 56, padding 0 16. Left "Order total" Small, centre "R699.00" in Geist Mono 500 17, right a 24 px chevron. The whole bar is a 56 high button with aria expanded. Expanded, it shows the plan, covers, amount rows and the included list inside the same card, 16 padding.
3. Eyebrow and H1 "Pay and send your proof" at 26 / 1.1, intro in Body dense (15).
4. Step indicator, 48 high, compact: circles 24, labels "Pay" and "Send proof" in 14 px.
5. Instruction card, padding 16. Amount at Stat phone size 30. Reference well padding 14: the reference at 22 px Geist Mono, wraps by group if needed (two groups per line at 320). Under it a Copy button full width, 48 high. The warning notice follows in 14 px.
6. Bank rows are stacked blocks: Small label, mono value 16 (wraps at any point if needed, never clipped), and a Copy button 44 high at the right of the value line. Row minimum height 76.
7. Proof card, padding 16. Option cards full width, minimum height 76, 12 gap. The upload panel dropzone is 160 high with two buttons stacked and full width: "Choose a file" and "Take a photo" (opens the camera, shown only where the device offers capture). File row 72 minimum high, name wraps to two lines, status pill under the name, icon button 44 at the right.
8. Sticky action bar (section 6): 72 high, 16 padding, hairline top rule, canvas background, bottom safe area added. It appears once an option card is chosen and holds only the primary action: "Send proof and get access" (disabled until Ready) or "I will email my proof". Content gets 88 px of bottom padding so nothing is hidden.
9. Help card, then footer links stacked as 44 high rows.
10. Dialog O02 becomes a bottom sheet, see Behaviour. At 320 wide the reference wraps into three lines of one group each at 22 px, the amount drops to 28 and nothing scrolls sideways. At 200 percent text size the order summary bar becomes a stacked two line bar.

**States.**
* Loading: skeleton (8.12) for the header, the instruction card (amount bar 40 high, reference bar 56 high, five 12 high rows) and the summary. Copy and proof controls are not rendered until the API answers, so nobody pays against a missing reference.
* Default, no proof yet: as above, no option selected, no panel.
* Upload chosen, no file: dropzone empty, action button disabled.
* Uploading, Checking, Ready, Rejected: file row states in item 14. Rejected reasons: "This file is bigger than 5 MB.", "We can only read PDF, PNG or JPG files.", "This file could not be opened. Try saving it again.", "This file did not pass our safety check. Choose a different one." Each has Replace file.
* Upload failed (network): row shows error pill "Failed" with "Retry" icon button, error banner above: "**Not uploaded.** We could not reach the server. Try again."
* Working: Send button shows the spinner and "Working", the rest of the page stays readable and the dropzone is inert.
* Email chosen, success: dialog O02 opens, then the page leaves to M03.
* Upload success: navigates to M02.
* Order already has a proof: the page redirects to M02 (uploaded) or M03 (emailed), or to M04 if payment was rejected.
* Order verified: redirect to the dashboard with a success toast.
* Order cancelled or past its hold period: card "This order is no longer open" with a primary button "Start a new order" (leads to P02).
* Offline: full width warning banner under the top bar "You are offline. Your work is kept on this device." with Try again. Copy still works, send is disabled.
* Rate limited (429): warning banner "Too many tries. Please wait 30 seconds." with a live countdown, send disabled.
* Not found or not yours: 404 or 403 card (R5).
* Session ended while uploading: the sheet from P16 opens over the page and the file is kept.

**Behaviour and copy.**
* Copy buttons write to the clipboard and swap the label to "Copied" with a tick for 2 seconds. A polite live region announces "Reference copied", "Account number copied" and so on. Copy of the reference writes "LM4K7F3A91C2" without spaces. If the clipboard is blocked the value is selected and the live region says "Press Ctrl C to copy".
* Amount, reference and all bank details are read only from the API. The member can never edit them.
* Option cards use radio semantics: arrow keys move between them, Space selects. Selecting one moves focus nowhere and announces "Upload option selected, upload form shown".
* Dropzone: Enter or Space opens the file picker. Drag and drop works. Only one file at a time. Choosing a new file replaces the old row.
* The file is checked on the device (type and size) before upload, then by the server scan. Status text is announced politely: "Uploading", "Checking your file", "File ready", "File rejected, reason".
* Send is enabled only on Ready. On success the API creates the provisional entitlement and the page goes to M02.
* State always comes from the server, so leaving and coming back is safe. No access is shown until the API reports an entitlement.
* Focus order: skip link, wordmark, Help, avatar, step links, reference Copy, bank Copy buttons in order, option cards, panel controls, send button, help link, footer. After navigation focus goes to the H1.
* The dialog O02. Opens after "I will email my proof". Width 560, raised, hairline, radius 20, padding 28, gap 14, shadow 0 12 px 40 px rgba(0,0,0,0.18), centred on the scrim (rgba(11,23,38,0.48) light, rgba(0,0,0,0.60) dark). Top: a 56 circle with a clock icon (brass border, brass icon). Title (H3 17 600) "We will activate your account within 24 hours". Body 16 textSecondary: "Once we receive your proof of payment we check it and activate your account, usually well within 24 hours." Then a short list with ticks: "We have sent you an email with these details.", "Please send your proof to [PROOF EMAIL ADDRESS].", "Put your reference in the subject line." Then the reference "LM4K 7F3A 91C2" in Tag style and Small "You can close this and come back at any time." One action at the bottom right: primary "Got it", 44 high. Focus is trapped, Escape closes, focus lands on Got it, and closing goes to M03. On phones it is a bottom sheet: full width, radius 20 on the top corners, padding 24 plus safe area, "Got it" full width 48 high. The dialog appears once per order. The same promise is repeated in the automatic email.
* Key copy lines: "Use this exact reference." "You get access straight away while we verify your payment. We may withdraw access if the payment is not received or the document is not valid." "We will activate your account within 24 hours of receiving your proof."

**Dark theme.**
* Primary button is brass (#C8A56A) with a near black label (#0B1017). Reference well uses sunken #172130 on raised #111823. Dropzone dashed border #6F7886, brass on drag over (#C8A56A). Warning and info banners keep raised fill with #E3B35A and #8FB8E8 borders and text. Dialog keeps its shadow and hairline; the scrim is rgba(0,0,0,0.60). No other shadows.

**Board notes.** No board exists. Built from the intent for S12 (in m1.md) and the Part 2 shared components (banners, dialog, toast) and the Submitted receipt rows. Needs a board for: the step indicator, option cards, dropzone and file row states, the collapsed phone summary bar, and the O02 dialog. Overruled or added versus older intent: access is described as provisional for uploads and as within 24 hours for email, per the business plan; the amount sits at Stat size.

### M02 Proof received
* Route /app/payment/:orderId/done. Visible to the signed in owner of the order who has uploaded a proof and holds a provisional entitlement. Source: Derived, using the Submitted receipt card and banner styles. Tags: PY4 PY5 SB4 NT1.

**Intention.** A moment of relief and clarity. The member has uploaded proof and is in. They should know they have access now, that it is provisional until an administrator verifies the payment, and what to do next. Success is a click on Go to my dashboard.

**Desktop, 1024 px and wider.** R2 member shell with R5 centred card page, card width 480.
1. Top bar 64 high with wordmark and links Dashboard, Matters, Progress, Notifications (the entitlement exists, so the full shell shows) and avatar.
2. Provisional banner (8.9 full width), directly under the bar: radius 0, 1 px warning border top and bottom, raised fill, warning icon 20, text 15: "**Provisional access.** We are checking your payment. We may withdraw access if the payment is not received or the document is not valid." Not dismissible.
3. Card, centred, top margin 64 below the banner, raised, hairline, radius 16, padding 28, gap 14, left aligned.
4. Eyebrow "Proof received" (Eyebrow style, brass).
5. Success mark: 56 circle, 1.5 px success border (#1F6B4A light, #6CCBA0 dark), tick stroke 2.2 in success. A drawn tick animation of 400 ms, static under reduced motion.
6. H1 "Thank you. You have access now." Page title style H2 card (24 / 1.15 700).
7. Body (16): "We are verifying your payment. Your access is provisional until then. We will email you when it is confirmed."
8. Receipt list, full card width, rows in the Submitted style: padding 12 0, 1 px hairline top rule, label textSecondary 15, value text 600. Rows: "Reference" "LM4K 7F3A 91C2" (Geist Mono), "Amount" "R699.00", "Plan" "12 months", "Uploaded" "Fri 6 Nov, 14:02", "Status" with a warning pill "Provisional".
9. Button row, 12 gap: primary "Go to my dashboard" (48 high) and secondary "View my order" (48 high, leads to M03 in read only mode showing the timeline).
10. Small line (14 textMuted): "Wrong file? Contact us and we will help."
11. Footer links.

**Tablet, 768 to 1023 px.** Same shell. Banner full width with 24 side padding. Card width 480, top margin 40, padding 28. Buttons side by side. Tick animation and receipt as desktop.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Top bar 56 high: wordmark, initials. Bottom tab bar 56 high (Home, Matters, Progress, Alerts) because the member now has an entitlement.
2. Provisional banner full width, 14 px text, 12 16 padding, two to three lines.
3. Card full width minus 32, top margin 24, padding 24, gap 14. Same content, H1 at 24.
4. Receipt rows stack label over value only below 340 wide; otherwise two columns.
5. Sticky action bar is not used. The buttons stack full width, 48 high, primary first, 12 gap.
6. At 320 the reference wraps by group. At 200 percent text the buttons keep their full width.

**States.**
* Default as above.
* Loading: skeleton card with a 56 circle, three bars and the receipt rows.
* Still scanning: if the scan is not finished the pill says "Checking" and the H1 reads "Thank you. We are checking your file." The Go to my dashboard button is enabled only once the entitlement exists, with the line "Hold on, this takes a few seconds."
* Scan failed after submit: redirect to M04.
* Verified by an administrator (visit later): the banner disappears, the status pill becomes "Verified" in success, H1 "Your payment is verified."
* Offline: offline banner with Try again. Rate limited: calm message with countdown.
* Not found or not yours: 404 or 403 card.

**Behaviour and copy.**
* Focus moves to the H1 on arrival and the tick area is a polite live region reading "Proof received. You have access now."
* Download receipt is not offered here. The receipt rows are copyable text.
* Keyboard order: skip link, bar links, banner (no controls), Go to my dashboard, View my order, footer.
* Key copy: "Thank you. You have access now." and "We are verifying your payment. Your access is provisional until then."
* The page is safe to refresh. It reads the order each time.

**Dark theme.**
* Success border and tick #6CCBA0, warning banner border and text #E3B35A, primary button brass #C8A56A with label #0B1017. Card raised #111823 on canvas #0B1017.

**Board notes.** No board. Built from the Submitted board (success circle, receipt rows) and the Part 2 banner style. Needs a board for the full width provisional banner placement.

### M03 Waiting for activation
* Route /app/payment/:orderId/pending. Visible to the signed in owner of an order where proof has been chosen by email, or the owner viewing the order status. Source: Derived. Tags: PY4 PY5 NT1 AC8.

**Intention.** Turn waiting into confidence. The member chose to email their proof, so they have no access yet. They must know what happens next and by when, and that they do not need to do anything but send the email. Success is that they close the page without worry.

**Desktop, 1024 px and wider.** R2 member shell in its limited form (wordmark, Help link, avatar, no member links) with R5 centred card, but the card is wider, 560, to fit the timeline.
1. Top bar 64 high, as M01 item 1.
2. Info banner, dismissible, 8.9 radius 12 inside the page (not full width), top margin 24, width 560 centred: "**Heads up.** Your account is not active yet. Public pages are still available." info border (#1F4E79 light, #8FB8E8 dark).
3. Card, top margin 24, raised, hairline, radius 16, padding 32, gap 14.
4. Clock icon holder: 56 circle, 1 px brass border, 24 px icon in brass, stroke 1.6.
5. H1 "We will activate your account within 24 hours" (24 / 1.15 700). Body: "Once we receive your proof of payment we check it and switch your account on. We will email you the moment it is done."
6. Reference block, a well on sunken, radius 12, padding 12 16: Label "Your reference" and "LM4K 7F3A 91C2" in Geist Mono 500 20 with a Copy button (44 high).
7. "What to do now" list, numbered 1 to 3 with 28 circles (brass border): "Email your proof to [PROOF EMAIL ADDRESS].", "Put your reference in the subject line.", "That is all. We do the rest." Each row 44 high minimum, 15 px.
8. Timeline, vertical, five steps, each row 44 minimum high, 20 px circles joined by a 2 px hairline line. Done: success fill with canvas tick. Current: raised with 2 px brass border. Upcoming: 1 px controlBorder circle. Steps: "Account created" (done), "Payment instructions seen" (done), "Waiting for your proof by email" (current), "We verify your payment" (upcoming), "Your account is active" (upcoming). Each has Small time stamp such as "Fri 6 Nov, 13:40".
9. Button row: secondary "I need to send the details again" (reopens the email panel of M01) and secondary "Contact support". If the member prefers to upload, a link "Upload your proof instead" (leads to M01 with the upload card selected).
10. Public links row in Small: "How it works", "Pricing", "Privacy" (these are the only other pages available).

**Tablet, 768 to 1023 px.** Card width 560 and top margin 40, padding 28. Timeline and lists identical. Buttons side by side if they fit, else stacked full width. Info banner at card width.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Top bar 56 high with wordmark and initials. No bottom tab bar until activation.
2. Info banner full width minus 32, 14 px text, dismiss button 44 by 44.
3. Card full width minus 32, padding 24, gap 14, H1 at 22.
4. Reference well with Copy button full width below the value, 48 high.
5. Timeline with 44 high rows and 8 px left offset, time stamps under the labels.
6. Sticky action bar, 72 high: primary "Check my status" (refreshes) full width. The secondary buttons sit in the page above the bar and stack full width at 48 high.
7. At 320 the reference at 18 px wraps by group. At 200 percent the timeline stays one column.

**States.**
* Default as above. Dialog O02 (described in M01) opens once, the first time the member arrives from the email option, and not again.
* Loading: skeleton card with the timeline as five bars.
* Proof received by the administrator: step 3 turns done, step 4 current, text "We have your proof. We are verifying it now."
* Verified: the page redirects to the dashboard with a toast "Your account is active. Welcome to LM Legal."
* Rejected: redirects to M04.
* Overdue (more than 24 hours since receipt): warning banner "**Taking longer than usual.** Your payment is still being checked. Contact us if you do not hear from us soon." with the Contact support button primary.
* Offline and rate limited: standard banners.
* Not found or not yours: 404 or 403 card.

**Behaviour and copy.**
* The page polls the order status every 60 seconds while it is visible and stops when hidden. A change is announced politely: "Your account is now active."
* Check my status refreshes straight away and announces "Status updated, still waiting" if nothing changed.
* Focus goes to the H1 on arrival. Keyboard order: skip link, bar, banner dismiss, Copy, links, buttons.
* The member shell is limited to this page and the public pages until the entitlement exists.
* Key copy: "We will activate your account within 24 hours" and "We will email you the moment it is done."

**Dark theme.**
* Timeline current circle border #C8A56A, done circles fill #6CCBA0 with canvas #0B1017 tick. Info banner border and text #8FB8E8. Reference well sunken #172130.

**Board notes.** No board. Built from the earlier intent for S14 and Part 2 banners and dialog. The dialog O02 is described in full in M01. Needs a board for the timeline.

### M04 Payment needs attention
* Route /app/payment/:orderId/issue. Visible to the signed in owner of an order whose proof was rejected or whose payment could not be matched. Source: Derived. Tags: PY4 PY6 AD5 NT1.

**Intention.** Handle a failure with respect. The member should understand why in plain words, feel they are not being accused, and know the single next step. Success is a new proof uploaded or a message sent to us.

**Desktop, 1024 px and wider.** R2 member shell in its limited form with R6 two column page: main column 60 percent, summary column 40 percent, sticky 88.
1. Top bar 64 high: wordmark, Help link, avatar.
2. Error banner (8.9), page width, top padding 40: "**Needs attention.** We could not verify your payment." Error border (#A32A2A light, #F08A8A dark), raised fill, error icon 20.
3. Header block, gap 6. Pill "Needs attention" (error). H1 "We could not verify your payment" (34 / 1.1). Body: "Nothing is lost. Here is what we found and what to do."
4. Left, reason card, raised, radius 16, padding 24, gap 12. H3 "Why this happened". The administrator's reason in Body card (16), in quotes style with a 2 px hairline bar at the left. Example: "The reference on the document did not match your order. The amount was R449.00 instead of R699.00." Small: "Checked by our team on Fri 6 Nov, 16:20."
5. Left, "What to do" card, padding 24. H3 "What to do". Numbered list 1 to 3, 15 px: "Check the reference is LM4K 7F3A 91C2.", "Check the amount is R699.00.", "Upload a clearer proof, or contact us if you think this is wrong."
6. Left, access line: Body dense with lock icon: "**Your access has been paused.** Your submissions and marks are safe." (shown only if an entitlement was suspended).
7. Button row, 12 gap: primary "Upload new proof" (48 high, goes to M01 upload card) and secondary "Contact support" (48 high).
8. Left, order timeline card, padding 24, vertical, same style as M03: "Account created", "Payment instructions seen", "Proof received", "Could not verify" (current, error circle), "Active". Timestamps in Small.
9. Right column, order summary card (same as M01 item 17, with Status row showing an error pill "Rejected"), and the help card.

**Tablet, 768 to 1023 px.** Side padding 24. Two columns 62 and 38 with 20 gap, summary sticky. Banner and header span the full width above the columns. Cards padding 20. Timeline card moves under the "What to do" card as on desktop. Buttons side by side.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Top bar 56 high with wordmark and initials.
2. Error banner full width minus 32, 14 px text.
3. Pill, H1 at 26, Body dense.
4. Collapsed order summary bar, 56 high, as M01 item 2, status pill inside.
5. Reason card, what to do card, access line, timeline card, each padding 16, 14 gap.
6. Sticky action bar, 72 high: primary "Upload new proof" and secondary "Contact support" side by side (each about half width), or stacked above 320 only if the labels do not fit.
7. At 320 the sticky bar shows only the primary and "Contact support" moves above it as a full width button.

**States.**
* Default: rejected with reason.
* Loading: skeleton of the banner, reason card and list.
* Reason missing: the reason card says "We did not leave a note. Please contact us and we will explain." (an administrator must write a reason, so this is a fallback).
* Resubmitted: when a new proof is uploaded, the page redirects to M02 and the pill history shows "Proof sent again".
* Access paused versus never active: the access line shows only when a suspended entitlement exists.
* Order cancelled: card "This order is closed" with "Start a new order".
* Offline, rate limited, 403, 404: standard.

**Behaviour and copy.**
* Upload new proof goes to M01 with the upload card selected. Contact support opens the contact page P13 with the order reference prefilled.
* Focus goes to the H1, and the banner is a polite live region.
* Tone: no blame words. Never "failed" or "invalid" in the headline. The word "Rejected" appears only in the pill.
* Key copy: "We could not verify your payment", "Your access has been paused.", "Upload new proof", "Contact support".

**Dark theme.**
* Banner and pill use #F08A8A on raised #111823. Primary button brass. The reason bar uses hairline rgba(236,231,219,0.10) at 2 px.

**Board notes.** No board. Built from the earlier intent for S15 and the Part 2 error banner. Needs a board for the reason card and the timeline with a failed step.

### M05 Membership not active
* Route /app/membership. Visible to a signed in member with no usable entitlement (suspended, revoked, or platform access ended). Any /app route redirects here for such a member, except the account export and data pages. Source: Board adapted (States board, "inactive" card), changed to follow the business plan. Tags: AC8 CP2 PY6 PY7.

**Intention.** Tell the member plainly that their access is paused or has ended, that their work is safe, and what they can do: renew, or take their records with them. It should feel respectful and calm, not like a locked door. Success is a Renew membership click or an export.

**Desktop, 1024 px and wider.** R2 member shell in its limited form with R5 centred card (large state card, 8.13).
1. Top bar 64 high: wordmark, then Account link and Help link (15 px textSecondary), avatar at the right. No Dashboard, Matters, Progress links.
2. Card, centred, width 480, top margin 64, raised, hairline, radius 16, padding 32, minimum height 380, gap 14, left aligned. Content aligned to the start.
3. Icon holder, 56 circle, 1 px brass border, a 24 px lock icon in brass, stroke 1.6.
4. Pill matching the reason, aligned to the start: "Suspended" or "Revoked" (error) or "Ended" (textMuted outline, neutral).
5. H1 "Your membership is not active" (24 / 1.15 700).
6. Body (16): "Your access is paused. Your submissions and marks are safe and you can still export them." This sentence is the default. The reason line below changes by state, in Small: "Your payment could not be verified. See what happened." (suspended or revoked, link to M04) or "Your membership ended on Fri 6 Nov." (platform access ended).
7. Button row, 12 gap, wraps: primary "Renew membership" (48 high) and secondary "Export my records" (48 high, goes to S15).
8. Small link row: "Contact us" and "Sign out" (44 high each).

**Tablet, 768 to 1023 px.** Same card at 480, top margin 40, padding 32. The top bar keeps the Account and Help links. Buttons sit side by side.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Top bar 56 high: wordmark and initials. No bottom tab bar.
2. Card full width minus 32, top margin 24, padding 24, minimum height 340.
3. Icon holder 56, pill, H1 at 22.
4. Buttons full width, stacked, 48 high, primary first, 12 gap. A sticky bar is not used.
5. Link row stacked as 44 high rows.
6. At 320 the H1 wraps to three lines and the pill stays on its own line.

**States.**
* Suspended (payment problem): pill "Suspended", reason line links to M04.
* Revoked (payment never arrived or document not valid): pill "Revoked", reason "Your access was withdrawn because we could not verify your payment."
* Ended (membership period over, platform access also gone): pill "Ended", reason with the end date. Note: a member whose practical tasks ended but whose platform access remains does not see this screen. They see S18.
* Loading: skeleton card.
* Renew working: the primary button shows "Working" and creates a new order, then goes to M01.
* Offline and rate limited: standard banners.
* Error creating the order: error banner "**Not started.** We could not start your renewal. Try again." with Reference a1b2c3d4.

**Behaviour and copy.**
* Renew membership creates a new order for the same plan (the plan can be changed on P02) and goes to M01. Prices come from settings.
* Export my records opens S15, which stays available to inactive members (CP2).
* Focus goes to the H1. Keyboard order: skip link, Account, Help, avatar, Renew, Export, links.
* The H1 text is announced by a polite live region when the page is reached by redirect, plus "You were sent here because your membership is not active."
* Key copy: "Your membership is not active", "Your access is paused. Your submissions and marks are safe and you can still export them.", "Renew membership", "Export my records".

**Dark theme.**
* Icon holder border and icon #C8A56A. Primary button brass #C8A56A with #0B1017 label. Error pills #F08A8A. Card raised #111823.

**Board notes.** Matches the "Your membership is not active" card on the States board (inactive), including its two buttons and its tags AC8 and CP2. Adapted: the board shows one case. The plan adds three reasons (suspended, revoked, ended) with a pill and a reason line, and the Renew button now starts an order.

## 13. Member app screens

### S01 Dashboard
* Route /app. Visible to a signed in member with active or provisional PLATFORM_ACCESS and PRACTICAL_TASKS. Source: Board (Dashboard and Mobile). Tags: ST1 ST2 ST3 PR1 NT1.

**Intention.** A calm home. In a few seconds the member sees whether something is due, can pick up exactly where they left off, and sees how they are doing. Success is a click on Continue matter.

**Desktop, 1024 px and wider.** R2 member shell. Content inner width capped at 1120, side padding 32, top padding 40, gap 24.
1. Top bar 64 high: wordmark, then Dashboard (active, text colour 600, 2 px brass inset line), Matters, Progress, Notifications, avatar "MN" pushed right.
2. Provisional banner (8.9 full width, directly under the bar) shown while PLATFORM_ACCESS is provisional: "**Provisional access.** We are checking your payment. We may withdraw access if the payment is not received or the document is not valid."
3. Greeting block, gap 6. H1 "Good morning, Musa" (34 / 1.1, text), changes with the time of day (Good morning, Good afternoon, Good evening). Body (17): "One matter open this week. You have until Friday at 17:00."
4. Current matter card, raised, radius 16, padding 24, gap 12. Pill "Due in 4 days" (warning, #8A5A00 light, #E3B35A dark), aligned to the start. H2 "Unfair dismissal: referral to the CCMA" (22 / 1.2 600). Small (14): "Week 6 matter. Estimated 3 hours. Autosaved 2 minutes ago." Progress bar 8 high (track sunken, fill brass, 50 percent), Small "Step 3 of 6: questions". Button row, 16 gap: primary "Continue matter" (44 high) and secondary "View the brief".
5. Two card row, equal flex, 20 gap, each 50 percent (about 550 at 1120). Left card "Latest feedback": H3 (17), pill "Published" (success), Small "Week 5 mark and comments from your marker.", two placeholder lines in loaded state replaced by the mark "15 / 20" in brass Stat style and the first comment line, secondary "Read feedback". Right card "Your progress": Small "5 of 6 matters submitted. Average mark steady.", bar at 83 percent, secondary "Open portfolio".
6. Recent notifications card, padding 24, gap 12. H3 "Recent notifications". Three rows in the key and value style (padding 12 0, hairline top rule, 15 px textSecondary left, Small time right): "Week 6 matter is open" "Mon 08:00", "Week 5 feedback published" "Fri 14:10", "Reminder: submit by Friday 17:00" "Wed 09:00". Link "See all" (44 high).
7. Footer links (Privacy, Terms, Contact), Small, 40 above and below.

**Tablet, 768 to 1023 px.** Same top bar. Side padding 32, top padding 40, gap 24.
1. Top bar and provisional banner as desktop (banner text may wrap to two lines).
2. Greeting block, H1 at 34.
3. Current matter card full width. Buttons side by side.
4. Feedback and progress cards in a row of two, equal, 20 gap (about 340 each at 768). Their buttons are full width of the card.
5. Notifications card full width.
6. Footer links.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Top bar 56 high: wordmark left (17 px 700), initials "MN" right (14 textMuted), hairline below. Bottom tab bar 56 high: Home (active, 2 px brass inset line on top), Matters, Progress, Alerts.
2. Provisional banner, full width, 14 px, 12 16 padding.
3. Page area padding 16, top 20, gap 14. H1 "Good morning, Musa" at 26 / 1.1. The intro sentence is hidden on phone (the pill carries it).
4. Current matter card, padding 16. Pill "Due in 4 days", H3 compact "Referral to the CCMA" (shortened title), bar, Small "Step 3 of 6", primary "Continue matter" full width 48 high. "View the brief" becomes a link below, 44 high.
5. "Latest feedback" card: H3, pill "Published", one placeholder line or the first comment line, secondary "Read feedback" full width 44 high.
6. "Your progress" card, then the notifications card showing two rows only and a "See all" link.
7. Bottom padding 72 so content clears the tab bar and safe area. At 320 all buttons are full width and long titles wrap to two lines. At 200 percent text the tab labels truncate to the first word.

**States.**
* Default as above.
* Loading: skeleton greeting, a card with pill, two bars and button shapes, two half cards, one list card.
* Provisional access: banner under the bar on every member screen.
* Matter due soon (under 24 hours): pill becomes "Due in 5 hours" and a warning banner above the card "**Due soon.** 5 hours left to submit."
* Matter overdue: pill "Late" (warning). Work is still accepted.
* Submitted, awaiting mark: the card shows pill "Awaiting mark" (brass), text "Submitted Fri 14:02", button "View receipt".
* No matter this week: S17 replaces the matter card.
* Tasks ended: S18 adds a notice card.
* No feedback yet: the feedback card says "Your first feedback will appear here." No button.
* Error: Something went wrong card (R5 within the page) with Reference a1b2c3d4.
* Offline: full width warning banner "You are offline. Your work is kept on this device."
* Rate limited: calm countdown banner.

**Behaviour and copy.**
* Continue matter opens the stage the member was on. View the brief opens stage 1.
* Greeting uses first name from the profile. Due date is in South African time, deadlines add "SAST" where there is room.
* Focus goes to the H1 after navigation. Keyboard order: skip link, nav, banner, matter card buttons, feedback, progress, notifications, footer.
* Status messages (autosave, new notifications) are announced politely.
* Key copy: "Continue matter", "View the brief", "Read feedback", "Open portfolio".

**Dark theme.**
* Warning pill #E3B35A. Brass progress fill #C8A56A on track #172130. Brass primary button #C8A56A with #0B1017 label. Cards raised #111823 on canvas #0B1017 with hairline rgba(236,231,219,0.10).

**Board notes.** Matches the Dashboard board (desktop) and Mobile board (phone). Added by the business plan: the provisional banner. Tablet is derived.

### S02 Matters list
* Route /app/matters. Visible to a member with PLATFORM_ACCESS (the list is always readable). Source: Board (MattersList). Tags: TK8 ST1 ST2 NT1.

**Intention.** One place for every weekly matter: the open one first, then the ones already handed in or marked. The member should find any matter in two clicks. Success is opening the right matter, brief or feedback.

**Desktop, 1024 px and wider.** R2 member shell, inner width 1120, side padding 32, top padding 40, gap 22.
1. Top bar 64 high with Matters active (2 px brass inset line).
2. Provisional banner if applicable (see S01).
3. H1 "Matters" (34 / 1.1).
4. Filter chips row (8.5), 8 gap, wraps: "All 7" (selected, 2 px brass border, text colour 600), "Open 1", "Awaiting mark 1", "Marked 5". Each 44 high, side padding 16, radius 99, 15 px. The count is part of the label.
5. Open matter card, raised, radius 16, padding 24, gap 12. Pill "Open, due Fri 17:00" (warning). H2 "Week 7 Restraint of trade" (22 / 1.2 600). Small "Estimated 3 hours. Not started." Progress bar 8 high at 0 percent. Button row 12 gap: primary "Start matter" and secondary "Read the brief first". The primary says "Continue matter" when started.
6. Table card (8.8), padding 8 24, rows with 1 px hairline top rules, first row without a rule. Columns: title (flexible, text 600), result (130 wide), status pill (130 wide), action (90 wide). Header row 44 in Caption style may be shown above the rows: "Matter", "Result", "Status", blank. Rows (minimum height 56): "Week 6 Referral to the CCMA", "Submitted Fri", pill "Awaiting mark" (brass), button "Receipt"; "Week 5 Unfair dismissal", "15 / 20", "Marked" (success), "Feedback"; "Week 4 Lease dispute", "14 / 20", "Late" (warning), "Feedback"; "Week 3 Delict claim", "14 / 20", "Marked" (success), "Feedback". Action buttons are small secondary, 44 high, 14 px label.
7. Dashed card, 1 px dashed hairline, raised, padding 24: H3 "Week 8 opens Monday 08:00" and Small "You will get an email when it opens. Titles stay hidden until release."
8. Footer links.

**Tablet, 768 to 1023 px.** Side padding 32, same order. Filter chips in one row with horizontal wrap. Open matter card full width. Table card keeps the table, but the result and status columns narrow to 110 each and the action to 96, and the "Week 6" prefix stays in the title. Dashed card full width.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Top bar 56 high with the page title "Matters", initials right. Bottom tab bar 56 high, Matters active (2 px brass inset line on top).
2. Provisional banner if applicable.
3. Page area padding 16, top 20, gap 14. H1 "Matters" at 26.
4. Filter chips in a horizontal row that scrolls sideways inside its own container only, 44 high chips, 8 gap, right edge fades. The selected chip scrolls into view.
5. Open matter card, padding 16, primary "Start matter" full width 48 high, "Read the brief first" as a secondary full width 44 high under it.
6. Each table row becomes a stacked card (8.8 phone rule, 12 gap between cards): title line (15 600 text), one value line (Small), one status pill, one action button full width 44 high. Order: title, pill, value, button.
7. Dashed card, padding 16.
8. Bottom padding 72. At 320 the chip row scrolls and cards stay one column.

**States.**
* Default as above.
* Loading: skeleton open card and four skeleton row cards.
* Empty (no matters released yet): card with 56 holder, H2 "Your first matter opens soon", sentence "The first matter is released on Monday at 08:00. We will email you when it opens." and the dashed card.
* Filtered with no results: Body "Nothing here yet." and a link "Show all matters".
* Tasks ended (S18 case): the open card is replaced by a notice: "Your practical tasks have ended" with a "Renew" button, and the table of past matters stays.
* Error: card with Reference a1b2c3d4 and Try again.
* Offline and rate limited: standard banners.

**Behaviour and copy.**
* Chips act as a single select group, arrow keys move between them, the table updates without a page load and announces "5 matters shown".
* Row actions: Receipt opens S09, Feedback opens S10, Start matter or Continue matter opens S03, Read the brief opens S03 in read only.
* Brief titles for unreleased matters are never shown. Only the date.
* Key copy: "Week 8 opens Monday 08:00", "You will get an email when it opens. Titles stay hidden until release."

**Dark theme.**
* Warning pill #E3B35A, success #6CCBA0, brass pill #C8A56A. Selected chip border #C8A56A. Primary button brass with #0B1017 label.

**Board notes.** Matches the MattersList board. The business plan adds the tasks ended notice. The phone stacked card order is derived.

### S03 Matter stage 1, Brief
* Route /app/matters/:id. Visible to a signed in member whose practical tasks entitlement is provisional or active and who can see this week's matter. Source: Board (Matter, Part 1, for the shell; MatterStages, Part 2, for the stage card). Requirement tags: BL1, BL2, ST4.

**Intention.** The member opens the week's matter and reads the senior associate's email as if it had landed in their inbox on a Monday. The screen should feel calm, like a quiet desk, with one thing to read and one obvious next step. Success is the member reading the brief without hunting for anything and pressing "Continue to documents". This screen also defines the stage workspace shell (R8) that S04 to S08 reuse.

**Desktop, 1024 px and wider.** R2 member shell, then R8 stage workspace.
1. Member top bar (R2): 64 px high, canvas, 1 px hairline below, padding 0 32. Wordmark "LM Legal", links Dashboard, Matters, Progress, Notifications. "Matters" is the active link (text colour, weight 600, 2 px brass inset line along the bottom edge). Avatar circle 36 by 36 at the right with initials such as "MN". If access is provisional, the full width warning banner (8.9) sits directly under the bar.
2. Page body: padding 32 on the sides and 32 at the top (workspace top padding), canvas background, content capped at 1120 inner width above 1280. Two columns: left stage list 230 wide (fixed, does not shrink), 24 px gap, main column filling the rest.
3. Left stage list (the desktop and tablet navigation, a navigation landmark labelled "Matter stages"): sticky 88 px below the top of the viewport. Six rows stacked with a 6 px gap: Brief, Documents, Questions, Decision, Draft memo, Submit. Each row is at least 44 high, radius 12, padding 0 14, 10 px gap, label 15 px. Each row starts with a 20 px circle holding the stage number (11 px). Done: success fill (#1F6B4A light, #6CCBA0 dark), number in canvas colour. Current: raised fill, 1 px hairline, label text colour, weight 600, circle with 1 px controlBorder and the number in text colour. Upcoming: 1 px controlBorder circle, label textSecondary. On this screen row 1 "Brief" is current.
4. Below the list, a 12 px top and 14 px side padded block in Small style (14, textMuted): the matter line "Week 7, Restraint of trade" in textSecondary, then "Due Friday 17:00". This extra matter line is derived, the board only shows the due line.
5. Main column header card: raised, 1 px hairline, radius 16, padding 24, gap 12. Inside, in order: the eyebrow "Stage 1 of 6, Brief" (Eyebrow style, Geist Mono 13, uppercase, brass #7A5A1E light, #C8A56A dark); a progress bar 6 px high, radius 3 (6 on stage cards), track sunken, fill brass, fill width one sixth of the track on stage 1 (17 percent), with role progressbar, value 1 of 6 and the text "Step 1 of 6: brief" as its accessible name; then the H1 "Email from the senior associate" in H1 workspace (30 / 1.1, 700, text). This eyebrow and bar header is on every device and every stage. The stage list is only the wide screen extra.
6. Email panel inside the same card, 18 px below the H1: canvas fill, 1 px hairline, radius 12, padding 16, gap 8. Two meta lines in Small style: "From: Senior associate" and "Subject: New client, dismissal matter". Then the email body in Body card style (16 / 1.5, textSecondary), line length capped at 680, paragraphs 12 px apart. The board draws four placeholder bars; the real panel holds the brief text from the task builder (rich text with headings, lists, bold). The panel grows with its content and has no inner scroll.
7. Helper line, Small style: "Read the brief, then open the documents. You can come back to it at any time."
8. Action row at the bottom of the card, 18 px above: left, tag line in Tag style (12, Geist Mono, textMuted) with the requirement ids is shown on boards only, not in production. Right: primary button "Continue to documents" (44 high, side padding 20, radius 12, fill primary #14263F light and #C8A56A dark). There is no Back button on stage 1.
9. Page bottom: 40 px of space, then the site footer line (Privacy, Contact).

**Tablet, 768 to 1023 px.** Derived.
1. Top bar as desktop (64 high, padding 0 32). Provisional banner as desktop.
2. Body padding 32 sides, 32 top. One column, no left list.
3. Stage strip across the top of the main column: a navigation landmark, six equal cells in one row, 6 px gaps, each at least 56 high, radius 12, padding 6 4. Each cell stacks a 20 px stage circle above the stage name at 13 px, centred (the names fit in the roughly 112 px cells at 768). States match the desktop rows: done success circle, current raised fill with hairline and weight 600, upcoming controlBorder circle. Strip sits 18 px above the header card.
4. Header card as desktop with the eyebrow, 6 px bar and H1 (30). Padding 24.
5. Email panel, helper line and action row as desktop. The matter line and "Due Friday 17:00" move to a Small line directly under the stage strip, left aligned.
6. Action row: Continue button right aligned, 44 high.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Top bar 56 high, padding 0 16, hairline below. The page title "Brief" at 17 px 700 is the page H1 (visually in the bar). Right side shows initials at 14 textMuted. No avatar menu; Account is reached through the bottom bar.
2. Provisional banner below the top bar if needed, text 14, wraps to three lines.
3. Stage header bar, 56 high, 16 px sides, a button that opens the stepper sheet: left "Brief" 16 px 600, right "1 of 6" in Small style with a 20 px chevron. The 6 px progress bar sits under it across the full width inside the 16 px gutters. The eyebrow "Stage 1 of 6, Brief" is kept above the bar for screen readers and shown at 13 px.
4. Stepper sheet: bottom sheet (8.10), radius 20 on the top corners, padding 24, title "Your stages", six rows each 48 high with the circle states as desktop, then the matter line and due line. Selecting a done stage closes the sheet and moves there.
5. Content, 16 px gutters, 20 px top padding, 14 px between blocks. Email panel as a card with padding 14, Small meta lines, body text 15 / 1.5.
6. Helper line in Small style.
7. Sticky action bar, 72 high, 16 px padding, hairline top, canvas, safe area added, sitting directly above the 56 px bottom tab bar (Home, Matters, Progress, Alerts, with Matters active and a 2 px brass line on its top edge). It holds one primary button "Continue to documents", full width, 48 high.
8. At 320 the stage name in the stage header bar truncates with an ellipsis after 18 characters, the bottom tab labels stay 13 px, and the email panel scrolls with the page. Phone landscape hides the bottom tab bar.

**States.**
* Default: as above.
* Loading: skeleton for the stage list (six 44 high bars), the header card (eyebrow bar 120 wide, 6 px bar, H1 bar 60 percent) and four body bars inside the email panel. The button shows disabled.
* Not yet released: if the matter opens on Monday at 08:00, the page shows the dashed "opens Monday" card with "This week's matter opens Monday at 08:00." and no stage list.
* Tasks ended: if the practical tasks entitlement has run out, the member is sent to S18 (Tasks ended, renew). Past matters stay readable.
* Error: card with error icon, "We could not load this matter.", "Your work is safe. Try again in a moment." Try again button and "Reference a1b2c3d4" in Tag style.
* Offline: full width warning banner "You are offline. Your work is kept on this device." with Try again.
* No access (403) or not found (404): the standard cards.
* Rate limited (429): calm message "Too many requests. Try again in 30 seconds." with a countdown.
* Already submitted: the whole workspace becomes read only. The eyebrow reads "Submitted", the button becomes "View your receipt".

**Behaviour and copy.**
* Focus moves to the H1 on arrival. Tab order: skip link, top bar, stage list (or strip), H1 region, email panel, Continue.
* Stage list rows are links. Done and current stages are reachable. Upcoming stages are not links: they are announced as "Stage 3, Questions, not yet available" and show "Finish stage 2 first" in a tooltip on focus and on tap (Small text under the row on touch). Brief and Documents are always reachable.
* Progress changes are announced politely: "Stage 1 of 6, Brief".
* Opening the brief marks stage 1 done on pressing Continue, not on arrival.
* Keyboard: Enter on Continue goes to S04. No custom shortcuts on this page.
* Key copy: "Continue to documents", "Email from the senior associate", "Read the brief, then open the documents. You can come back to it at any time."

**Dark theme.** Canvas #0B1017, raised cards #111823, email panel on canvas with a hairline of rgba(236,231,219,0.10). Primary button turns brass #C8A56A with label #0B1017. Eyebrow and progress fill use #C8A56A. Done circles use #6CCBA0 with a canvas coloured number. No shadows.

**Board notes.** Shell from Matter (Part 1: stage list 230, 24 px gap, H1 30, 18 px block gap); stage card from MatterStages (Part 2: eyebrow, 6 px bar, "Continue to documents"). The Part 2 board draws the title as a 22 px H2 in a half width card, here it is the 30 px page H1. The brief text in the boards is placeholder content for a dismissal matter, while the submit board names Week 7 Restraint of trade, so sample copy differs between boards and is not a rule.

### S04 Matter stage 2, Documents
* Route /app/matters/:id/documents. Visible to a signed in member with a matter open. Source: Board (MatterStages, Part 2; shell from Matter, Part 1). Requirement tags: BL3, ST4.

**Intention.** The member reads the four source documents of the matter, one at a time, at their own speed. It should feel like a bundle on a desk, easy to flip through and impossible to lose. Success is that every document has been opened and the member knows which ones they have not yet seen.

**Desktop, 1024 px and wider.** R8 shell as in S03.
1. Member top bar (R2, 64 high) with Matters active, then the provisional banner if relevant.
2. Body, padding 32, two columns: stage list 230 wide, 24 px gap, main column. Stage list: rows at least 44 high, 6 px gap, row 1 "Brief" done (success circle), row 2 "Documents" current (raised, hairline, weight 600), rows 3 to 6 upcoming. Matter line and "Due Friday 17:00" underneath in Small style.
3. Main card (raised, hairline, radius 16, padding 24, gap 12): eyebrow "Stage 2 of 6, Documents", 6 px bar filled to 33 percent (2 of 6), H1 "Source documents" (30 / 1.1).
4. Document chips row, wrapping, 10 px gap: four chips from 8.13b, each at least 44 high, radius 99, padding 0 14, label 14. Labels: "Dismissal letter", "Hearing outcome", "Stock count", "Intake note". Selected chip has a 2 px brass border, text colour and weight 600, role tab inside a tablist. A small tick appears after the label once a document has been opened.
5. Document viewer panel, canvas fill, 1 px hairline, radius 12, padding 18, gap 10, minimum height 200 (grows with content, no inner scroll above 560 high, then it scrolls inside with a visible focus ring on the panel). Content is rich text or a PDF page image set by the task builder. Role tabpanel, labelled by the selected chip. A PDF shows its pages stacked at the panel width with a Small caption "Page 1 of 3".
6. Footer row, space between: left Small text "Opened 1 of 4" (live region); right secondary button "Next document" (44 high). On the last document the label is "Back to first document".
7. Navigation row below: secondary "Back to brief" left, primary "Continue to questions" right, both 44 high, 12 px gap. Continue is never blocked. If not every document has been opened, Small text above it reads "You have not opened all four documents. You can still continue."

**Tablet, 768 to 1023 px.** Derived.
1. Top bar 64 high.
2. Stage strip of six equal cells (20 px circle above 13 px name, 56 high, 6 px gaps), Documents current. Matter and due line beneath.
3. Main card as desktop, padding 24, H1 30.
4. Document chips wrap to two rows at most (four chips at about 160 wide each fit in one row at 704).
5. Viewer panel full width, minimum height 240.
6. Footer row and navigation row as desktop, both buttons 44 high.

**Phone, 360 to 767 px.**
1. Top bar 56 high, title "Documents" 17 / 700 as the H1, initials right.
2. Stage header bar, 56 high: "Documents" and "2 of 4"... the right side reads "2 of 6", chevron opens the stepper sheet. Eyebrow 13 px and the 6 px bar below.
3. Document chips become a horizontal row that scrolls sideways with a 16 px edge, each chip 44 high. The selected chip scrolls into view. Scroll snap on.
4. Viewer panel card padding 14, text 15 / 1.5.
5. "Opened 1 of 4" Small line and "Next document" secondary button (48 high, full width) stacked, 12 px apart.
6. Sticky action bar, 72 high, 16 px padding, directly above the 56 px bottom tab bar: secondary "Back" (about 110 wide) and primary "Continue to questions" side by side, 12 px gap.
7. At 320 the two sticky buttons stack, which makes the bar 128 high, and the content gets matching bottom padding.

**States.**
* Default: first document selected, "Opened 1 of 4".
* Loading: chip skeletons (four 44 high pills) and five body bars in the viewer.
* Document failed to load: viewer shows the error icon, "We could not open this document." with Try again, other documents still work.
* PDF slow: skeleton page, then the image.
* All opened: "Opened 4 of 4" turns success coloured with a tick, the helper warning disappears.
* Offline: full width banner. Documents already opened remain readable from the device.
* Read only after submission: eyebrow becomes "Submitted", navigation row is hidden.

**Behaviour and copy.**
* Chips follow the tabs pattern: left and right arrows move between chips, Home and End jump to first and last, Enter or Space activates. Opening a document counts it as opened after 2 seconds of being the selected tab.
* The count is announced politely: "Opened 2 of 4".
* Documents can also be opened later from stages 3 to 5 inside a dialog (560 wide, bottom sheet on phones), using the same chips and viewer.
* Copy: "Source documents", "Next document", "Back to brief", "Continue to questions", "Opened 1 of 4".

**Dark theme.** Viewer panel stays canvas (#0B1017) on the raised card (#111823). Document page images are dimmed by 8 percent with a canvas overlay at 0.08. Selected chip border #C8A56A.

**Board notes.** Matches MatterStages (Part 2) card 2. The board has only "Next document"; Back to brief and Continue to questions are added so the stage has a way forward, the same way the other stage cards have one.

### S05 Matter stage 3, Questions
* Route /app/matters/:id/questions. Visible to a signed in member with a matter open. Source: Board (MatterStages, Part 2; shell from Matter, Part 1). Requirement tags: BL4, ST5.

**Intention.** The member answers three short questions that test their reading of the documents, one question at a time. It should feel focused and low pressure, with the answer saved the moment it is chosen. Success is three answers saved and the member moving on to the decision.

**Desktop, 1024 px and wider.** R8 shell as in S03.
1. Top bar R2 (64 high), Matters active, provisional banner if relevant.
2. Body padding 32. Stage list 230 wide, gap 24, main column. Rows 1 and 2 done, row 3 "Questions" current, rows 4 to 6 upcoming. Matter and due lines under the list.
3. Main card (raised, hairline, radius 16, padding 24, gap 12): eyebrow "Stage 3 of 6, Questions", 6 px bar at 50 percent, then a row with the H1 "Question 2 of 3" (30 / 1.1) on the left and the autosave pill on the right ("Saving", "Saved 14:02" in success outline, "Not saved" in error outline with a Retry link).
4. Question text in Body style (17 / 1.5, text colour for emphasis, weight 500): "Which forum should the referral go to?" Line length capped at 680. Under it, if the question has a hint, a Small line.
5. Option cards as a radio group, stacked, 10 px gap. Each is at least 48 high, radius 12, 1 px controlBorder, raised fill, padding 0 14, 12 px gap, a 20 px radio circle on the left (1.5 px controlBorder, selected shows a 6 px brass ring) and a 15 px label in text colour. Options: "Labour Court", "CCMA", "High Court", "Bargaining council". Selected card has a 2 px brass border.
6. Question dots: a row under the options of three 28 px labelled steps "1", "2", "3" is not drawn on the board. Derived: Small text "Answered 2 of 3" instead, left aligned.
7. Action row: secondary "Back" (44 high) left, primary "Save and continue" (44 high) right. "Save and continue" is disabled until an option is chosen, with Small text "Choose an answer to continue." beneath. On question 3 the primary reads "Save and go to decision".

**Tablet, 768 to 1023 px.** Derived.
1. Top bar 64 high. Stage strip across the top with Questions current.
2. Main card padding 24. The H1 row keeps the pill on the right.
3. Option cards full width of the card, 48 high, 10 px gap.
4. Action row as desktop, buttons 44 high, right aligned primary.

**Phone, 360 to 767 px.**
1. Top bar 56 high, title "Questions" is the H1, right side "Saved" in Small style (14, with a tick) or "Not saved" in error colour with a 44 by 44 Retry tap target.
2. Stage header bar: "Questions" and "3 of 6" with chevron, 6 px bar, eyebrow 13 px.
3. Sub heading "Question 2 of 3" at 20 / 1.2 600 inside content (the H1 is in the bar).
4. Question text 16 px 500. Option cards full width, 48 high, 10 px gap, 16 px gutters.
5. Small line "Answered 2 of 3".
6. Sticky action bar, 72 high, above the tab bar: secondary "Back" and primary "Save and continue" side by side, 12 px gap.
7. At 320 the buttons stack and long option labels wrap to two lines, cards grow in height.

**States.**
* Default: current question shown, previous answers kept. Returning to a question shows the saved choice selected.
* Loading: skeleton for the question (two body bars) and four 48 high option skeletons.
* Saving: pill "Saving", then "Saved 14:02" within a second.
* Save failed: pill "Not saved" in error, Retry link, answers kept in the browser. The Continue button still works offline and the answers sync later.
* Offline: banner "You are offline. Your work is kept on this device."
* Question with a document link: Small link "Open the documents" opens the document dialog.
* Read only after submission: radio group disabled, selected answer kept, no action row.

**Behaviour and copy.**
* The group has role radiogroup labelled by the question text. Arrow keys move the selection, Space selects, Tab leaves the group. Selecting an option saves it straight away, so Save and continue also moves on.
* Back on question 1 returns to stage 2. Back on questions 2 and 3 goes to the previous question.
* Answers are not marked as right or wrong to the student here. Feedback comes from the marker.
* Announcements: "Saved 14:02" is a polite live region. Moving between questions announces "Question 3 of 3".
* Copy: "Question 2 of 3", "Save and continue", "Back", "Choose an answer to continue."

**Dark theme.** Selected option border #C8A56A at 2 px, radio ring brass, labels #ECE7DB. The Saved pill uses #6CCBA0, Not saved uses #F08A8A.

**Board notes.** Matches MatterStages (Part 2) card 3 and the autosave pill from Matter (Part 1). The answered counter is derived. Question types other than single choice (short text, multiple choice) follow the task builder and reuse the field styles in 8.2.

### S06 Matter stage 4, Decision
* Route /app/matters/:id/decision. Visible to a signed in member with a matter open. Source: Board (MatterStages, Part 2; shell from Matter, Part 1). Requirement tags: BL5, BL6, ST6.

**Intention.** The member picks the path they would advise the client to take, and understands that this is a real choice with a consequence. It should feel weighty but not frightening. Success is one path chosen on purpose, locked, and the member ready to explain their reasoning in the memo.

**Desktop, 1024 px and wider.** R8 shell as in S03.
1. Top bar R2 (64 high), provisional banner if relevant.
2. Body padding 32. Stage list 230 wide, gap 24. Rows 1 to 3 done, row 4 "Decision" current, rows 5 and 6 upcoming.
3. Main card (raised, hairline, radius 16, padding 24, gap 12): eyebrow "Stage 4 of 6, Decision", 6 px bar at 67 percent, H1 "Choose your path" (30 / 1.1) with the autosave pill at the right.
4. Decision cards, stacked, 12 px gap. Each is a radio card: radius 14, padding 18, gap 8, 1 px controlBorder, raised fill. Title in H3 compact (16 / 1.3, 600, text), then a Small description (14, textMuted). Selected card has a 2 px brass border. The first card: "Apply for condonation" with "Ask for late referral to be excused. The client will reply with a follow up asking about the delay." The second: "Advise poor prospects" with "Tell the client the referral is out of time. The client will reply asking about other options." These cards are set by the task builder (BL5 branching) and there can be two or more.
5. Warning line in Small style: "You cannot change this after you move on. Your reasoning goes in the memo."
6. Action row: secondary "Back" left, primary "Lock decision" right (44 high). The primary is disabled until a card is selected.
7. Locked confirmation: pressing "Lock decision" opens a dialog (480 wide, radius 20, padding 28): title "Lock this decision?", body "You chose Apply for condonation. You cannot change it afterwards." Buttons "Keep thinking" (secondary) and "Lock decision" (primary), right aligned.
8. After locking, the client's follow up reply appears as a new email panel (canvas fill, hairline, radius 12, padding 16) above the action row, then the primary becomes "Continue to draft memo".

**Tablet, 768 to 1023 px.** Derived.
1. Stage strip above the main card, Decision current.
2. Main card padding 24. Decision cards full width, still stacked (never side by side, to keep the descriptions readable).
3. Actions right aligned. Dialog stays 480 wide, centred.

**Phone, 360 to 767 px.**
1. Top bar 56 high, title "Decision" as H1, "Saved" at the right.
2. Stage header bar "Decision", "4 of 6", 6 px bar, eyebrow.
3. Sub heading "Choose your path" at 20 / 1.2 600.
4. Decision cards full width, padding 16, gap 8, 12 px between cards. Whole card is the touch target (minimum 72 high).
5. Warning line in Small style.
6. Sticky action bar, 72 high, above the tab bar: secondary "Back" and primary "Lock decision".
7. The lock dialog becomes a bottom sheet with stacked full width buttons, primary first ("Lock decision" then "Keep thinking"), 48 high.
8. At 320 the sticky buttons stack, the follow up email panel gets padding 14.

**States.**
* Default: nothing selected, Lock decision disabled with Small reason "Choose a path to lock it."
* Selected: brass border, button enabled.
* Working: pressing Lock decision in the dialog shows "Working" with an 18 px spinner.
* Locked: cards become read only, selected card keeps the brass border and gains a lock icon with the words "Locked 14:02", unselected cards drop to 60 percent text emphasis (textMuted) and are not focusable as options. The follow up email appears.
* Failed to lock: error banner "Not saved. Your decision was not locked. Try again." with Try again.
* Offline: locking is not allowed offline. The button is disabled and the banner "You are offline. Your work is kept on this device." shows.
* Loading, error, rate limited and read only after submission as in S03.

**Behaviour and copy.**
* Radio group labelled "Your decision". Arrow keys move the choice, Space selects. The selection is saved as a draft immediately and can be changed until it is locked.
* Lock decision is the only irreversible action on the page. The dialog focuses "Keep thinking" first so an accidental Enter does not lock.
* After locking, a polite announcement: "Decision locked. A reply from the client is shown below."
* The locked decision is what appears on S07 and S08.
* Copy: "Choose your path", "Lock decision", "You cannot change this after you move on. Your reasoning goes in the memo."

**Dark theme.** Selected decision border #C8A56A, lock icon #C8A56A, follow up panel on canvas #0B1017 inside the raised card.

**Board notes.** Matches MatterStages (Part 2) card 4. Conflict with Matter (Part 1): that board shows both options as choices on the memo page with the note "Locked once you submit." The Part 2 board locks at stage 4, and this spec follows Part 2. The dialog on locking, the follow up reply and the focus rule are derived.

### S07 Matter stage 5, Draft memo
* Route /app/matters/:id/memo. Visible to a signed in member with a matter open. Source: Board (Matter, Part 1, memo editor and decision card; Mobile, Part 1, phone memo). Requirement tags: ST4, ST5, ST6.

**Intention.** The member writes the memo, the heart of the weekly task, in a place that never loses a word. It should feel like a quiet desk with the documents within reach. Success is a memo inside the word range that the member is happy to send, with autosave giving them no anxiety.

**Desktop, 1024 px and wider.** R8 shell as in S03.
1. Top bar R2 (64 high), provisional banner if relevant.
2. Body padding 32. Stage list 230 wide, gap 24. Rows 1 to 4 done, row 5 "Draft memo" current, row 6 "Submit" upcoming. "Due Friday 17:00" in Small style under the list.
3. Main column (blocks 18 px apart). Header card (padding 24, gap 12): eyebrow "Stage 5 of 6, Draft memo", 6 px bar at 83 percent.
4. Title row, space between: H1 "Draft your memo" (30 / 1.1) and the autosave pill ("Saved 14:02" in success outline, 13 / 600, padding 4 10, radius 99).
5. Instruction line in Small style: "Write between 300 and 500 words. Cite the section of the Act you rely on." The range comes from the task.
6. Memo editor: raised fill, 1 px controlBorder, radius 12, padding 16, minimum height 250, grows with text. A slim toolbar sits on top inside the border (bold, italic, bullet list, numbered list, undo, redo), each button 44 by 44 with a 24 px icon, stroke 1.6, 12 px gap. Text 16 / 1.6 in text colour. Placeholder "Start with the issue, then your advice." in textMuted.
7. Under the editor, space between: left Small status "382 words. Within range." (success coloured tick before it when in range, warning icon otherwise); right the requirement tag, boards only.
8. Reference card (raised, hairline, radius 16, padding 20, gap 10): H3 "Documents", then four pills in brass outline ("Dismissal letter", "Hearing outcome", "Stock count", "Intake note"). Each is a button at least 44 high that opens the document dialog (560 wide) at that document.
9. Decision card (padding 20, gap 10): H3 "Your decision", then the chosen path as a read only card with a 2 px brass border, radius 12, 48 high, text "Apply for condonation" with a lock icon, then Small text "Locked once you submit." This follows the locked path from S06.
10. Action row (12 px gap): secondary "Back to questions" left of primary "Review and submit", both 44 high. The primary is disabled until the memo has at least one word and shows a reason line when disabled.

**Tablet, 768 to 1023 px.** Derived.
1. Stage strip above the header card, Draft memo current.
2. Title row with the pill on the right.
3. Editor full width, minimum height 250, toolbar scrolls sideways only if wider than the space (six buttons fit).
4. Documents and Your decision cards sit side by side as two equal columns with a 20 px gap.
5. Action row right aligned.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Top bar 56 high, title "Draft memo" at 17 / 700 as the H1, "Saved" in Small style at the right.
2. Stage header bar: "Draft memo", "5 of 6", 6 px bar, eyebrow 13 px.
3. Content, 16 px gutters, 20 px top padding, 12 px gap: Small line "Write 300 to 500 words. Due Friday 17:00."
4. Editor fills the remaining height (flex), radius 12, padding 14, text 16 px so iOS does not zoom. The toolbar is a single row of 44 by 44 icon buttons above the text.
5. Word count line "382 words. Within range." in Small style.
6. Documents button: a secondary button "Documents" (48 high, full width) that opens a full height sheet with the document chips. The "Your decision" summary is a one line card with the lock icon.
7. Sticky action bar, 72 high, above the tab bar: primary "Review and submit", full width, 48 high. "Back to questions" moves into the stage header sheet.
8. When the keyboard opens, the action bar and the tab bar hide and the editor toolbar sticks above the keyboard. At 320 the toolbar scrolls sideways.

**States.**
* Default: saved text loaded, pill "Saved 14:02".
* Typing: pill "Saving", then "Saved 14:02". Autosave runs 2 seconds after typing stops and when the field loses focus.
* Not saved: pill "Not saved" in error outline with Retry link. A copy is kept on this device. Leaving the page asks "You have changes that are not saved. Leave anyway?"
* Under range: "212 words. 88 more to reach 300." in warning colour with icon.
* Over range: "531 words. 31 over the limit of 500." in warning colour.
* Offline: banner "You are offline. Your work is kept on this device." Typing continues and syncs later.
* Conflict (two devices): dialog "This memo changed on another device" with "Keep this version" and "Use the other version".
* Empty: placeholder text and "0 words".
* Loading: skeleton with six bars inside the editor frame.
* Read only after submission: editor locked, pill replaced with "Submitted".

**Behaviour and copy.**
* Count words by splitting on spaces, ignoring the toolbar formatting. The count is a polite live region updated at most every 2 seconds.
* Whether out of range blocks submission is set by the task. By default it does not block here, the checklist in S08 shows it.
* Keyboard: Ctrl or Cmd plus S saves now, Ctrl or Cmd plus Enter goes to Review and submit when the primary is enabled. Tab order: skip link, top bar, stage list, H1, editor toolbar, editor, document pills, decision card, Back, Review and submit.
* Paste strips formatting beyond bold, italic and lists.
* Copy: "Draft your memo", "382 words. Within range.", "Back to questions", "Review and submit", "Locked once you submit."

**Dark theme.** Editor fill #111823 with border #6F7886, text #ECE7DB. Pills use #C8A56A outline. Saved pill #6CCBA0. Primary turns brass with a #0B1017 label.

**Board notes.** Matches Matter (Part 1, memo, word count, documents card, decision card, buttons) and Mobile (Part 1, phone). The Part 1 board also draws a "Before you submit" card on this page with Keep editing and Submit memo buttons. Here that card lives on S08, following the Part 2 Submitted board. The Part 1 decision card shows two options, this spec shows only the locked path (see S06). Toolbar, conflict dialog and range wording are derived.

### S08 Matter stage 6, Submit
* Route /app/matters/:id/submit. Visible to a signed in member with a matter open. Source: Board (Submitted, Part 2; Matter, Part 1, "Before you submit" card). Requirement tags: SB1, SB2, SB3.

**Intention.** The last check before the memo is handed in. The member sees plainly what is done, how long is left, and that sending is final. It should feel like a firm handshake, not a trap. Success is a confident press of "Submit memo", or a clear reason why not.

**Desktop, 1024 px and wider.** R8 shell as in S03.
1. Top bar R2 (64 high), provisional banner if relevant.
2. Body padding 32. Stage list 230 wide, gap 24. Rows 1 to 5 done, row 6 "Submit" current. Matter and due lines under the list.
3. Main card (raised, hairline, radius 16, padding 28, gap 14): eyebrow "Stage 6 of 6, Submit", 6 px bar at 100 percent (the board draws no bar here, this is added for consistency), H1 "Ready to submit?" (30 / 1.1).
4. Intro in Body card style (16 / 1.5): "You are about to hand in Week 7 Restraint of trade. You cannot change it afterwards."
5. Checklist, three rows each at least 44 high, 12 px gap, a 22 by 22 box with radius 6 and a 1.5 px success border holding a success tick (stroke 3), then a 15 px label in text colour: "All three questions answered", "Decision locked", "Memo is 412 words, within range". These boxes are status, not controls.
6. Deadline banner (8.9, warning): 1 px warning border, raised fill, radius 12, padding 14 16, clock icon 20, bold warning lead "Due Friday 17:00." then text colour "There are 3 hours left. After that your work is marked late, but it is still accepted."
7. Notice in Small style: "You cannot change your memo after submitting. A late submission is allowed and is marked as late."
8. Action row: secondary "Keep editing" left, primary "Submit memo" right, both 44 high, 12 px gap. Pressing the primary submits straight away, no second dialog, because this page is the confirmation.
9. Memo preview link: a link under the action row, "Read your memo again", opens the memo in a read only dialog (560 wide).

**Tablet, 768 to 1023 px.** Derived.
1. Stage strip above the card, Submit current.
2. Card padding 28 and the checklist, banner and notice stacked as desktop.
3. Action row right aligned, buttons 44 high.

**Phone, 360 to 767 px.**
1. Top bar 56 high, title "Submit" as H1, initials at the right.
2. Stage header bar "Submit", "6 of 6", full 6 px bar, eyebrow.
3. Content with 16 px gutters and 14 px gaps: intro 15 px, checklist rows 48 high, the deadline banner full width of the gutters (14 px text), notice.
4. Sticky action bar, 72 high, above the tab bar: secondary "Keep editing" and primary "Submit memo" side by side.
5. At 320 they stack, primary first, 48 high each.

**States.**
* Default, all clear: checklist all ticked, Submit enabled.
* Something missing: the row shows an empty 22 px box (1.5 px controlBorder), a warning icon and text such as "Question 3 not answered" with a link "Go to question 3". Submit is disabled and Small text under it says "Finish the items above to submit."
* Memo out of range: row reads "Memo is 212 words, the range is 300 to 500" with a link back to the memo. Submit disabled if the task enforces the range.
* Past due: banner leads "Past due." and says "Your work will be marked late, but it is still accepted."
* Working: primary shows an 18 px spinner and "Working", width kept.
* Failed: error banner "Not submitted. Nothing was lost. Try again." with Try again and "Reference a1b2c3d4".
* Offline: submit is disabled, banner "You are offline. Your work is kept on this device."
* Already submitted: redirect to S09.
* Rate limited: "Too many requests. Try again in 30 seconds."

**Behaviour and copy.**
* The time left is a live value, rounded to hours above 1 hour and minutes below, updated every minute and announced only on change of unit.
* Double press protection: the first press disables the button.
* Focus order: H1, checklist links if any, "Read your memo again", Keep editing, Submit memo.
* On success the page goes to S09 and the screen reader hears "Memo submitted."
* Copy: "Ready to submit?", "Submit memo", "Keep editing", "You cannot change it afterwards."

**Dark theme.** Tick boxes use #6CCBA0. Warning banner border and lead #E3B35A. Primary button brass #C8A56A, label #0B1017.

**Board notes.** Matches Submitted (Part 2) card 1 and the "Before you submit" card from Matter (Part 1). Whether an out of range memo can be submitted is not settled in the sources, so it is a task setting.

### S09 Submitted receipt
* Route /app/matters/:id/done. Visible to the member who submitted. Source: Board (Submitted, Part 2). Requirement tags: SB4, SB5, SB6, NT1.

**Intention.** A small moment of closure and proof. The member knows the memo is safely received, what happens next and how to show they sent it. It should feel quiet and reassuring. Success is the member leaving the page without wondering whether it worked.

**Desktop, 1024 px and wider.** R2 member shell with a centred card (R5 variation, 560 wide).
1. Top bar R2 (64 high), Matters active. Provisional banner if relevant. The stage list is not shown, the matter is finished.
2. Card centred, 560 wide, top margin 64, raised, 1 px hairline, radius 16, padding 28, gap 14, left aligned content.
3. Eyebrow "Submitted" (Eyebrow style, brass).
4. Success mark: a 56 circle with a 1.5 px success border and a success tick (stroke 2.2), hidden from screen readers, above the title.
5. H1 "Your memo is in" (H2 card style, 24 / 1.15, 700).
6. Paragraph (Body card, 16 / 1.5): "A marker will review it. You will get an email when feedback is published, usually within 5 working days."
7. Receipt list, full width, four rows, each at least 44 high with a 1 px hairline top rule, label textSecondary 15 px left and value in text colour 15 px 600 right: "Receipt" with value "R1042 7F3A" in Geist Mono, "Submitted" "Fri 6 Nov, 14:02", "Status" "On time", "Words" "412".
8. Model answer line in Small style: "Your model answer is released when its release rule is met. We will tell you here and by email."
9. Button row, 12 px gap: primary "Back to dashboard", secondary "Download receipt" (a one page A4 PDF with the same four rows and the reference).
10. Link "View what you submitted" (read only memo).

**Tablet, 768 to 1023 px.** Derived.
1. Top bar 64 high.
2. Card centred, 560 wide, top margin 40, same content and spacing.
3. Buttons side by side, 44 high.

**Phone, 360 to 767 px.**
1. Top bar 56 high, title "Submitted", initials.
2. Card full width minus 32, top margin 24, padding 24, radius 16. The 56 circle, H1 at 26 / 1.1 (H1 phone), paragraph 15 px.
3. Receipt rows 48 high, value wraps under the label on 320 if longer than 18 characters.
4. Sticky action bar, 72 high, above the tab bar: primary "Back to dashboard". "Download receipt" is a full width secondary button inside the card (48 high).
5. At 320 the receipt value stays 15 px, the tick circle shrinks to 48.

**States.**
* On time: Status "On time" with a success outline pill.
* Late: Status "Late by 2 hours" with a warning outline pill. The paragraph adds "It was handed in after the deadline and is marked late. It will still be marked."
* Working: after Download receipt is pressed the button shows "Working" for the file build, then the file is offered.
* Download failed: toast "Receipt not downloaded. Try again."
* Offline: banner as elsewhere. The page is cached from the moment of submission so it still shows.
* Loading: skeleton of the card.
* Error: card with "We could not load your receipt. Your submission is safe." plus Try again and reference.
* Opened a second time: same page, no animation.

**Behaviour and copy.**
* On arrival focus goes to the H1, and a polite live region says "Memo submitted. Receipt R1042 7F3A."
* The receipt reference is selectable and has a 44 px copy button. Toast "Copied" on success.
* The email promise is the only timing promise made. The 5 working day figure is a setting.
* Keyboard: Tab order H1, receipt copy, Back to dashboard, Download receipt, View what you submitted.
* Copy: "Your memo is in", "Back to dashboard", "Download receipt".

**Dark theme.** Tick circle border and tick #6CCBA0. Receipt rule lines at rgba(236,231,219,0.10). Primary brass #C8A56A. No celebration artwork.

**Board notes.** Matches Submitted (Part 2) card 2. Model answer timing conflicts: the business plan releases it after submitting, the boards release it with the published mark. The line in item 8 follows the open question, it does not promise a time. The late wording, the copy button and the PDF receipt are derived.

### S10 Feedback
* Route /app/matters/:id/feedback. Visible to the member who submitted, once the mark is published. Source: Board (Feedback, Part 1). Requirement tags: ST7, ST8, ST9, MK6.

**Intention.** The member reads their mark and comments as a respectful conversation with a professional. The score is the headline but the learning comes second and matters more. They should feel informed and able to act. Success is the member knowing what to fix next week and asking a question if something is unclear.

**Desktop, 1024 px and wider.** R2 member shell, single column.
1. Top bar R2 (64 high), Matters active. Provisional banner if relevant.
2. Page body padding 32, top padding 40, content cap 1120, 22 px between blocks.
3. Status pill at the top left: "Marked 3 Nov, 14:10" in success outline (13 / 600, padding 4 10, radius 99). A late submission adds a second pill "Late" in warning outline, 8 px apart.
4. H1 "Week 5 feedback" (34 / 1.1, 700).
5. Score card (raised, hairline, radius 16, padding 24), a row with 32 px gap, vertically centred. Left: the score "15" in 64 / 1 700 brass (#7A5A1E light, #C8A56A dark) followed by " / 20" at 28 in textMuted. Right: H3 "Solid work, with one clear fix" (17 / 600) and a Small line "Your forum choice was right. Tighten the time limit reasoning." The headline and line are the marker's summary.
6. "By criterion" card (padding 24, gap 12): H2 "By criterion" (22 / 1.2, 600). Five rows, each with 10 px vertical padding and a 1 px hairline top rule: label 15 px textSecondary in a 220 px column, a bar 8 px high (radius 4, track sunken, fill brass) flexing to fill, and the score "3 of 4" at the right in 15 px, tabular figures. Rows: Issue identification 3 of 4 (75 percent), Application of law 3 of 4, Procedure and forum 4 of 4 (100 percent), Advice and prospects 2 of 4 (50 percent), Clarity and structure 3 of 4. Each bar is role meter, minimum 0, maximum 4, labelled "Issue identification, 3 of 4".
7. "Marker comments" card (padding 24, gap 12): H2 "Marker comments". A list of comments, 16 px apart. Each comment has a Tag style label (the criterion name or "Overall"), the comment in Body card style, and when anchored to a passage a quoted excerpt in a sunken block (radius 12, padding 12, 15 px italic is not used, plain 15 px) with the link "Show in my memo" that opens the memo read only, scrolled to the passage.
8. "Model answer" card (padding 24, gap 12): H2 "Model answer". When released: Small line "Released now that your mark is published." then the model answer text in reading layout (Body card, 680 cap) and a link "Compare with my memo" opening a two column dialog. When not released: a locked block with a lock icon and "Your model answer will appear here when its release rule is met."
9. Action row, space between: secondary "Ask a question about this mark" (44 high) left, requirement tag right (boards only). The button opens a dialog (480 wide): title "Ask about this mark", a textarea (minimum height 120, label "Your question", counter "0 of 1000"), buttons "Cancel" and "Send question".

**Tablet, 768 to 1023 px.** Derived.
1. Top bar 64 high, side padding 32.
2. Pill, H1 at 34, then the score card unchanged (score 64 and the text beside it).
3. Criterion card: label column narrows to 180 px, bar keeps flex, score right.
4. Comments and model answer cards full width, padding 24.
5. Action row right aligned.

**Phone, 360 to 767 px.**
1. Top bar 56 high, title "Feedback", initials.
2. Content 16 px gutters, 20 px top, 14 px between blocks. Pill, then H1 at 26 / 1.1.
3. Score card stacks: score 64 brass with "/ 20" at 28, then the headline (16 / 600) and the line (14). Padding 16.
4. Criterion card: each criterion becomes two lines, the label and "3 of 4" on one line (space between), then the 8 px bar full width underneath. Rows 56 high.
5. Comments card: each comment full width, padding 14, "Show in my memo" a 44 high link.
6. Model answer card: text 15 px. "Compare with my memo" becomes a tab switch ("My memo", "Model answer") of two chips, 44 high.
7. "Ask a question about this mark" is a full width secondary button, 48 high, at the end of the page. The question dialog becomes a bottom sheet with full width buttons, primary first.
8. Bottom tab bar with Matters active. At 320 the score numeral drops to 56.

**States.**
* Published (default): as above.
* Not published yet: pill "Awaiting mark" in brass outline, H1 "Week 5 feedback", one card "A marker is reviewing your memo. You will get an email when feedback is published." No score, bars or comments are shown, nothing about who is marking.
* Loading: skeleton score card (a 64 high bar and two text bars), five criterion bars, three comment bars.
* Model answer not released: the locked block in item 8.
* Question sending: "Working", then toast "Question sent. Reference q7e2c9a1" and the button text changes to "Question sent" for the session.
* Question failed: error banner inside the dialog, text kept.
* No comments left by the marker: the card says "Your marker did not add comments to this mark."
* Error: "We could not load your feedback." with Try again and reference.
* Offline: full width banner. Previously opened feedback stays visible.
* Rate limited on sending a question: "Too many questions. Try again in a few minutes."

**Behaviour and copy.**
* A published mark cannot change. If it is ever corrected, it is a new published mark with a note, never an edit in place.
* The score numeral is read as "15 out of 20". The screen reader order is pill, H1, score, criteria, comments, model answer, Ask.
* Opening the page marks the related notification as read.
* A question goes to the administrators, who forward it to the marker if needed. The answer arrives by email and as a notification. Student names stay hidden from markers until publish, after which the question carries the member's name.
* Key copy: "Week 5 feedback", "Solid work, with one clear fix", "By criterion", "Marker comments", "Model answer", "Released now that your mark is published.", "Ask a question about this mark".
* Focus order: H1, Show in my memo links, model answer link, Ask a question.

**Dark theme.** Score numeral #C8A56A, "/ 20" #8E8B80. Bar fills #C8A56A on a #172130 track. Brass appears in six places here (score and five bars), which is allowed because bars are progress fills. Quoted excerpts sit on #172130.

**Board notes.** Matches Feedback (Part 1). Model answer conflict: the board says "Released now that your mark is published", the business plan says after submission. The released copy is the default state and the locked copy follows the release rule. The comments list structure, the dialog, the not published state and the late pill are derived. Who answers a question is still open and needs a decision.

### S11 Progress and portfolio
* Route /app/progress. Visible to signed in members. Source: Board (Progress, Part 1). Requirement tags: PR1, PR2, PR3, PR4.

**Intention.** The member sees how they are doing across the weeks and can take the record away. It should feel honest and encouraging, a plain picture, not a leaderboard. Success is the member understanding their trend and exporting a portfolio when they need one.

**Desktop, 1024 px and wider.** R2 member shell.
1. Top bar R2 (64 high), "Progress" is the active link. Provisional banner if relevant.
2. Body padding 32, top 40, 22 px between blocks, content cap 1120.
3. Header row, space between: H1 "Your progress" (34 / 1.1, 700) and primary "Export portfolio" (44 high, padding 0 20).
4. Stat cards: three equal columns with a 20 px gap. Each card is raised, hairline, radius 16, padding 24, gap 8. A Small label then the figure in Stat style (40 / 1, 700, text). "Submitted" with "5 of 6", "Average mark" with "14.2 / 20", "On time" with "4 of 5". The first figure counts matters released so far.
5. "Marks by week" card (padding 24, gap 8): H2 "Marks by week" (22 / 1.2, 600). Chart plate (8.16): sunken, 160 high, radius 12, padding 16, bars flex 1 with 14 gaps, fill brass, radius 6 on top corners, bottom aligned, heights proportional to the mark out of 20. Board values: 55, 62, 70, 68 and 75 percent, then Week 6 at 8 percent with 0.4 opacity. The plate has role img with the text alternative "Bar chart of marks by week" followed by the values. Caption in Small style: "Weeks 1 to 6. Week 6 not yet submitted." Each bar has a visible week label ("W1" to "W6", 12 px textMuted) below the plate and a tap or hover value "14 / 20".
6. "Matters" card (padding 8 24, hairline rules): H2 sits in a 52 high first row. Table rows at least 52 high, 16 px gap, 15 px textSecondary: matter name flexing and in text colour weight 600 ("Week 5 Unfair dismissal"), score right ("15 / 20", tabular), status pill (130 wide column): "Marked" success, "Late" warning, "Open" brass. The last row, "Week 6 Referral to the CCMA", shows "Not submitted" in place of the score. Each row is a link to S10 or to the matter. Newest first.
7. Requirement tag line (boards only).

**Tablet, 768 to 1023 px.** Derived.
1. Top bar 64 high, side padding 32.
2. Header row as desktop.
3. Stat cards: three columns become two, the third spans the full width, 20 px gaps.
4. Chart plate 160 high, full width.
5. Matters table with the same columns, row height 56.

**Phone, 360 to 767 px.**
1. Top bar 56 high, title "Progress", initials.
2. Content, 16 px gutters, 20 px top, 14 px gaps. H1 26 / 1.1, then the primary "Export portfolio" full width, 48 high, directly under it.
3. Stat cards: a two column grid with 10 px gap, the third card full width. Padding 14, figure 30 / 1.
4. Chart card padding 14, plate 160 high, bars 8 px gaps, labels 11 px stay above 12 by shrinking only the gap, caption below.
5. Matters become stacked cards, 12 px apart, padding 14: first line the matter name (16 / 600), second line the score, third the status pill aligned to the start, and the whole card is one tap target (minimum 72 high).
6. Bottom tab bar with Progress active.
7. At 320 the stat grid becomes one column.

**States.**
* Default: as above.
* Loading: three stat skeletons, a plate with six placeholder bars at 40 percent, five table row skeletons.
* Empty (no submissions yet): stat cards read "0 of 0" style figures replaced by "Nothing yet". The chart plate is replaced by the card "Your marks will show here after your first matter is marked." with a button "Go to this week's matter". Export portfolio is disabled with Small text "Available after your first mark."
* Export working: button shows "Working", then the file is offered and the toast reads "Portfolio ready."
* Export failed: toast "Portfolio not created. Try again." with reference.
* Tasks ended: a line under the header reads "Your weekly tasks ended. Everything you did is still here." and the Week row for new matters is gone.
* Offline: warning banner and last loaded data stays visible.
* Error: card "We could not load your progress." with Try again and reference.

**Behaviour and copy.**
* The portfolio is a PDF of the member's own marks, criteria scores and published comments. It never includes other members. It is built when asked, not stored.
* Average is the mean of published marks only, to one decimal place. "On time" counts submissions handed in before the deadline over submissions made.
* The chart is not the only source: the same numbers are in the table below.
* Keyboard: bars are focusable in order and expose their value in a tooltip and a live region.
* Copy: "Your progress", "Export portfolio", "Marks by week", "Weeks 1 to 6. Week 6 not yet submitted.", "Matters".

**Dark theme.** Plate #172130, bars #C8A56A, future bar at 0.4 opacity, stat figures #ECE7DB. Status pill colours switch to #6CCBA0, #E3B35A and #C8A56A.

**Board notes.** Matches Progress (Part 1). The week labels under bars, the empty state, the PDF content and the denominator rule are derived. The phone layout has no board.

### S12 Notifications and email preferences
* Route /app/notifications. Visible to signed in members. Source: Board (Account, Part 1, notifications and email preferences part). Requirement tags: NT2, NT3.

**Intention.** The member never misses a release, a deadline or feedback, and decides what lands in their inbox. It should feel like a tidy list, not a stream of noise. Success is the member seeing what is new, clearing it in a tap, and trusting that the toggles do what they say.

**Desktop, 1024 px and wider.** R2 member shell.
1. Top bar R2 (64 high), "Notifications" is the active link. A count of unread items is shown as a 20 circle badge with a brass border and 12 px Geist Mono text next to the link when above zero.
2. Body padding 32, top 40, 22 px between blocks, content cap 1120.
3. Header row, space between: H1 "Notifications" (34 / 1.1, 700) and secondary small button "Mark all read" (44 high, label 14 / 600) shown only when something is unread.
4. List card (table card, padding 8 24). Rows at least 52 high with a 1 px hairline top rule (none on the first). Each row: space between. Left: an 8 px brass dot for unread (none for read, a 20 px space keeps the text aligned), then the text in 15 px, text colour for unread and textSecondary for read, with the word "New" in brass Tag style after unread titles. Right: the time in Small style, such as "Mon 08:00". Board rows: "Week 6 matter is open" (unread), "Week 5 feedback published" (unread), "Reminder: submit by Friday 17:00" (read). Each row is one link to its target.
5. H2 "Email preferences" (22 / 1.2, 600).
6. Preferences card (padding 8 24): four rows, at least 52 high, hairline rules. Label left, toggle right (52 by 32, radius 99, on fill brass with a 24 px canvas knob at the right, off fill sunken with 1 px controlBorder and a controlBorder knob at the left). Rows: "New matter released" on, "Deadline reminders" on, "Feedback published" on, "Product news" off.
7. Small line under the card: "We always email you about payments and your account security. Those cannot be turned off."
8. Link row to "Account and your data" (a link, 44 high).
9. Requirement tag line (boards only).

**Tablet, 768 to 1023 px.** Derived.
1. Top bar 64 high.
2. Same order. List and preferences cards full width, rows 56 high.
3. "Mark all read" stays at the right of the header row.

**Phone, 360 to 767 px.**
1. Top bar 56 high, title "Alerts" at 17 / 700, initials. The bottom tab "Alerts" is active and carries a small unread dot.
2. Content 16 px gutters, 20 px top, 14 px gaps. H1 "Notifications" at 26 / 1.1.
3. "Mark all read" is a secondary small button under the H1, 44 high, aligned to the start.
4. Notification list: each row a card or a row of the list card at least 64 high. Title line 15 px, time line in Small style, "New" word and dot on unread. The tap target is the whole row.
5. "Email preferences" H2 at 20 px. Toggles as rows 56 high with the label wrapping up to two lines and the 52 by 32 toggle at the right.
6. At 320 labels wrap at the toggle, and the toggle never shrinks.

**States.**
* Default: mixed read and unread.
* Loading: five row skeletons and four toggle skeletons.
* Empty: card with a 56 circle bell icon in a brass outline, H2 "You are all caught up", a sentence "New matters, deadlines and feedback will show here." and no button.
* Toggle saving: the toggle freezes for under a second with a 16 px spinner. Success shows the toast "Saved."
* Toggle failed: the toggle returns to its old position and an error banner "Not saved. Your choice was not changed. Try again." shows.
* Offline: banner, toggles disabled with Small text "Reconnect to change your emails."
* Rate limited: "Too many changes. Try again in 30 seconds."

**Behaviour and copy.**
* Opening a notification marks it read. "Mark all read" announces "All notifications marked read" politely.
* Toggles are switches with role switch and state on or off, labelled by their text. Space toggles. Changes save on the spot, there is no Save button.
* Product news is off by default and is only ever on because the member chose it, which keeps marketing consent explicit under POPIA.
* Unread dots never carry meaning alone, the word "New" is always there.
* Copy: "Notifications", "Mark all read", "Email preferences", "New matter released", "Deadline reminders", "Feedback published", "Product news", "You are all caught up".

**Dark theme.** Toggle on fill #C8A56A with a #0B1017 knob, off fill #172130 with a #6F7886 knob. Dot and "New" #C8A56A. Row rules rgba(236,231,219,0.10).

**Board notes.** Matches the top two parts of Account (Part 1). That board also draws the "Account and your data" card on the same page, this spec moves it to S13 and keeps a link. The empty state, the footnote and the unread badge on the nav link are derived.

### S13 Account and your data
* Route /app/account. Visible to signed in members. Source: Board (Account, Part 1, last card), adapted. Requirement tags: CP2, CP3, AC10.

**Intention.** One calm place where the member controls their details, their sign in and their data. It should feel honest and unhurried, with the risky actions clearly apart from the safe ones. Success is the member finding what they need in under ten seconds and never touching Delete by mistake.

**Desktop, 1024 px and wider.** R2 member shell. The avatar menu opens this page, no top bar link is active.
1. Top bar R2 (64 high), no active link.
2. Body padding 32, top 40, 22 px between blocks, content cap 1120.
3. H1 "Account and your data" (34 / 1.1, 700).
4. "Your details" card (raised, hairline, radius 16, padding 24, gap 10). Rows at least 52 high with hairline top rules, label left (15 px, textSecondary, with the current value in text colour below it at 15 px 600), secondary button right (44 high, padding 0 20, 90 wide minimum). Rows: "Name and email" with "Edit", "Study details" (degree, year of study, school) with "Edit". Edit opens a dialog (480 wide) with the fields and "Save changes". Changing email sends a verification link to the new address and keeps the old one until it is verified.
5. "Appearance" card (padding 24): H3 "Theme", a row of three radio option cards (48 high, radius 12): "System", "Light", "Dark". Selected has a 2 px brass border. The choice is remembered on this device.
6. "Password and sign in" row (inside the details card or its own card, padding 24): label "Password and sign in" and secondary "Change", linking to S14.
7. "Membership" row: "Platform access until [END DATE]" and "Weekly tasks until [END DATE]" in Small style with a secondary "View membership" button linking to M05.
8. "Your data" card (padding 24, gap 10): H2 "Your data" (22 / 1.2, 600). Rows: "Download everything we hold about you" with secondary "Request export" (links to S15), "Delete my account" with a destructive button "Delete" (transparent, 1 px error border, label error, #A32A2A light, #F08A8A dark) linking to S16. A 24 px gap separates the delete row from the rest.
9. Small paragraph: "Requests are handled by our Information Officer within 30 days, under POPIA. Information Officer: [INFORMATION OFFICER NAME], [INFORMATION OFFICER EMAIL]."
10. "Sign out" secondary button at the bottom left, 44 high.
11. Requirement tag line (boards only).

**Tablet, 768 to 1023 px.** Derived.
1. Top bar 64 high, side padding 32.
2. Same order and widths, cards full width. Rows 56 high.
3. Theme radio cards in a row of three, each a third of the card.

**Phone, 360 to 767 px.**
1. Top bar 56 high, title "Account", initials. There is no Account tab, the page is reached through the initials button, which opens it.
2. Content 16 px gutters, 20 px top, 14 px gaps. H1 26 / 1.1.
3. Cards padding 14 to 16. Rows at least 64 high with the button below the value when the label is long, buttons 44 high minimum and 48 in the Your data card.
4. Theme options stack as three radio cards, 48 high.
5. The Delete button is full width and 48 high, with 24 px above it.
6. Sign out is a full width secondary button, 48 high.
7. Edit dialogs become bottom sheets.
8. At 320 the buttons stack under the labels, never beside them.

**States.**
* Default: as above.
* Loading: skeletons shaped like the rows.
* Saving details: "Working" in the dialog, then the toast "Saved." and the new value in the row.
* Failed to save: error banner in the dialog, values kept.
* Email change pending: Small line under the email "New address waiting for verification: [NEW EMAIL]. Resend link."
* Theme changed: applies at once, no toast.
* Open data request: the Request export button is replaced with a success outline pill "Requested" and a link to S15.
* Offline: banner, edit and request buttons disabled.
* Rate limited: calm message with a countdown.

**Behaviour and copy.**
* Everything here is the member's own data, so no one else can see it. Email and name changes are written to the audit log.
* Focus order follows the top to bottom order. Dialogs trap focus and return it to the trigger.
* Delete is deliberately last, apart and outlined in error, never filled.
* Copy: "Account and your data", "Name and email", "Password and sign in", "Download everything we hold about you", "Request export", "Delete my account", "Requests are handled by our Information Officer within 30 days, under POPIA."

**Dark theme.** Theme option selected border #C8A56A. Delete button border and label #F08A8A. Cards #111823 on canvas #0B1017.

**Board notes.** Matches the last card of Account (Part 1) and the "Account and your data" heading. The details rows, theme, membership row and sign out are derived from the Profile intent in the earlier notes. The board shows only four rows. Company details such as the Information Officer are placeholders until supplied.

### S14 Change password
* Route /app/account/password. Visible to signed in members. Source: Board (Security, Part 2, Change password card). Requirement tags: AC10.

**Intention.** A short, safe task. The member replaces their password and knows it worked, and that other devices are now signed out. It should feel quick and reassuring. Success is a strong new password set in under a minute without confusion about the rules.

**Desktop, 1024 px and wider.** R2 member shell with R5 centred card.
1. Top bar R2 (64 high), no active link.
2. Card centred, 480 wide, top margin 64, raised, hairline, radius 16, padding 28, vertical gap 14, left aligned.
3. Eyebrow "Change password" (Eyebrow style, brass).
4. H1 "Choose a new password" (H2 card, 24 / 1.15, 700).
5. Field "Current password": label 14 / 600 textSecondary, 6 px gap, input at least 44 high, radius 12, 1 px controlBorder, raised fill, padding 0 14, 16 px text, show toggle 44 by 44 inside the right end.
6. Field "New password": same input. Under it, strength meter 6 px high, radius 3, track sunken, fill success, 14 px gap above, and the line "Strong. Not found in known leaks." in 14 px success colour (#1F6B4A light, #6CCBA0 dark) with a tick icon. Helper text before typing: "Use a long phrase you will remember. At least 12 characters." (the length is a setting).
7. Primary button "Update password" (44 high, full width of the card).
8. Small line "Other devices are signed out when you change it." in Small style.
9. Link "Back to account" (44 high hit area).
10. Requirement tag line (boards only).

**Tablet, 768 to 1023 px.** Derived.
1. Top bar 64 high.
2. Card centred, 480 wide, top margin 40, padding 28, same content.

**Phone, 360 to 767 px.**
1. Top bar 56 high, title "Password", a back arrow 44 by 44 at the left.
2. Card full width minus 32, top margin 24, padding 24, gap 14.
3. H1 at 26 / 1.1 is inside the card, eyebrow above it.
4. Inputs 48 high, 16 px text. Primary button full width, 48 high. Bottom tab bar visible, content scrolls above it.
5. When the keyboard is open the button stays inside the card and scrolls into view above the keyboard.
6. At 320 padding drops to 20.

**States.**
* Default: empty fields, button enabled.
* Typing: the meter fills as strength rises. Weak: meter at 25 percent in warning colour with "Too easy to guess. Add more words." Fair: 50 percent in warning. Strong: success.
* Found in leaks: error under the field, "That password appears in known leaks. Choose another one." with an error icon and a 2 px error border.
* Wrong current password: field error "That is not your current password." Focus moves to that field.
* Mismatch with the old one: "Your new password must be different from the current one."
* Working: "Working" with the spinner, fields disabled.
* Success: the member returns to S13 with the toast "Password updated. Other devices were signed out." An email "Your password was changed" goes to the member.
* Rate limited: "Too many attempts. Try again in 10 minutes." with a countdown, and the Sign in paused screen applies after repeated failures.
* Offline: banner, button disabled.
* Session too old: the standard sheet asks the member to sign in again before the change.

**Behaviour and copy.**
* Fields have autocomplete hints: current password and new password, so password managers work. No paste blocking.
* Errors appear under their field with an icon, and a summary banner at the top of the card lists them as links when there is more than one.
* Enter submits. Focus order: Current password, its show toggle, New password, its show toggle, Update password, Back to account.
* The strength line is a polite live region.
* Copy: "Choose a new password", "Current password", "New password", "Update password", "Other devices are signed out when you change it."

**Dark theme.** Meter fill #6CCBA0 on #172130. Primary button brass #C8A56A with label #0B1017.

**Board notes.** Matches Security (Part 2) card 4. Strength levels, error copy, the email notice and the helper text are derived.

### S15 Download your data
* Route /app/account/export. Visible to signed in members. Source: Board (Security, Part 2, Data export card). Requirement tags: CP2.

**Intention.** The member can ask for a copy of everything held about them and understands when it will arrive. It should feel plain and respectful, a right being honoured. Success is a clear request on record with a reference number.

**Desktop, 1024 px and wider.** R2 member shell with R5 centred card, 480 wide.
1. Top bar R2 (64 high), no active link.
2. Card centred, 480 wide, top margin 64, raised, hairline, radius 16, padding 28, gap 14.
3. Eyebrow "Data export".
4. H1 "Download your data" (24 / 1.15, 700).
5. Paragraph (15 / 1.5): "We will prepare a file with your profile, drafts, submissions, marks and feedback, and email you a link that works for 7 days."
6. Primary button "Request export" (44 high, padding 0 20, aligned to the start).
7. Success banner shown after the request: 1 px success border, raised fill, radius 12, padding 14 16, tick icon 20, bold success lead "Requested." then "Expect it within 30 days, usually much sooner. Reference D2041." The reference is in Geist Mono.
8. "Your earlier requests" list (derived, shown when there is at least one): H3 "Your earlier requests", rows at least 52 high with hairline rules: reference in Mono, date in Small style, status pill. Statuses: "Requested" (brass outline), "Ready" (success outline, with a link "Download" that works for 7 days), "Expired" (textMuted outline).
9. Small line: "Handled by our Information Officer, [INFORMATION OFFICER NAME], under POPIA."
10. Link "Back to account".
11. Requirement tag line (boards only).

**Tablet, 768 to 1023 px.** Derived.
1. Top bar 64 high. Card 480 wide, top margin 40, same content. The earlier requests rows are 56 high.

**Phone, 360 to 767 px.**
1. Top bar 56 high, title "Your data" and a 44 by 44 back arrow.
2. Card full width minus 32, top margin 24, padding 24.
3. H1 at 26 / 1.1, paragraph 15 px.
4. "Request export" is full width, 48 high.
5. The banner is full width of the card, 14 px text.
6. Earlier requests become cards (title line reference, one date line, one status pill, one Download button 44 high), 12 px apart.
7. At 320 the reference wraps to two lines.

**States.**
* Default: button enabled, no banner.
* Working: button shows "Working", width kept.
* Requested: banner appears, the button becomes disabled with Small text "You already have a request open." and the polite live announcement says "Export requested. Reference D2041."
* Ready: the member gets an email with a link and the row shows "Ready" with "Download" and a Small line "Link works until Sat 14 Nov, 14:02." (7 days, South African time).
* Expired: the row shows "Expired" and the button "Request export" is enabled again.
* Failed: error banner "Not requested. We could not save your request. Try again." with reference.
* Offline: banner and disabled button.
* Rate limited: "You can only ask once a day. Try again tomorrow." with the time.
* Loading: skeleton for the paragraph and button.

**Behaviour and copy.**
* The download link needs the member to be signed in and is audited. It names only the member's own data.
* A request is recorded in the data requests list that the owner sees (A15), with the 30 day clock.
* Focus after pressing Request export moves to the banner.
* Copy: "Download your data", "Request export", "Requested.", "Expect it within 30 days, usually much sooner."

**Dark theme.** Banner border and lead #6CCBA0. Pills #C8A56A, #6CCBA0, and #8E8B80. Primary brass with a dark label.

**Board notes.** Matches Security (Part 2) card 5. The earlier requests list, the expiry display and the rate limit are derived. The 30 days and 7 days come from the board and the privacy notice.

### S16 Delete my account
* Route /app/account/delete. Visible to signed in members. Source: Board (Security, Part 2, Delete account card). Requirement tags: CP3.

**Intention.** Give the member a real, respectful way out, with no tricks. The screen should feel serious and plain, never guilt tripping. Success is a deliberate, informed request, or a calm retreat to the account page.

**Desktop, 1024 px and wider.** R2 member shell with R5 centred card, 480 wide.
1. Top bar R2 (64 high), no active link.
2. Card centred, 480 wide, top margin 64, raised, hairline, radius 16, padding 28, gap 14.
3. Eyebrow "Delete account".
4. H1 "Delete my account" (24 / 1.15, 700).
5. Warning banner (8.9, error): 1 px error border (#A32A2A light, #F08A8A dark), raised fill, radius 12, padding 14 16, icon 20, 14 px text with bold error lead "This cannot be undone." then "Your drafts and personal details are removed. Marks needed for records are kept as described in the privacy notice." The words "privacy notice" are an underlined link to /privacy.
6. Paid access line (derived, Small style): "Your paid access ends when your account is deleted. [COMPANY TO CONFIRM ANY REFUND POSITION]."
7. Field: label "Type DELETE to confirm" (14 / 600), input at least 44 high, radius 12, 1 px controlBorder, raised fill, 16 px text, empty at start. Matching is exact and case sensitive.
8. Action row: secondary "Cancel" (44 high), destructive "Request deletion" (44 high, transparent, 1 px error border, error label). The destructive button is disabled until the input says DELETE, with disabled fill and textMuted label.
9. Confirmation dialog on press (480 wide, radius 20, padding 28): title "Request deletion?", body "We will start removing your account. Our Information Officer will confirm when it is done, within 30 days.", buttons "Keep my account" (secondary) and "Request deletion" (destructive), right aligned.
10. Requirement tag line (boards only).

**Tablet, 768 to 1023 px.** Derived.
1. Top bar 64 high. Card 480 wide, top margin 40, same content and spacing.
2. Dialog 480 wide, centred.

**Phone, 360 to 767 px.**
1. Top bar 56 high, title "Delete account", back arrow 44 by 44.
2. Card full width minus 32, top margin 24, padding 24.
3. H1 26 / 1.1. Banner 14 px.
4. Input 48 high. Buttons stacked and full width, 48 high, the safe one first: "Cancel" then "Request deletion".
5. The confirmation becomes a bottom sheet, radius 20 on the top corners, padding 24, stacked buttons with "Keep my account" first.
6. At 320 padding 20 and the banner wraps to four lines.

**States.**
* Default: input empty, Request deletion disabled.
* Typed correctly: button enabled, still outlined in error colour.
* Typed wrongly: no error until blur, then Small text "Type DELETE in capital letters to continue."
* Working: "Working" in the dialog button.
* Requested: the page becomes a success card: tick circle, H1 "Deletion requested", "Reference D2042. You will get an email when it is done. Until then your account works as normal." and links "Cancel this request" (works until processing starts) and "Back to account".
* Already requested: the page opens on that success card.
* Failed: error banner in the dialog, "Not requested. Nothing was changed. Try again."
* Offline: banner, buttons disabled.
* Rate limited: calm countdown.
* Session too old: the sign in sheet asks for the password first.

**Behaviour and copy.**
* Request is a request to the Information Officer, not an instant wipe. It appears in A15 (data requests) with a 30 day clock, and the audit log keeps a minimal non personal record that a deletion happened, as the privacy notice says.
* Focus order: H1, privacy link, input, Cancel, Request deletion. In the dialog the first focus is "Keep my account".
* Enter in the input does not submit, so the dialog is always the last step.
* Screen readers hear the banner as an alert region when the page loads.
* Copy: "Delete my account", "This cannot be undone.", "Type DELETE to confirm", "Request deletion", "Keep my account".

**Dark theme.** Banner border and lead #F08A8A. Destructive button border and label #F08A8A. The dialog has the only shadow, 0 12 px 40 px rgba(0,0,0,0.18).

**Board notes.** Matches Security (Part 2) card 6. The paid access line, the confirmation dialog, the requested state and the cancel path are derived. The refund position is unknown and stays a placeholder until the company decides it.

### S17 No matter this week
* Route /app (empty state). Visible to a member with active PRACTICAL_TASKS in a week where no matter is yet released. Source: Board (States, "No matter this week yet"). Tags: TK8 ST1 NT1.

**Intention.** Reassure the member that nothing has gone wrong. The next matter has simply not opened. They should know when and be able to use the time (see past matters). Success is that they do not contact support.

**Desktop, 1024 px and wider.** The dashboard layout (S01) with the matter card replaced by the state card.
1. R2 member shell, Dashboard active, provisional banner if applicable.
2. Greeting block: H1 "Good morning, Musa" (34) and Body (17): "There is no matter open this week."
3. State card, raised, hairline, radius 16, padding 32, minimum height 380 (the board), gap 14, left aligned, full inner width. Icon holder 56 circle with 1 px brass border and a 24 px document icon in brass. H2 card "No matter this week yet" (24 / 1.15 700). Body (16): "The next matter is released on Monday at 08:00. We will email you when it opens." Secondary button "See past matters" (44 high, goes to S02).
4. Two card row (20 gap): "Latest feedback" and "Your progress", as S01 item 5.
5. Recent notifications card, as S01.
6. Footer links.

**Tablet, 768 to 1023 px.** State card full width, padding 28, minimum height 320. Two cards in a row of two, notifications below.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Top bar 56 high, bottom tab bar with Home active.
2. H1 at 26, intro hidden.
3. State card full width minus 32, padding 24, minimum height 300, button full width 48 high.
4. Feedback and progress cards stacked, 14 gap, notifications card with two rows.
5. Bottom padding 72. At 320 the icon holder is 48.

**States.**
* Default as above. Release time is read from the schedule, in South African time.
* Loading: skeleton state card.
* Matter opens while the page is open: a polite announcement "Your matter for this week has opened" and an info banner "**Heads up.** Your matter is open." with a primary "Go to my matter" button.
* Holiday or paused week: copy changes to "There is no matter this week. The next one opens on Monday 8 Feb at 08:00."
* Error: Something went wrong card. Offline: offline banner.

**Behaviour and copy.**
* See past matters opens S02. The page rechecks the release every 5 minutes while visible.
* Focus goes to the H1. Key copy: "No matter this week yet", "The next matter is released on Monday at 08:00. We will email you when it opens."

**Dark theme.**
* Icon holder border and icon #C8A56A, card raised #111823, hairline rgba(236,231,219,0.10), no shadow.

**Board notes.** Matches the "No matter this week yet" card on the States board. The surrounding dashboard cards are shown from S01.

### S18 Tasks ended, renew
* Route /app (lapsed tasks). Visible to a member whose PRACTICAL_TASKS entitlement has ended but whose PLATFORM_ACCESS remains. Source: Derived (dashboard from S01 with a notice card). Tags: PY7 PY8 TK8 LP1.

**Intention.** After the paid period new weekly matters stop, but the member keeps the rest of the platform. They should understand this at a glance, feel nothing has been taken away, and know how to renew. Success is a Renew click, or calm browsing of old work.

**Desktop, 1024 px and wider.** The S01 dashboard layout, with the matter card replaced by a notice card and two Coming soon cards added.
1. R2 member shell, Dashboard active. All links stay available.
2. Greeting block: H1 "Good morning, Musa" (34) and Body (17): "Your weekly practical tasks have ended. Everything you have done is still here."
3. Notice card, raised, radius 16, padding 24, gap 12, 1 px hairline, with a 2 px brass bar along its left edge. Pill "Tasks ended" (neutral, textMuted outline). H2 "Your practical tasks have ended" (22 / 1.2 600). Body (16): "Your 12 months of weekly matters finished on Fri 6 Nov. Your marks, feedback and portfolio stay open. Renew to get new matters every week." Button row, 12 gap: primary "Renew" (44 high) and secondary "See past matters". Small: "Renewal is by EFT, like your first payment."
4. Two card row (20 gap): "Latest feedback" (last published mark and comment line, "Read feedback") and "Your progress" (for example "12 matters done. Average mark steady.", bar, "Open portfolio").
5. "Coming soon" row, two cards equal width with a 20 gap, dashed (1 px dashed hairline), raised, padding 24, gap 10. Card one: pill "Coming soon" (brass outline), H3 "Tutorship", Small "Guidance from a tutor. Not available yet." Card two: pill "Coming soon", H3 "Career readiness hub", Small "Tools for your first job. Not available yet." Neither has a button and neither is focusable (they are not links).
6. Recent notifications card as S01.
7. Footer links.

**Tablet, 768 to 1023 px.** Same order. Notice card full width, buttons side by side. Feedback and progress in a row of two. Coming soon cards in a row of two, 20 gap, about 340 each. Notifications full width.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Top bar 56 high, bottom tab bar 56 high (Home active).
2. H1 at 26, intro in Body dense.
3. Notice card, padding 16, brass left bar 2 px. Pill, H3 compact "Your practical tasks have ended", Body dense, primary "Renew" full width 48 high, secondary "See past matters" full width 44 high.
4. Feedback card and progress card stacked.
5. Coming soon cards stacked, 14 gap, padding 16.
6. Notifications card with two rows. Bottom padding 72.
7. At 320 the buttons keep full width and the pill wraps above the title. At 200 percent text everything stays one column.

**States.**
* Default as above.
* Loading: skeleton notice card and two half cards.
* Renewal in progress: the Renew button shows "Working", then M01 opens. If an unpaid renewal order exists the button says "Continue renewal".
* Renewal pending: after proof, the notice becomes info "**Heads up.** We are checking your renewal payment. New matters start when it is confirmed." and Renew is replaced by "View my order".
* Renewal provisional: the notice disappears and the provisional banner shows (see S01).
* Platform access also gone: the member sees M05 instead.
* Error, offline and rate limited: standard states.

**Behaviour and copy.**
* Renew creates a new order and opens M01. Prices come from settings.
* The rest of the platform (Matters list, Progress, Notifications, Account) stays fully available. In S02 the open card is replaced by this notice.
* Focus goes to the H1. Key copy: "Your practical tasks have ended", "Renew to get new matters every week", "Coming soon".

**Dark theme.**
* Brass left bar #C8A56A, brass pills #C8A56A, Renew button brass with #0B1017 label, dashed card border rgba(236,231,219,0.10) at 1 px dashed.

**Board notes.** No board for the notice card. The Coming soon cards follow the dashed card style of the MattersList board. Needs a board for the notice card and the Coming soon cards. The 12 month period comes from the business plan and is a setting.

## 14. Marker screens

### K01 Marking queue
* Route /marker. Visible to markers (and to administrators and the owner for oversight, read only). Source: Board (MarkerQueue). Tags: MK1, MK2, MK3, MK10.

**Intention.** A marker opens this page to see what is waiting, what is theirs and what is late, and to start or resume a review in one click. It should feel calm and small: a short list, a clear oldest item, no student names. Success is a marker landing on the right submission within two clicks.

**Desktop, 1024 px and wider.**
1. Shell R3 marker top bar, 64 px high, canvas, 1 px hairline below, padding 0 32. Wordmark "LM Legal" 18 px 700, links "Queue" (active, text, weight 600, 2 px brass inset underline) and "Calibration" (textSecondary), avatar 36 px with initials "TM" at the right.
2. Page area padding 40 32, vertical gap 22, content capped at 1120 inner width when the window is wider than 1280.
3. H1 "Marking queue", H1 style 34 / 1.1, text colour.
4. Intro line directly under the H1, Body 16 textSecondary: "6 waiting. Oldest has been waiting 2 days. Target is feedback within 5 working days." The numbers come from live data.
5. Filter chip row, 12 px gaps, each chip 44 high, 16 px side padding, 99 radius, 15 px label: "Waiting 6" (selected: 2 px brass border, text colour, weight 600), "Mine 2", "Published 41", "Late only". Chips are a single choice group except "Late only", which is a toggle that combines with the others.
6. Table card (8.3 table card): raised, 1 px hairline, radius 16, padding 8 24. Header row 44 high, Caption 13 px 600 textMuted: "Ref" (60 wide), "Matter" (fills), "Submitted" (110), "Status" (90), action column (90). Column gap 16.
7. Rows: minimum height 64, 1 px hairline top rule (none above the first row), 15 px textSecondary. Ref in Geist Mono tag style, for example "S1042". Matter reads "Week 6 Referral to the CCMA", text colour weight 600. Submitted reads "Fri 16:58". Status pill: "New" (brass), "Late" (warning), "Draft" (warning, a saved unfinished review). Action is a primary small button 90 wide, 44 high, label "Review", or "Resume" when a draft exists.
8. Footnote under the card, Small 14 textMuted: "Student names are hidden until the mark is published, to keep marking fair."
9. Sorting: oldest submission first within each filter. Late items show their pill but are not moved.
10. Footer area: none. Page bottom padding 40.

**Tablet, 768 to 1023 px.**
1. Shell R3 top bar, 64 high, padding 0 24, links stay in the bar.
2. Page padding 32 top and 24 sides, gap 20. H1 30 / 1.1.
3. Intro line wraps to two lines at most.
4. Chip row stays on one line up to 700 px of content; if it does not fit it wraps to a second line with 8 px row gap.
5. Table card keeps the table with the same columns, the Matter column shrinks, "Submitted" narrows to 96. Rows 64 minimum.
6. Footnote same. Action buttons stay 90 wide.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Top bar 56 high, padding 0 16, title "Queue" 17 px 700 at the left, initials "TM" 14 px textMuted at the right, hairline below.
2. Content padding 20 16, gap 14. H1 phone 26 / 1.1 "Marking queue".
3. Intro line Body dense 15, wraps to three lines.
4. Filter chips in a single row that scrolls sideways inside its own strip (the only allowed sideways scroll), chips 44 high, 8 px gap, 16 px left inset so the first chip aligns with the gutter.
5. Each table row becomes a card: raised, hairline, radius 16, padding 16, gap 10, 12 px between cards. Top line: Ref tag at the left, status pill at the right. Second line: matter title 16 px 600. Third line: "Submitted Fri 16:58" Small 14. Last line: primary button "Review" full width, 48 high.
6. Footnote under the last card, Small 14.
7. Bottom tab bar, 56 high plus safe area: "Queue" (active, 2 px brass top inset line) and "Calibration", two equal tabs.
8. At 320 the card status pill drops under the Ref line, the button stays full width.

**States.**
* Default: as described.
* Loading: intro line and chip row show sunken skeleton bars (12 high, 6 radius), table card shows three skeleton rows of 64 px.
* Empty (nothing waiting): card centred, 56 circle icon holder, H2 card "Nothing waiting", sentence "New submissions will show here. We will not email you for every one." No button.
* Empty filter (for example no late items): inside the card one row of Small text "No late submissions. Nice."
* Error: error banner above the table, "Not saved." style does not apply. Copy: "We could not load the queue. Try again. Reference a1b2c3d4." with a secondary "Try again" button.
* Offline: full width warning banner under the top bar, "You are offline. Your work is kept on this device." with "Try again".
* Rate limited: calm line "Too many requests. Try again in 20 seconds." with a countdown.
* Success: after publishing from K02 the queue shows the toast "Mark published. S1039 is now with the student." and the row leaves Waiting and counts under Published.
* Reassigned away: a row moved to another marker disappears from Mine and a polite live message says "S1042 was moved to another marker."

**Behaviour and copy.**
* Tab order: skip link, nav links, avatar menu, chips, table row buttons in order, footnote.
* Chips act as radio buttons with arrow keys. Counts update live and are announced politely ("Waiting 5").
* "Review" opens K02 for that submission and marks it as claimed by the marker, so two markers never open the same one. If it is already claimed the button says "Taken" (disabled) and the pill shows the other marker's initials.
* "Resume" opens the saved draft at the last scored criterion.
* Ref is the anonymous submission reference. It is never a student number.
* Focus moves to the H1 after the page loads.

**Dark theme.** Canvas #0B1017, card raised #111823, hairlines rgba(236,231,219,0.10). Primary "Review" buttons turn brass (#C8A56A) with label #0B1017. Pill colours use the dark status values (warning #E3B35A, brass #C8A56A). Selected chip border is brass #C8A56A.

**Board notes.** Matches the MarkerQueue board. The board draws the Draft pill in brass; the status map in section 3.3 puts Draft under warning, so the spec uses warning. The board's 70 px status column is widened to 90 so "Late" and "Draft" never clip. The shell uses R3 with the same tabs as the board.

### K02 Review
* Route /marker/review/:id. Visible to the marker who claimed it, and to administrators and the owner (read only after publishing). Source: Board (MarkerReview) with Part 2 Main for the dialog. Tags: MK4, MK5, MK6, MK7, MK8, MK9, MA3.

**Intention.** The marker reads the work, scores five criteria, writes comments and publishes. The page must make the total obvious, make a mistaken publish hard, and keep the student anonymous. Success is a published mark with comments, reached without losing a word of work.

**Desktop, 1024 px and wider.**
1. Shell R3 top bar, 64 high, "Queue" active.
2. Body is R9 two panel: padding 32, left work column fills the width (minimum 0 so long text wraps), right score column 360 wide, 24 px gap. Both columns have 16 px vertical gaps.
3. Left column, top: status pill "Submission S1039, late" (warning, 13 px 600, outline 1 px, aligned to the start). A submission that is on time reads "Submission S1042" in a brass pill.
4. H1 workspace "Week 6 Referral to the CCMA", 30 / 1.1, text colour.
5. Card "Student answers": raised, hairline, radius 16, padding 20, gap 10. H3 17 px 600 "Student answers". Body Small 14: "Dismissal type: misconduct. Forum: CCMA. Time limit: 30 days. Decision: condonation." Each question is a label and answer pair, one per line when there are more than four.
6. Card "Memo, 412 words": same card. H3 includes the live word count. Memo text in Body card 16 / 1.5 textSecondary, line length capped at 75 characters, scrolls with the page (not inside the card).
7. Card "Model answer", visible to the marker only. H3 "Model answer", a small pill "Marker only" (brass) at the top right of the card. Small text: "Visible to you only. Released to the student when its release rule is met." Then the model answer text, collapsed to 8 lines with a "Show full answer" link. Never rendered in the student bundle.
8. Right column, five criteria cards in order: "Issue identification", "Application of law", "Procedure and forum", "Advice and prospects", "Clarity and structure". Each card: raised, radius 16, padding 20, gap 10, H3 17. A row of five score squares labelled 0, 1, 2, 3, 4: each 44 by 44, radius 12, 1 px controlBorder, number 15 px textSecondary, 8 px gaps. Selected: fill primary, label onPrimary, weight 600, border primary. Under the squares a text area for an optional comment on that criterion, minimum height 80, radius 12, 1 px controlBorder, padding 12, label "Comment on this criterion, optional" (Label 14). The level descriptor from the rubric (A04) shows as Small 14 textMuted under the squares for the selected level.
9. Card "Overall comment": text area minimum height 120, label "Overall comment". Under it a row spread across: running total in Score inline 28 / 1 700 brass, "15 / 20", and at the right Small "Autosaved" (turns to "Saving" and "Not saved" with a Retry link).
10. Button row at the bottom of that card: "Save draft" (secondary, 44 high, padding 0 20) and "Publish mark" (primary, 44 high). 12 px gap.
11. The right column is sticky 88 px below the viewport top and scrolls inside itself when taller than the viewport.
12. Requirement tag line, boards only.

**Publish confirm dialog (O01).** Opens from "Publish mark": scrim, dialog 480 wide, raised, radius 20, padding 28, gap 14, dialog shadow. Title H3 17 px 600 "Publish this mark?". Body 16 textSecondary: "The student will be told straight away and the model answer unlocks. You cannot edit it after publishing." Under the body a summary line in Small 14: "Total 15 / 20, five criteria scored." Actions right aligned: "Keep editing" (secondary, focused first) and "Publish mark" (primary). The model answer line reads this way only when the release rule is "after the mark is published"; with the other rule it reads "The student will be told straight away. You cannot edit it after publishing."

**Tablet, 768 to 1023 px.**
1. Top bar 64 high, padding 0 24.
2. Work column fills the page width, padding 24, gap 16. Pill, H1 30, the three cards as on desktop, line length stays 75 characters.
3. The score column becomes a bottom drawer: 360 high, raised, hairline top border, radius 20 on the top corners, anchored to the bottom, with a 44 high handle row showing "15 / 20" (Score inline 28, brass) and the buttons "Save draft" and "Publish mark" side by side.
4. Dragging or tapping the handle expands the drawer to full height (under the top bar), where the five criteria cards stack in one column of 480 width, centred. A "Close" icon button 44 by 44 collapses it.
5. Page bottom padding 392 so content is never hidden under the drawer.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. This is screen K04. See K04 for the full phone layout.

**States.**
* Default: as described, no scores selected, total shows "0 / 20" and "0 of 5 scored" in Small.
* Loading: pill, H1 and three card skeletons on the left, five skeleton cards on the right.
* Partly scored: "Publish mark" is disabled (disabledFill, textMuted label) and a Small line under the buttons says "Score all five criteria to publish. 3 of 5 done."
* Draft resumed: banner Heads up (info) "Heads up. Your saved draft was restored."
* Saving, saved, not saved: the autosave text changes. Not saved is an error pill with "Retry".
* Working: "Publish mark" in the dialog shows the 18 px spinner and "Working" at the same width.
* Success: dialog closes, toast "Mark published. S1039 is now with the student.", page becomes read only with a success pill "Published" and score squares locked.
* Error: error banner "Not saved. We could not publish. Your scores are kept. Reference a1b2c3d4." Dialog stays closed.
* Conflict: if an administrator reassigned the submission, banner "This submission was moved to another marker. Your draft is kept." and publishing is disabled.
* Offline: full width warning banner, scores kept locally.
* Rate limited: calm message with countdown on the buttons.

**Behaviour and copy.**
* Score squares are a radio group per criterion; arrow keys move and select, Space selects. Each has an accessible name "Issue identification, 3 out of 4".
* The running total is a polite live region.
* Autosave runs 1.5 seconds after the last change and on every score change.
* Tab order: skip link, nav, left column links, criteria in order (squares then comment), overall comment, Save draft, Publish mark.
* Publishing needs all five scores and no minimum comment. A comment of 0 to 2000 characters per box.
* Student names, emails and numbers never appear. If a student wrote their name in the memo the marker may use "Flag for the administrator" (link under the memo).
* Escape closes the dialog and focus returns to "Publish mark".
* "Save draft" gives the toast "Draft saved at 14:02".

**Dark theme.** Score square selected fill is brass #C8A56A with #0B1017 label. Total number brass #C8A56A. Dialog uses raised #111823 with its hairline and the shadow. The model answer card carries a 1 px brass left edge in both themes so it is not mistaken for student work.

**Board notes.** Matches MarkerReview and the publish dialog on Part 2 Main. Conflict: the board says the model answer is "Released to the student once you publish" and the dialog says it unlocks on publish, while the business plan says after submit. The spec shows the board wording as the default and says "when its release rule is met" elsewhere. The board draws score squares 44 by 44 with radius 12, matching 8.2.

### K03 Calibration, handover and reassign
* Route /marker/calibration. Visible to markers; reassign controls also to administrators. Source: Board (Calibration, Part 2). Tags: MK10, AD3.

**Intention.** Markers score the same three anonymous samples, see how far they sit from the group and write a short note so the group can agree what each level looks like. The lower half lets a marker hand work to someone else without losing scores. The feeling is collegial, not a test.

**Desktop, 1024 px and wider.**
1. Shell R3 top bar, "Calibration" active.
2. Page padding 32, gap 18, content width fills up to 1120.
3. Title row, space between: H1 workspace "Calibration" 30 / 1.1 at the left, pill "Round 1 of 3" (brass) at the right.
4. Intro, Body dense 15 textSecondary, up to 75 characters wide: "Before the pilot and every month after, markers score the same 3 anonymous sample answers. We compare scores and agree what each level looks like."
5. Table card, padding 8 24: header row 44 with "Sample answer" (fills), "You" (60), "Group" (80), "Gap" (70). Rows 56 minimum: "Sample A" text weight 600, "16", "15.5", "0.5". The gap shows in warning bold when 2.0 or more ("2.0" for Sample B). Numbers use tabular figures. Each sample row ends with a small secondary "Open" button (90 wide) that opens the sample for scoring in K02 style.
6. Warning banner (8.9), 14 px: "Sample B differs by 2 marks. Add a note on how you read "Application of law" so the group can agree." First words bold in warning.
7. Note card, raised, padding 22 24, gap 12: H3 16 "Your note on Sample B", text area minimum height 120, and a row: Small "Shared with the other markers and the administrator." at the left, primary "Save note" at the right.
8. H2 compact 20 "Handover and reassign".
9. Handover card, padding 22 24, gap 12: Body dense "Moving work to another marker keeps the scores you have saved, and records who moved it."
10. Field "Reassign S1042 to" (select of markers, label 13 px 600), field "Reason" (text input, required).
11. Row: tag "MK10 AD3" (boards only) and secondary button "Reassign".

**Tablet, 768 to 1023 px.**
1. Top bar 64 high, padding 0 24, page padding 24, gap 18.
2. Title row stays on one line.
3. Table card keeps four columns, "Group" narrows to 64, "Gap" to 56.
4. Banner and note card full width.
5. Handover card: the two fields sit side by side, 50 percent each with a 14 gap, button row below at the right.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Top bar 56, title "Calibration", initials right.
2. Content padding 20 16, gap 14. H1 phone 26. "Round 1 of 3" pill moves under the H1.
3. Intro Body dense 15.
4. Table becomes three cards (12 px gap): line one "Sample A" 16 px 600; line two "You 16, group 15.5, gap 0.5" Small; "Open" secondary button 48 high full width.
5. Warning banner full width inside the gutters.
6. Note card padding 16; "Save note" full width 48 high.
7. H2 compact, handover card padding 16, fields full width, "Reassign" secondary 48 high full width.
8. Bottom tabs "Queue" and "Calibration", 56 high.
9. At 320 nothing changes except the pill under the H1 wraps.

**States.**
* Default: as described.
* Loading: skeleton table card with three rows, skeleton note card.
* Not yet scored: "You" column shows "Not scored" and the gap shows "Not set". Banner hidden.
* Round complete: success pill "Round 1 complete" and the note card becomes read only.
* Working: "Save note" and "Reassign" show the spinner and "Working".
* Success: toast "Note saved." and "S1042 reassigned to Thandi Mokoena." with the reason kept in the audit log.
* Error: error banner "Not saved. We could not save your note. Reference a1b2c3d4."
* Disabled: "Reassign" is disabled until both fields are filled. For markers who are not administrators and have no claimed submissions the card says "You have nothing to hand over."
* Offline and rate limited: standard banner and countdown.

**Behaviour and copy.**
* Group averages show only after three markers have scored, to avoid anchoring. Until then the column says "Waiting for others".
* Gap of 2.0 or more flags the row and shows the banner. It is advice, not a failure.
* Reassigning needs a reason of at least 5 characters, confirmed in a dialog: "Reassign S1042 to Thandi Mokoena?" with "Cancel" and "Reassign". Saved scores travel with the submission. The change is written to the audit log with who, when and why (AD3).
* Tab order follows the page top to bottom. Focus moves to the H1 on load.
* Banner is announced politely.

**Dark theme.** Gap warning colour #E3B35A. Primary "Save note" is brass #C8A56A with #0B1017 label. Score squares in the sample view are 40 by 40, radius 10, selected fill brass.

**Board notes.** Matches the Calibration board (shown once with the handover block). The board shows "Reassign" as a secondary button and the spec keeps that. Added: the "Open" button per sample, the "Waiting for others" state and the reassign confirm dialog (derived).

### K04 Mobile review
* Route /marker/review/:id on phones (this is the phone layout of K02). Visible to markers. Source: Board (MobileMore, left phone). Tags: MK4, MK5, MK6, MK7, MK8, MK9.

**Intention.** A marker with a phone can finish a review on a train. The total and the publish button stay in reach at all times, the memo opens in full on tap, and a thumb can hit every score. Success is a mark published from a phone with no mis taps.

**Desktop, 1024 px and wider.**
1. The page uses the K02 two panel layout: work column left, 360 wide score column right, 24 px gap, padding 32.
2. A phone is not expected here; there is no separate desktop screen for K04.
3. Score squares are 44 by 44 radius 12, as in K02.
4. Total in Score inline 28 brass, buttons "Save draft" and "Publish mark".
5. See K02 for the full list.

**Tablet, 768 to 1023 px.**
1. The page uses the K02 tablet layout: work column full width with padding 24, score drawer 360 high at the bottom that expands to full height.
2. Drawer handle row 56 high shows "15 / 20" and "Publish mark".
3. Memo card opens in full without a dialog.
4. See K02 for the full list.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Top bar 56 high, padding 0 16, hairline below. Left: back icon button 44 by 44 then "Review S1039" 17 px 700. Right: autosave text Small 14 "Saved".
2. Content area scrolls, padding 18 16, gap 12, stacked cards, no side panels.
3. Pill "Late" (warning) or "On time" (brass) aligned to the start.
4. Card "Memo, 412 words": padding 14, radius 16, gap 8, H3 16 / 1.3 600, three lines of the memo shown, then Small "Tap to read in full". Tapping opens a full screen reader sheet with a 56 high header, the memo in Body dense 15 / 1.5 and a "Close" button 48 high. The marker's scores stay saved.
5. Card "Student answers": collapsed one line per answer.
6. Card "Model answer" (marker only): collapsed, H3 16 and "Marker only" pill, "Tap to open".
7. Five criteria cards in order, each padding 14, gap 8: H3 16 600 title, a row of five score squares 44 by 44 (board shows radius 10; the spec uses 12) with 8 px gaps, giving 252 px of width inside 330. Under them a link "Add a comment" that expands a text area minimum height 80.
8. Card "Overall comment", text area minimum height 120.
9. Sticky action bar: 72 high, padding 12 16, hairline top border, canvas, bottom safe area added. Left: running total 30 / 1 brass "15", then "of 20" Small 14 filling the middle, then primary "Publish" 160 wide and 48 high. "Save draft" lives in the top bar overflow (44 by 44 icon button) so the bar holds only the primary.
10. "Publish" opens the O01 dialog as a bottom sheet: radius 20 top corners, padding 24 plus safe area, title "Publish this mark?", buttons stacked full width, 48 high, primary "Publish mark" first, then "Keep editing".
11. No bottom tab bar on this screen, the sticky bar takes its place. In landscape (under 500 high) the sticky bar is 56 high and the top bar is the only chrome.
12. At 320, score squares stay 44 wide with 6 px gaps (256 wide inside 288), "Publish" shrinks to 136 wide.

**States.**
* Default: no scores, total "0", "Publish" disabled.
* Loading: skeleton cards, bar disabled.
* Partly scored: bar shows "3 of 5" under the total and "Publish" disabled.
* Saving, saved, not saved: the top bar text changes; "Not saved" shows a Retry link.
* Working: "Publish" shows spinner and "Working", same width.
* Success: sheet closes, toast above the sticky bar "Mark published. S1039 is now with the student.", screen becomes read only with a success pill "Published" and the bar becomes a single secondary "Back to queue".
* Offline: full width warning banner under the top bar, scores kept on device.
* Error and conflict: as K02.

**Behaviour and copy.**
* Score squares are 44 by 44 minimum, with a 4 px gap safety against mis taps on 320 wide screens through 6 px gaps.
* Selected state is shown by fill and a tick mark so colour is not the only cue.
* Tab and swipe order: back, save draft, memo, criteria, overall comment, publish.
* The total is announced politely after each score.
* Keyboard (external): arrow keys change scores, Enter on "Publish" opens the sheet.
* The page keeps its scroll position when the memo sheet closes.

**Dark theme.** Sticky bar canvas #0B1017 with hairline. "Publish" is brass #C8A56A with #0B1017 label. Selected score squares are brass with dark label and a dark tick. Sheet surface raised #111823, shadow upward.

**Board notes.** Matches MobileMore, left phone. The board draws only two criteria; the spec lists all five. The board's score squares are radius 10; the spec uses 12 to match 8.2. The board has no tab bar here, which the spec keeps. "Save draft" moved to the top bar overflow because the board bar holds only the total and Publish.

## 15. Administrator screens

### A01 Overview
* Route /admin. Visible to administrators and the owner. Source: Board (AdminOverview), adapted with the Payments link (R4). Tags: AD1, AD2, AD3, TK8, TK9, PY.

**Intention.** The administrator sees in one glance whether the week is healthy: how many members are active, how many submitted, how many are waiting for marks and what needs attention. It should reduce worry, not add it. Success is the administrator knowing what to do next within ten seconds.

**Desktop, 1024 px and wider.**
1. Shell R4 administrator top bar, 64 high, links "Overview" (active), "Tasks", "Payments", "Users", "Audit", avatar "AD". The Payments link carries a count badge when proofs are waiting: 20 px circle, 1 px warning border, 12 px Geist Mono, 4 px left of the label.
2. Page padding 40 32, gap 22.
3. Title row, space between: H1 "Overview" 34 / 1.1 and primary button "New task" (44 high, padding 0 20).
4. Four stat cards in one row, equal flex, 20 px gaps. Each card: raised, hairline, radius 16, padding 24, gap 8. Label Small 14 textMuted, number Stat 40 / 1 700 text. "Active students" 94, "Submitted this week" 61, "Waiting for marks" 23, "Late rate" 8%.
5. Card "Needs attention": padding 24, H2 22 / 1.2 600. Rows 52 minimum, hairline top rules, 15 px textSecondary, pill at the right. "3 submissions older than 4 working days" with "Overdue soon" (error), "Week 7 task is still a draft" with "Release Monday" (warning), "2 invites not yet accepted" with "Resend" (brass), and added "4 payment proofs waiting" with "Check" (warning) linking to Payments. Each row is a link whose whole row is 52 high.
6. Card "Release schedule": H2 22. Rows: "Week 6 Referral to the CCMA", "Open until Fri 17:00", pill "Live" (success). "Week 7 Restraint of trade", "Mon 08:00", pill "Scheduled" (brass).
7. Tag line, boards only.

**Tablet, 768 to 1023 px.**
1. Top bar 64 high with all five links and the avatar, padding 0 24; link gap 14.
2. Page padding 32 24, gap 20. Title row same.
3. Stat cards become a two by two grid, 20 px gaps, each card padding 20.
4. "Needs attention" and "Release schedule" full width, stacked.
5. Rows keep pills at the right; long text wraps to two lines.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Top bar 56 high, title "Admin" 17 px 700, initials "AD" 14 px textMuted.
2. Content padding 18 16, gap 12. H1 phone 26 "Overview".
3. Stats in a two column grid, 10 px gap, each card padding 14, Small label, Stat 30 / 1 number. The four cards form two rows.
4. Card "Needs attention", padding 14: rows 44 minimum with the text at the left and a short pill at the right ("Act" error, "Soon" warning, "Resend" brass, "Check" warning).
5. Card "Release schedule" with two rows.
6. Primary "New task" full width, 48 high. Secondary "Invite people" full width, 48 high.
7. Bottom tab bar, five equal tabs of 78 px at 390 width: Overview, Tasks, Payments, Users, Audit, each 56 high, 13 px labels. The Payments badge sits at the top right of its tab.
8. At 320 the tabs are 64 wide with labels at 12 px.

**States.**
* Default: as above.
* Loading: four skeleton stat cards and two skeleton list cards.
* Empty (new site): stat numbers show 0, "Needs attention" says "All clear. Nothing needs you right now."
* Error: card level error "We could not load these figures. Reference a1b2c3d4." with "Try again". Other cards still load.
* Offline: full width warning banner.
* Rate limited: calm countdown.
* Attention rows resolved: they disappear with a polite announcement.

**Behaviour and copy.**
* Figures refresh on load and every 60 seconds. A "Updated 14:02" Small line sits at the bottom of the stat row.
* "New task" opens the task builder (A03) with an empty draft. "Invite people" goes to Users.
* Late rate is late submissions over submissions this week.
* Focus moves to the H1 on load. Tab order: nav, New task, stat cards (not interactive), attention rows, schedule rows.
* Payment amounts are never shown here. Money, where it appears elsewhere, reads "R699.00".

**Dark theme.** Stat numbers #ECE7DB on raised #111823, "New task" is brass #C8A56A with dark label, pills use dark status colours (error #F08A8A, warning #E3B35A, success #6CCBA0).

**Board notes.** Matches AdminOverview (desktop) and the right phone of MobileMore. The boards show four nav links and four tabs; the spec adds Payments (R4) and a payment proofs attention row. The phone board drops the release schedule card and the spec keeps it below Needs attention.

### A02 Tasks list
* Route /admin/tasks. Visible to administrators and the owner. Source: Board (AdminTasks, top table). Tags: TK1, TK5, TK6, TK7, BL1.

**Intention.** The administrator sees every weekly task, which version it is on and whether it is a draft, live or archived, and opens one to edit. It is a plain list, not a dashboard. Success is opening the right task in one click.

**Desktop, 1024 px and wider.**
1. Shell R4, "Tasks" active.
2. Page padding 32, gap 18.
3. Title row, space between: H1 workspace "Tasks" 30 / 1.1 and primary "New task" (44 high).
4. Optional filter chips under the title (derived): "All 3", "Draft 1", "Open 1", "Archived 1", 44 high, 12 px gap.
5. Table card, padding 8 24. Header row 44, Caption: "Task" (fills), "Version" (90), "Release" (130), "Status" (100), action (90).
6. Rows, 56 minimum, 15 px. "Week 7 Restraint of trade" (text, 600), "v3 draft", "Mon 08:00", pill "Draft" (warning). "Week 6 Referral to the CCMA", "v4", "Live", "Open" (success). "Week 5 Unfair dismissal", "v2", "Closed", "Archived" (brass).
7. Action: small secondary "Open" (44 high, 90 wide) at the end of each row, label "Edit" for drafts. Added to the board for keyboard users, the whole title is also a link.
8. Under the table, Small 14 helper: "Published versions never change. Editing a live task starts a new draft version."
9. Tag line, boards only.

**Tablet, 768 to 1023 px.**
1. Padding 32 24, gap 18, H1 30.
2. Table keeps all columns; "Release" narrows to 104 and "Version" to 80.
3. Filter chips wrap if needed.
4. Action buttons stay 90 wide.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Top bar 56, title "Tasks", initials. Content padding 20 16, gap 14, H1 phone 26.
2. Primary "New task" full width, 48 high.
3. Filter chips in a horizontal strip, 44 high.
4. Each row is a card, padding 16, gap 10, 12 px between: title 16 px 600, line "v3 draft, release Mon 08:00" Small, status pill, "Open" secondary 48 high full width.
5. Helper text under the list.
6. Bottom tabs five items, "Tasks" active.
7. At 320 the card button remains full width.

**States.**
* Default: three rows as above.
* Loading: skeleton rows (3 of 56 px).
* Empty: centred card, icon holder, H2 card "No tasks yet", sentence "Create the first weekly task. You can save it as a draft and publish it later.", primary "New task".
* Error: "We could not load the tasks. Reference a1b2c3d4." and "Try again".
* Working: "New task" shows spinner while the draft is created.
* Offline and rate limited: standard.
* Success: after publish, toast "Week 7 scheduled for Mon 9 Nov, 08:00." and the row changes pill to "Live" or a brass "Scheduled".

**Behaviour and copy.**
* Sorting: newest week first. Tapping a column heading does nothing in the MVP.
* "Open" goes to A03. Archived tasks open read only with a "Start a new draft from this" button.
* Status words: Draft (warning), Scheduled (brass), Open (success), Archived (brass).
* Tab order: nav, New task, chips, rows (title link, Open button).
* Task titles follow "Week N Title" in sentence case.

**Dark theme.** Raised table card #111823, hairline rules, brass "New task" with dark label, pills in dark status colours.

**Board notes.** Matches the top table on the AdminTasks board. Added: the Open or Edit button, filter chips, empty state and helper line (derived). The same board also draws the rubric and model answer, which are A04 and A05.

### A03 Task builder, blocks
* Route /admin/tasks/:id. Visible to administrators and the owner. Source: Board (TaskBuilder). Tags: TK1 to TK6, BL1, BL2, BL3.

**Intention.** The administrator assembles a weekly matter from seven block types, in order, and sees at a glance what the student will see. It should feel like building with simple parts, with no code and nothing dangerous. Success is a complete task that can be previewed and scheduled.

**Desktop, 1024 px and wider.**
1. Shell R4, "Tasks" active.
2. R10 three panel: padding 32, palette 200 wide, canvas column filling the width, inspector 240 wide, gaps 24.
3. Palette (left): H3 15 / 1.3 600 "Blocks". Seven items, each 44 high, 1 px dashed controlBorder, radius 12, raised, padding 0 12, 15 px textSecondary, 8 px gaps: "Text", "Email", "Document", "Multiple choice", "Decision", "Memo", "Submit". Under them Small 14 "Drag, or press Enter to add." Dragging inserts at the drop line; Enter appends after the current block.
4. Canvas column, top: title row space between: H1 30 / 1.1 "Week 7 Restraint of trade" (editable on click, 44 high field) and pill "Draft v3" (warning).
5. Tab row (8.6): "Blocks" (selected, 2 px brass), "Rubric", "Model answer", "Schedule", "Preview", each 44 high, 14 px label, 6 px gaps. They go to A04, A05, A06 and A07.
6. Block cards, stacked with 14 px gaps. Each card: raised, hairline, radius 16, padding 16, gap 10. The current block has a 2 px brass border. Title H3 15 / 1.3, prefixed with its order number. A 44 by 44 drag handle and a 44 by 44 more menu (Move up, Move down, Duplicate, Delete) sit at the card's right.
 * "1 Email from the senior associate": two placeholder lines.
 * "2 Document: restraint clause": one line, a document name chip.
 * "3 Multiple choice: is the restraint valid?": option rows 44 high, solid 1 px controlBorder, "Option A", "Option B".
 * "4 Decision: enforce or advise settlement": line plus Small "Branches to a different follow up email."
 * "5 Memo, 300 to 500 words": title only, the word range is shown in the title.
 * "6 Submit": title and Small "Students confirm and send. Always last."
7. Action row at the bottom: "Save draft" (secondary), "Preview as student" (secondary), "Publish and schedule" (primary), 44 high, 10 px gaps.
8. Inspector (right): card "Block settings", padding 16, gap 10. Label 13 px 600, inputs 44 high, radius 12. Fields depend on the block:
 * Text: Title, Body (rich text).
 * Email: Title, From ("Senior associate"), Subject, Body, "Sent" time label.
 * Document: Title, Document name, Body or uploaded file, Tab label.
 * Multiple choice: Question, 2 to 6 options, Correct option (radio), Explanation, Shuffle toggle.
 * Decision: Prompt, 2 to 4 choices, per choice "Goes to" (a follow up block).
 * Memo: Prompt, Minimum words 300, Maximum words 500.
 * Submit: Confirmation text, Declaration checkbox label.
 Under the fields Small 14 "Rich text is sanitised on save."
9. Card "Versions": padding 16, Small lines "v3 draft, today", "v2 published, week 7", "Published versions never change." with "Compare" link.

**Tablet, 768 to 1023 px.**
1. Padding 24, gap 16.
2. Palette collapses into a secondary button "Add block" (44 high) at the top of the canvas that opens a menu of the seven blocks (raised, radius 12, rows 44).
3. Canvas fills the width. Tabs wrap to a second line if narrow.
4. Inspector opens as a right drawer 320 wide, raised, hairline left border, scrim over the canvas, when a block is tapped. "Done" button 44 high at the bottom.
5. Action row wraps; "Publish and schedule" stays last.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Top bar 56, back icon button, title "Week 7" 17 px 700, autosave text "Saved".
2. Content padding 18 16, gap 12; canvas is one column. H1 phone 26 and "Draft v3" pill under it.
3. Tabs in a horizontal strip, 44 high.
4. Block cards stack, padding 14, with drag handle replaced by Move up and Move down in the more menu.
5. "Add block" floating button above the action bar: secondary, 48 high, full width, opens a bottom sheet with the seven blocks as 56 high rows.
6. Tapping a card opens the inspector as a bottom sheet (radius 20 top, padding 24 plus safe area, up to 80 percent of the height) with a "Done" primary button 48 high.
7. Sticky action bar 72 high: "Save draft" secondary and "Publish" primary side by side; "Preview as student" is in the top bar menu.
8. Bottom tabs five items, "Tasks" active; the sticky bar sits above them.
9. At 320 the two bar buttons stack in height to 2 by 48 with 8 px gap.

**States.**
* Default: as described.
* Loading: skeleton palette and three skeleton cards.
* Empty task: canvas card dashed, "Start with an email or a text block." and the "Add block" button.
* Validation: the task cannot be published unless it has exactly one Submit block at the end, a Memo block, a complete rubric and a model answer; missing items list in an error banner with links.
* Saving, saved, not saved: autosave pill at the top right of the canvas.
* Published version: read only, banner Heads up (info) "Heads up. This version is published and cannot change. Start a new draft to edit." with "Start new draft".
* Working: Publish shows spinner.
* Offline and rate limited: standard.

**Behaviour and copy.**
* Drag has a keyboard route: focus a card, Space to pick up, arrow keys to move, Space to drop, Escape to cancel. Moves are announced "Block 3 moved to position 2".
* Rich text is sanitised on save. Documents and emails support headings, lists, bold, links to the platform only.
* Deleting a block asks "Delete this block?" with "Keep it" and "Delete block".
* Tab order: nav, palette, title, tabs, cards, action row, inspector.
* Dates in schedule use South African time.

**Dark theme.** Current block border brass #C8A56A. Dashed palette items use controlBorder #6F7886. Primary "Publish and schedule" is brass with dark label.

**Board notes.** Matches TaskBuilder. The board draws the H1 at 28; the spec uses 30 for builders (section 4). The board has no Submit card, the palette lists it, so the spec adds it to the canvas. The per block inspector fields are derived.

### A04 Rubric editor
* Route /admin/tasks/:id/rubric. Visible to administrators and the owner. Source: Board (AdminTasks, rubric). Tags: TK5, TK6, TK7, MK4.

**Intention.** The administrator sets what each score from 0 to 4 means for each of the five criteria, so markers judge consistently. The page should make the rule plain: five criteria, 20 marks, written descriptors. Success is a rubric every marker can use without asking.

**Desktop, 1024 px and wider.**
1. Shell R4, "Tasks" active.
2. Page padding 32, gap 18.
3. Title row: H1 workspace "Rubric for Week 7" 30 / 1.1 at the left, pill "Draft v3" (warning) at the right.
4. Tab row (8.6): "Blocks", "Rubric" (selected), "Model answer", "Schedule", "Preview".
5. Rubric card: raised, radius 16, padding 22 24, gap 12.
6. Five criterion rows, each radius 12, 1 px hairline, canvas fill, padding 12 14, gap 12: name 15 px 600 text ("Issue identification", "Application of law", "Procedure and forum", "Advice and prospects", "Clarity and structure"), Small "Weight", and a weight box 56 wide, 44 high, radius 10, 1 px controlBorder, number 15, showing "4". Weights are fixed at 4 for the MVP, so the boxes are read only. At the right of each row an icon button 44 by 44 "Edit descriptors".
7. Footer row space between: Small "Total 20. Each criterion has a descriptor for 0 to 4." and secondary "Edit descriptors".
8. Descriptor editor (opens in place when a row or the button is used): a card under the rubric, padding 22 24, H2 compact 20 "Issue identification", five rows 0 to 4, each with a 44 by 44 level badge and a text area minimum height 80, label "What a 3 looks like". Buttons "Cancel" and "Save descriptors".
9. Tag line, boards only.

**Tablet, 768 to 1023 px.**
1. Padding 32 24. Tabs wrap if needed.
2. Rubric rows keep one line with the name wrapping.
3. Descriptor editor opens as a right drawer 420 wide with a scrim; rows stack.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Top bar 56, back button, "Rubric" 17 px 700. Padding 20 16, gap 14.
2. H1 phone 26 "Rubric for Week 7", pill below.
3. Tabs in a scrolling strip.
4. Each criterion is a card: name 16 px 600, "Weight 4" Small, "Edit descriptors" secondary 48 high full width.
5. Total line Small.
6. The descriptor editor becomes a full screen sheet, header 56 with "Close", five level fields stacked, sticky bar 72 high with "Save descriptors" primary.
7. Bottom tabs five items. At 320 the sheet header title shortens to the criterion name.

**States.**
* Default: descriptors complete, success line "All 25 descriptors are written."
* Loading: skeleton rows.
* Incomplete: warning banner "Due soon." style does not apply. Copy: "Heads up. 3 descriptors are empty. Markers will see only the numbers."
* Locked: published versions show a banner "This rubric is part of a published version and cannot change." and fields are read only.
* Saving, saved, not saved: autosave pill.
* Working: "Save descriptors" shows spinner.
* Error: "Not saved. We could not save the descriptors. Your text is kept on this device."
* Offline, rate limited: standard.

**Behaviour and copy.**
* Descriptors are plain text up to 400 characters per level.
* Changes apply only to the draft version; markers see the rubric of the version the student answered.
* Tab order: tabs, criterion rows, Edit descriptors, editor fields.
* Focus moves to the editor heading when it opens and back to the trigger on close.
* Escape closes the drawer; unsaved changes prompt "Discard changes?" with "Keep editing" and "Discard".

**Dark theme.** Criterion rows use canvas #0B1017 inside raised #111823. Weight boxes use controlBorder #6F7886. "Save descriptors" is brass with dark label.

**Board notes.** Matches the rubric block on the AdminTasks board. The board shows only the summary and the "Edit descriptors" button; the descriptor editor, empty descriptor state and phone sheet are derived.

### A05 Model answer editor
* Route /admin/tasks/:id/model. Visible to administrators and the owner. Source: Board (AdminTasks, model answer). Tags: TK5, TK6, TK7, MA1, MA2, MA3.

**Intention.** The administrator writes the model answer markers use and students later read. It must be clear who can see it and when. Success is a saved answer with a release rule the administrator has actively chosen.

**Desktop, 1024 px and wider.**
1. Shell R4, "Tasks" active. Padding 32, gap 18.
2. Title row: H1 workspace "Model answer for Week 7", pill "Draft v3" (warning).
3. Tab row with "Model answer" selected.
4. Editor card: raised, radius 16, padding 22 24, gap 12.
5. Rich text editor: minimum height 240, radius 12, 1 px controlBorder, raised, padding 14, with a toolbar row 44 high (Bold, Italic, Heading, Bulleted list, Numbered list, Link), each tool 44 by 44. Text 16 / 1.5.
6. Field "When students can read it", select with two options: "After the mark is published" (default) and "After the student submits". Helper Small 14: "Markers can always read it. Students see it when this rule is met."
7. Success banner (8.9) at 14 px: "Locked from students until its release rule is met." with "Locked from students" in bold success.
8. Row: secondary "Preview as marker" and primary "Save model answer".
9. Tag line, boards only.

**Tablet, 768 to 1023 px.**
1. Padding 32 24; same stack.
2. Editor minimum height 280. Toolbar wraps to two rows at 44 each.
3. Select and banner full width; buttons right aligned.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Top bar 56 with back and "Model answer". Padding 20 16, gap 14. H1 phone 26.
2. Tabs in a scrolling strip.
3. Editor minimum height 250, toolbar scrolls sideways inside its own strip of 44 high tools.
4. Select full width, 48 high.
5. Banner full width.
6. Sticky bar 72 high: "Save" primary with "Preview" secondary beside it.
7. Bottom tabs five items. At 320 the toolbar still scrolls.

**States.**
* Default: text present, banner showing.
* Empty: editor shows placeholder "Write the model answer here." and the banner reads "Heads up. No model answer yet. Markers will see nothing."
* Loading: skeleton lines.
* Saving, saved, not saved: autosave pill.
* Locked: published versions read only.
* Working, error, offline, rate limited: standard.
* Success: toast "Model answer saved."

**Behaviour and copy.**
* Rich text is sanitised on save.
* The release rule is stored per task version and shown on the marker review (K02) as "Released to the student when its release rule is met."
* Changing the rule on a published version is blocked.
* Tab order follows the page; Ctrl or Cmd plus S saves.
* Autosave every 1.5 seconds after typing.
* "Preview as marker" opens the K02 model answer panel in a dialog.

**Dark theme.** Editor on raised #111823, text #ECE7DB. Success banner border #6CCBA0. Brass primary with dark label.

**Board notes.** Matches the model answer card on AdminTasks. Conflict: the board banner says "Locked from students until their mark is published" while the business plan says after submit. The spec uses a release rule select, board wording as the default.

### A06 Release schedule
* Route /admin/tasks/:id/schedule. Visible to administrators and the owner. Source: Board (Schedule, top card). Tags: TK8, TK9, TK10, AD4.

**Intention.** The administrator picks when a week opens, when it is due and which cohort gets it, then publishes. It should be hard to publish by accident and clear that publishing locks the version. Success is a scheduled task with every date in South African time.

**Desktop, 1024 px and wider.**
1. Shell R4, "Tasks" active. Padding 32, gap 18.
2. Title row, space between: H1 workspace "Schedule Week 7" and pill "Draft v3" (warning).
3. Tab row with "Schedule" selected.
4. Card "Release": raised, radius 16, padding 22 24, gap 12. H2 compact 20 "Release".
5. Field grid, two columns, 14 px gaps: "Opens" ("Mon 9 Nov, 08:00"), "Due" ("Fri 13 Nov, 17:00"), "Grace period" ("0 minutes"), "Cohort" ("Pilot cohort 1"). Labels 13 px 600, inputs 44 high, radius 12, 1 px controlBorder. Date fields use a date and time picker.
6. Warning banner, 14 px: "Times are South African time. Late work is accepted and marked late. Publishing locks this version." The words "Times are South African time." in bold warning.
7. Summary line, Small: "Opens in 3 days. 94 students in Pilot cohort 1."
8. Row: secondary "Preview as student" and primary "Publish and schedule", 44 high.
9. Tag line, boards only.

**Tablet, 768 to 1023 px.**
1. Padding 32 24. Fields stay two columns with a 14 px gap.
2. Banner full width. Row right aligned.
3. Date picker opens as a popover 320 wide.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Top bar 56 with back and "Schedule". Padding 20 16, gap 14. H1 phone 26, pill below.
2. Fields in one column, 14 gap, inputs 48 high; date fields open a bottom sheet picker.
3. Banner full width.
4. Sticky bar 72 high: primary "Publish and schedule" full width; "Preview as student" is a secondary above the banner.
5. Bottom tabs five items.
6. At 320 the sticky label shortens to "Publish".

**States.**
* Default: draft with dates set.
* Loading: skeleton fields.
* Empty: dates blank, "Publish and schedule" disabled, helper "Set when it opens and when it is due."
* Validation: error under a field with icon, "Due must be after Opens", "Opens must be in the future", and an error summary banner linking to fields.
* Overlap: info banner "Heads up. Week 6 is still open until Fri 17:00. Two weeks will overlap."
* Scheduled: success pill "Scheduled" and a banner "Scheduled. Opens Mon 9 Nov, 08:00." The fields become read only, with "Unschedule" secondary available until it opens.
* Working: spinner.
* Error, offline, rate limited: standard.

**Behaviour and copy.**
* Publish opens a dialog (480 wide): title "Publish and schedule Week 7?", body "This locks version 3. Students in Pilot cohort 1 get it on Mon 9 Nov, 08:00. You can still unschedule before then." Buttons "Keep editing" and "Publish and schedule".
* Validation runs on blur and on submit; the focus goes to the first error.
* All times are Africa/Johannesburg and the label says so.
* Tab order follows the grid left to right, top to bottom.
* Announce "Scheduled" politely.

**Dark theme.** Warning banner border #E3B35A. Inputs raised #111823. Brass primary with dark label.

**Board notes.** Matches the Release card at the top of the Schedule board. The preview bar and cohorts card on the same board are A07 and A08. Added: validation, overlap and unschedule states.

### A07 Student preview mode
* Route /admin/tasks/:id/preview. Visible to administrators and the owner. Source: Board (Schedule, preview banner). Tags: TK8, TK9, TK10.

**Intention.** The administrator sees the task exactly as a student will, without touching real data. The banner must be impossible to miss, so nobody thinks they are submitting real work. Success is the administrator trusting what students will see.

**Desktop, 1024 px and wider.**
1. Shell R4 top bar stays, "Tasks" active.
2. Preview banner directly under it, full width inside the content width: fill primary, text onPrimary 14 px 600, padding 12 16, radius 12, gap 12, space between. Text: "Preview mode. You are seeing this as a student. Nothing you do is saved." Button "Exit preview" at the right: 44 high, padding 0 16, radius 10, transparent, 1 px onPrimary border, 14 px 600. The banner is sticky 8 px below the top bar.
3. Content below the banner (padding 24 32) is the student matter page in R8: stage list 230 wide at the left, main column at the right, 24 px gap. Stage rows 44 high.
4. Main column card: raised, radius 16, padding 20, gap 10. H3 16 "Week 7 Restraint of trade", Small "Stage 1 of 6, Brief", text lines. It uses the same components as S03 to S08.
5. A small tab strip "Student view" and "Marker view" lets the administrator switch to what the marker sees (derived).
6. Submit is switched off: the stage 6 button reads "Submit is off in preview" and is disabled.

**Tablet, 768 to 1023 px.**
1. Banner full width, padding 12 24.
2. Stage list becomes a horizontal strip (R8) above the card, each stage chip 44 high.
3. Card full width, padding 20.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Top bar 56, "Preview" and initials.
2. Banner stacked: text first (15 px wrapping to 3 lines), then "Exit preview" full width, 44 high, padding 12 16, radius 12, sticky under the top bar at 0.
3. Stage header bar "Stage 1 of 6" and the card, padding 14.
4. Sticky action bar 72 high shows "Next" and a disabled "Submit".
5. Bottom tab bar is the student tab bar (Home, Matters, Progress, Alerts) so the administrator sees real chrome; the banner remains.
6. At 320 the banner text wraps to 4 lines.

**States.**
* Default: stage 1.
* Loading: skeleton card.
* Empty: if the draft has no blocks, centred card "Nothing to preview yet" with "Back to builder".
* Incomplete task: info banner "Heads up. This draft has no Submit block."
* Working: not applicable.
* Error: standard card with Reference.
* Offline: warning banner.
* Exit: focus returns to the Preview tab of A03.

**Behaviour and copy.**
* Nothing is saved to student tables; answers live in memory and are cleared on exit.
* "Exit preview" returns to the page the administrator came from.
* The banner is announced as a status on load.
* Tab order: skip link, nav, banner button, stage list, content.
* Escape does not exit.

**Dark theme.** The banner fill is brass #C8A56A with #0B1017 text and border so it stays loud. Student view follows the dark tokens.

**Board notes.** Matches the preview bar on the Schedule board (fill primary, onPrimary text). The board draws a one card stand in; the spec describes the full student view, which is derived from S03 to S08.

### A08 Cohorts
* Route /admin/cohorts. Visible to administrators and the owner. Source: Board (Schedule, cohorts card), adapted. Tags: AD4, AD5, TK9.

**Intention.** The administrator sees each cohort, how many students and markers it has, and manages them. It is small on purpose. Success is knowing who gets which task.

**Desktop, 1024 px and wider.**
1. Shell R4, "Users" active (cohorts sit under Users).
2. Page padding 32, gap 18.
3. Title row: H1 workspace "Cohorts" and primary "New cohort" (44 high).
4. Table card, padding 8 24. Rows 56 minimum, first row no rule: name 15 px 600 text ("Pilot cohort 1"), "94 students" (120), "4 markers" (120), small secondary "Manage" (90 wide, 44 high). Second row "Pilot cohort 2", "0 students", "0 markers". An added header row 44 high: "Cohort", "Students", "Markers".
5. Small line under: "A student belongs to one cohort. Tasks are released to a cohort."
6. Manage panel: a right side panel 420 wide opens on "Manage", raised, radius 16, padding 24, gap 14, with H2 compact "Pilot cohort 1", a name field, "Markers" list with remove buttons and "Add marker" select, and student count with "View students" link. Buttons "Cancel" and "Save".

**Tablet, 768 to 1023 px.**
1. Padding 32 24. Table keeps columns (120 narrowed to 100).
2. The manage panel is a right drawer 360 wide over a scrim.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Top bar 56 with "Cohorts". Padding 20 16, gap 14, H1 phone 26.
2. "New cohort" primary full width, 48 high.
3. Each cohort is a card, padding 16, gap 10: name 16 px 600, Small "94 students, 4 markers", "Manage" secondary 48 high full width.
4. Manage opens a full height sheet with the same fields; sticky bar 72 high with "Save".
5. Bottom tabs five items, "Users" active.
6. At 320 nothing changes except the padding.

**States.**
* Default: two cohorts.
* Loading: two skeleton rows.
* Empty: centred card "No cohorts yet", "Create a cohort so you can release a task.", primary "New cohort".
* Cannot delete: a cohort with students shows no Delete; its panel says "Move the students first."
* Working, success: toast "Pilot cohort 2 created."
* Error: "Not saved. Reference a1b2c3d4."
* Offline and rate limited: standard.

**Behaviour and copy.**
* Adding a marker asks nothing more; removing one with claimed submissions warns "S1042 will need a new marker" and links to K03.
* Name is required, 2 to 60 characters.
* Tab order: nav, New cohort, rows, panel.
* Focus moves into the panel on open and back to "Manage" on close.
* Counts are live.

**Dark theme.** Standard tokens, brass "New cohort" with dark label, panel on raised #111823 with the dialog shadow.

**Board notes.** Matches the Cohorts card on the Schedule board. The board shows no title, header row or New cohort button; the spec adds them. The Manage panel is derived and still needs a board. Users nav is active because there is no Cohorts link in R4.

### A09 Members and invites
* Route /admin/users. Visible to administrators and the owner. Owner only: changing an administrator's role. Source: Board (UsersAudit, top table), adapted. Tags: AD4, AD5, AC11, AC12, PY6, PY7.

**Intention.** The administrator finds any person fast, sees whether their access is live, and invites the small team of markers and administrators. Members join themselves through public registration, so this page is not where students are invited. It should feel like a tidy address book with one serious power, the manual entitlement override, which always asks for a reason. Success is the right person found in under ten seconds and any access change explained in the record.

**Desktop, 1024 px and wider.**
1. Shell R4 administrator top bar, 64 high, "Users" active (2 px brass inset underline), avatar "AD".
2. Page padding 40 32, gap 22, content capped at 1120 inner width above 1280.
3. Title row, space between: H1 "Members and invites" (34 / 1.1, text) at the left, primary button "Invite staff" (44 high, padding 0 20) at the right. A secondary "Cohorts" link button (44 high, padding 0 16) sits 12 px left of it, because cohorts live under Users.
4. Search and filters row, gap 12: search field 320 wide, 44 high, radius 12, 1 px controlBorder, placeholder "Search name or email". Then filter chips (8.5), 44 high, 12 gap: "All 118", "Active 94", "Provisional 6", "Suspended 2", "Inactive 14", "Invited 2". Single choice. The counts are live.
5. Table card (8.3 table card), raised, hairline, radius 16, padding 8 24. Header row 44, Caption: "Name" (fills, minimum 180), "Role" (96), "Platform access" (120), "Practical tasks" (120), "Ends" (110), action (90). Column gap 16.
6. Rows, minimum height 64, hairline top rule, 15 px textSecondary. Name in text weight 600 with the email under it in Small 14 textMuted (for example "Musa Ntuli" over "musa@example.co.za"). Role reads "Student", "Marker", "Administrator" or "Owner". The two entitlement columns carry one pill each: "Active" (success), "Provisional" (warning), "Suspended" (error), "Inactive" (error). Staff rows show "Not applicable" in Small textMuted in both columns. "Ends" reads "Fri 6 Nov 2027" or "Not set". Invited people show the pill "Invited" (warning) in the Role cell's place, spanning both entitlement columns, with the action "Resend". Everyone else has a small secondary "Manage" (90 wide, 44 high).
7. Pagination under the card: "Showing 1 to 25 of 118", secondary "Previous" and "Next" (44 high, padding 0 16). Page size 25.
8. Footnote Small 14 textMuted: "Students join from the public page and pay by EFT. Invites are for markers and administrators only."
9. Invite staff dialog (480 wide, raised, radius 20, padding 28, gap 14): title H3 "Invite staff", fields "Email address", "Role" (select, options "Marker" and "Administrator"), "First name optional". Note Small: "They get a link that works for 7 days. Administrators must set up two factor on first sign in." Actions "Cancel" and primary "Send invite".
10. Manage panel: right side panel 440 wide on a scrim, raised, radius 16 on its left corners, padding 24, gap 14. H2 compact 20 with the name, Small email and role. Section "Access" shows two rows (Platform access, Practical tasks), each with its pill, start and end dates and a secondary "Change access" button. Section "Orders" lists the latest two with a link to A12. Section "Account" holds destructive "Disable account" (1 px error border). Close icon button 44 by 44.
11. Change access dialog (the override, 480 wide): fields "Entitlement" (Platform access or Practical tasks), "New status" (select: Active, Suspended, Inactive), "Ends on" (date picker, required for Active), "Reason" (text area, minimum height 96, required, 10 to 300 characters, Label "Reason, recorded in the audit log"). A plain effect line in Body dense 15: "Practical tasks will be active until Sat 27 Nov 2027. The member is told by email." Actions "Cancel" and primary "Save change". Provisional is not selectable here, only the payment flow sets it.
12. Tag line, boards only.

**Tablet, 768 to 1023 px.**
1. Top bar 64, padding 0 24, five links, link gap 14. Page padding 32 24, gap 20, H1 30.
2. Title row keeps "Invite staff" at the right. "Cohorts" moves into the page footnote as a link.
3. Search field fills the row, chips wrap to a second row with 8 px row gap.
4. Table keeps the columns but "Ends" and "Role" merge: the Role cell shows the role with the end date under it in Small. Columns become Name (fills), Role and ends (130), Platform access (110), Practical tasks (110), action (90).
5. Manage panel is a right drawer 400 wide. The dialogs stay 480 wide.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Top bar 56, title "Users" 17 px 700, initials "AD" 14 px textMuted. Padding 18 16, gap 12, H1 phone 26 "Members and invites".
2. Primary "Invite staff" full width, 48 high. Search field full width, 48 high.
3. Chips in one horizontal strip, 44 high, 8 px gap, 16 px left inset. This is the only sideways scroll.
4. Each person is a card (raised, hairline, radius 16, padding 16, gap 10, 12 px apart): name 16 px 600, email Small, role line Small, then two pills side by side labelled "Access Active" and "Tasks Provisional" (pill text includes the label so it reads alone), then "Manage" secondary 48 high full width. An invite card shows the "Invited" pill and "Resend" instead.
5. Manage opens a full height sheet: header 56 with "Close", same sections, sticky bar 72 high. "Change access" opens a bottom sheet with stacked 48 high controls and the primary "Save change" first.
6. Bottom tab bar, five tabs of 78 px, "Users" active. At 320 tabs are 64 wide with 12 px labels and pills wrap under each other.

**States.**
* Default: list as above.
* Loading: skeleton chips and five skeleton rows of 64 px.
* Empty search: card with Small "No one matches that search." and a link "Clear search".
* Error: banner "We could not load the people list. Reference a1b2c3d4." with "Try again".
* Working: "Send invite" and "Save change" keep their width and show the spinner and "Working".
* Success: toasts "Invite sent to name@example.co.za." and "Practical tasks set to Active until Sat 27 Nov 2027."
* Invite problems: "That person is already on the platform." under the email field, "That email address does not look right."
* Disabled: administrators cannot change an owner or another administrator's role, the buttons are disabled with the Small line "Only the owner can change this."
* Stale two factor: the override and disable actions ask for the 6 digit code first when the last check is older than 15 minutes.
* Offline and rate limited: standard banner and countdown.

**Behaviour and copy.**
* Entitlement words: Active, Provisional, Suspended, Inactive. Inactive covers expired and revoked, and the helper line in the panel says which, for example "Inactive. Ended Fri 21 Nov 2026."
* Every override and every invite writes an audit entry with who, when and the reason (AD5).
* Reason must be at least 10 characters. The Save button stays disabled until it is.
* Invite resend allowed once every 10 minutes. Invites expire after 7 days and show "Expired" with "Resend".
* Disabling an account asks "Disable this account?" with "Keep it" and "Disable account".
* Focus moves to the H1 on load, into the panel or dialog on open, and back to the trigger on close. Escape closes.
* Tab order: nav, Invite staff, search, chips, rows (Manage), pagination, footnote.
* Live regions announce counts ("Showing 6 provisional people") and results of saves.

**Dark theme.** Raised #111823 table card with hairline rgba(236,231,219,0.10). "Invite staff" and "Save change" are brass #C8A56A with #0B1017 labels. Pills use dark status colours (success #6CCBA0, warning #E3B35A, error #F08A8A). Panel and dialogs use raised with the dialog shadow.

**Board notes.** Matches the top table of UsersAudit. Overruled by the business plan: the board's "Invite people" button and its student invite row. Students register publicly, so the spec invites markers and administrators only, and shows entitlement status columns. Added (derived): search, filters, pagination, the manage panel and the entitlement override dialog. Needs a board.

### A10 Audit log
* Route /admin/audit. Visible to administrators and the owner (read only for all). Export is owner only. Source: Board (UsersAudit, lower table), adapted with filters. Tags: AD6, AD7, AD8, AC11, CP5.

**Intention.** Anyone can trace a sensitive action to a person, a time and a reason, and trust that nothing was changed afterwards. The page should feel like a ledger: quiet, exact and complete. Success is finding one event in under a minute and knowing the log is intact.

**Desktop, 1024 px and wider.**
1. Shell R4, "Audit" active.
2. Page padding 40 32, gap 22, content capped at 1120.
3. Title row, space between: H1 "Audit log" (34 / 1.1) at the left, and at the right an integrity chip: 1 px success border, 99 radius, padding 6 12, 13 px 600 success, check icon 16, "Chain verified today 03:00". If a check failed it reads "Chain check failed 03:00" in error with a link "What to do".
4. Subtitle Body 17, textSecondary, 60 to 75 characters: "Append only. Checked daily for tampering. Nobody can edit or delete an entry."
5. Filter row, gap 12, wrapping: search field 280 wide ("Search a reference, for example S1039"), selects "Actor" (170), "Action" (200), "Outcome" (140, options All, Done, Refused, Failed), date range "From" and "To" fields (150 each). All 44 high, radius 12. A text link "Clear filters". Secondary "Export" (44 high), shown to the owner only, with the note that exports are themselves logged.
6. Table card, padding 8 24. Header row 44, Caption: "When" (150), "Actor" (150), "Action" (fills), "Reference" (110), "Outcome" (90), chevron (44). Column gap 16.
7. Rows, minimum height 56, hairline rules, 15 px. When and Reference in Mono body (Geist Mono 13), for example "27 Nov 14:10" and "S1039". Actor reads "Marker TM", "Admin AD", "Owner MN" or "System". Action in textSecondary: "Published mark", "Scheduled task release", "Verified payment", "Changed access". Outcome pill: "Done" (success), "Refused" (warning), "Failed" (error). Each row opens a detail drawer by Enter or click.
8. Detail drawer, right, 440 wide, raised, hairline left border, scrim over the page, padding 24, gap 14. H2 compact "Verified payment". Definition list in Small and Mono body: "When 27 Nov 2026, 14:10 SAST", "Actor Admin AD", "Role Administrator", "Reference LM4K 7F3A 91C2", "Outcome Done", "Reason" (full text when one was recorded), "Entry number 1 204", "Seal" (shortened hash, 12 characters). Note Small: "No personal text is stored here. Open the record to see more." Close icon button 44 by 44.
9. Pagination: "Showing 1 to 50 of 1 204", "Previous", "Next", page size 50. Footnote Small: "Entries are kept for [RETENTION PERIOD]."

**Tablet, 768 to 1023 px.**
1. Padding 32 24, gap 20, H1 30. Integrity chip moves under the subtitle.
2. Filters in two rows: search full width, then selects sharing the width equally.
3. Table loses "Reference" as a column; the reference appears under the action in Mono body. Columns: When (130), Actor (130), Action and reference (fills), Outcome (90), chevron (44).
4. The drawer is 400 wide.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Top bar 56, title "Audit", initials. Padding 18 16, gap 12, H1 phone 26 "Audit log". Integrity chip full width under the subtitle, wrapping to two lines if needed.
2. Search field full width, 48 high. A secondary button "Filters" (48 high, full width) opens a bottom sheet with the selects and dates, primary "Show results" first.
3. Each entry is a two line card (this is the one table the spec lets become a compact card list): raised, hairline, radius 16, padding 14, gap 6, 10 px between. Line one: When in Mono body at the left, Outcome pill at the right. Line two: "Admin AD, Verified payment" 15 px text 600, then Mono body reference under it. The whole card is a 64 minimum high button that opens the detail as a full height sheet with a "Close" button 48 high.
4. Bottom tabs five items, "Audit" active. At 320 the reference wraps under the action.

**States.**
* Default: newest first, 50 entries.
* Loading: skeleton chip, filters and six skeleton rows of 56 px.
* Empty filter: one row "No entries match these filters." with "Clear filters".
* Error: "We could not load the log. Reference a1b2c3d4." with "Try again".
* Chain warning: the chip turns error and a banner (8.9, error) reads "Not verified. The overnight check could not confirm every entry. Tell the owner now. Reference a1b2c3d4."
* Exporting: owner's "Export" shows the spinner and "Working". Success toast "Export started. We will email you the link."
* Disabled: for administrators "Export" is hidden, not disabled, and the footnote says "Only the owner can export."
* Offline and rate limited: standard.
* New entries while open: a pill button "3 new entries" appears above the table, never moving rows under the pointer.

**Behaviour and copy.**
* Read only. No row has edit or delete. The seal in the drawer is a shortened chain hash for support use.
* Filters combine and are reflected in the address so a view can be shared with another staff member.
* Dates and times in South African time, drawer says "SAST".
* Search matches reference ids exactly (S1039, U210, T7 v2, LM4K7F3A91C2 without spaces).
* Tab order: nav, integrity chip, search, filters, Export, rows, pagination. Enter opens the drawer, Escape closes it and returns focus to the row.
* Focus moves to the H1 on load. Result counts are announced politely.

**Dark theme.** Table on raised #111823, hairline rgba(236,231,219,0.10). Mono body in #B4B0A4. Integrity chip border and text #6CCBA0. Drawer uses raised with the dialog shadow.

**Board notes.** Matches the lower "Audit log" table on UsersAudit (When, Actor, Action, Reference). The board shows the table under the users table and says "Append only. Checked daily for tampering."; the spec keeps those words and moves the log to its own page, as the Audit link requires. Added (derived): filters, Outcome column, detail drawer, integrity chip, export. The board mentions "31 Oct 14:10" style times, kept without a year in the table.

### A11 Payments queue
* Route /admin/payments. Visible to administrators and the owner. Source: Derived (R4 plus the table pattern from UsersAudit). Tags: PY3, PY4, PY5, PY6, PY8, AD2.

**Intention.** The administrator clears the oldest payments first so the promise of activation within 24 hours is kept. The page should show age, channel and any warning flag at a glance, and make opening the next payment one keystroke. Success is an empty Waiting list at the end of the day.

**Desktop, 1024 px and wider.**
1. Shell R4, "Payments" active, the count badge shows the number waiting.
2. Page padding 40 32, gap 22, content capped at 1120.
3. Title row: H1 "Payments" (34 / 1.1). At the right Small textMuted "Updated 14:02".
4. Intro Body dense 15: "4 waiting. The oldest arrived 19 hours ago. We promise to activate within 24 hours of receiving proof."
5. Filter row: chips, 44 high, 12 gap: "Waiting 4" (selected, 2 px brass border, weight 600), "Provisional 3", "Verified 88", "Rejected 5", "All 96". Search field 280 wide to the right of the chips, placeholder "Search reference or name". Selects "Channel" (140, All, Upload, Email) and "Flags" (140, All, Any flag).
6. Table card, padding 8 24. Header row 44, Caption: "Reference" (130), "Member" (fills, minimum 160), "Plan and amount" (140), "Channel" (80), "Received" (110), "Age" (80), "Status" (110), "Flags" (70), action (90). Column gap 12. Below 1180 wide, "Plan and amount" shrinks to 120 and "Received" to 96.
7. Rows, minimum height 64, hairline rules, 15 px textSecondary. Reference in Geist Mono tag style "LM4K 7F3A 91C2". Member name text weight 600 with email in Small under it. Plan and amount "12 months" over "R699.00". Channel reads "Upload" or "Email". Received "Fri 16:58". Age in Mono body: "19 h", with a warning pill "Over 20 h" when older than 20 hours and an error pill "Over 24 h" after that. Status pill: "Waiting" (brass), "Provisional" (warning, the member has provisional access), "Verified" (success), "Rejected" (error). Flags column shows up to two small icons with accessible names: a copy icon "File used before" and a link icon "Reference used before", each 20 px in a warning outline. Action: primary small "Check" (90 wide, 44 high) for waiting items, secondary small "View" for decided ones.
8. Sorting: oldest received first inside every filter. Decided items sort newest first in Verified and Rejected.
9. Footnote Small: "Each payment is checked one by one. There is no bulk verify."
10. Keyboard help line Small, desktop only: "J and K move between rows. Enter opens."
11. Pagination as A10, page size 25.

**Tablet, 768 to 1023 px.**
1. Padding 32 24, gap 20, H1 30. Intro up to two lines.
2. Chips wrap. Search full width, the two selects share a row.
3. Table columns: "Reference and member" (fills, with the reference above the name), "Amount" (96), "Age" (72), "Status" (104), "Flags" (56), action (90). Channel and received appear in Small under the member name ("Upload, Fri 16:58").
4. A row opens A12 as a 600 wide slide over panel.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Top bar 56, title "Payments", initials. Padding 18 16, gap 12, H1 phone 26. Intro Body dense 15, up to three lines.
2. Chips in a sideways strip, 44 high, 8 gap. Search field full width, 48 high. "Filters" secondary 48 high opens a bottom sheet for channel and flags.
3. Each payment is a card: raised, hairline, radius 16, padding 16, gap 10, 12 apart. Top line: reference in tag style at the left, status pill at the right. Second line: member name 16 px 600. Third line: "12 months, R699.00" Small. Fourth line: "Upload, received Fri 16:58, 19 h ago" Small, with the age pill when over 20 hours. Flag pills (warning outline, 13 px) "File used before" and "Reference used before" wrap on their own line. Last: primary "Check" full width, 48 high.
4. Bottom tabs five items, "Payments" active with the count badge at the top right of the tab. At 320 the card pills drop under the reference.

**States.**
* Default: as above.
* Loading: skeleton chips and four skeleton rows.
* Empty (nothing waiting): card centred, 56 circle icon holder, H2 card "Nothing waiting", sentence "Every proof has been checked. New ones will show here." No button.
* Empty filter: "No payments match." with "Clear filters".
* Error: banner "We could not load payments. Reference a1b2c3d4." with "Try again".
* Overdue: when any item is over 24 hours an error banner above the table says "Over 24 h. 1 payment has waited longer than we promised."
* Success: after a decision in A12, toast "Payment verified. Access is now Active." or "Payment rejected. We emailed the member." and the row leaves Waiting.
* Offline, rate limited: standard.

**Behaviour and copy.**
* The list refreshes every 60 seconds and when the window regains focus. New rows are announced politely ("1 new payment waiting") and are added under the oldest, never moving the focused row.
* Amount is the amount expected from the order, never a figure typed by the member. Banking details are never shown here.
* Money reads "R699.00" and "R449.00", illustrative, always from settings.
* Opening a row sets a soft lock, "Being checked by AD", visible to other administrators, released after 10 minutes of inactivity.
* Tab order: nav, search, chips, selects, rows (Check), pagination. Focus moves to the H1 on load.

**Dark theme.** Raised #111823 card, brass "Check" buttons with #0B1017 labels, warning pills #E3B35A, error #F08A8A, success #6CCBA0. Count badge border #E3B35A.

**Board notes.** No board. Built from the UsersAudit table, the Payments badge defined in R4 and the intent in m2 (S58). Needs a board, mainly for the flag icons and the phone card.

### A12 Payment detail
* Route /admin/payments/:id. Visible to administrators and the owner. Source: Derived. Tags: PY3, PY4, PY5, PY6, PY7, PY8, AD2, AD6, CP4.

**Intention.** The administrator decides about one payment with the proof, the order facts and the bank statement side by side, and every step is recorded. Accuracy matters more than speed. The page should make it hard to verify a wrong payment and easy to reject kindly or withdraw provisional access. Success is a decision with a clear reason where one is needed.

**Desktop, 1024 px and wider.**
1. The queue (A11) stays behind. A slide over panel opens from the right, 760 wide (full height below the top bar), raised, 1 px hairline left border, radius 16 on its left corners, dialog shadow. A scrim covers the rest at 0.48. At exactly 1024 wide the panel is 720. Direct links to the route show the queue behind the panel.
2. Panel header, 72 high, padding 0 24, hairline below, sticky. Left: Eyebrow "Payment" in brass, under it the reference in Geist Mono 500 at 20 "LM4K 7F3A 91C2" with a Copy icon button 44 by 44. Right: status pill ("Waiting", "Provisional", "Verified", "Rejected"), then Close icon button 44 by 44. Previous and next icon buttons 44 by 44 move through the queue.
3. Panel body scrolls, padding 24, gap 18. Two columns inside it: proof viewer on the left (fills), facts and decision on the right (300 wide), 20 px gap. Below 900 panel width they stack, viewer first.
4. Flag banners first, full width of the body, 8.9 warning, 14 px, one per flag. "**File used before.** This file matches the proof on order 9f3c21d0 (rejected, 3 Nov). Look closely." and "**Reference used before.** LM4K 7F3A 91C2 is already linked to order 9f3c21d0." Each has a link "Open that order". Without flags this area is absent.
5. Safe proof viewer (left column): card, raised, hairline, radius 16, padding 12, gap 10. Toolbar 44 high: zoom out, zoom in (icon buttons 44 by 44), "Fit width", rotate, and a secondary "Download" (audited, 44 high). Below, the viewing area: sunken (#E9E1CD light, #172130 dark), radius 12, minimum height 420, maximum 640, scrolls inside. The file is never opened in the page itself. The server first scans it, then converts PDFs and images to flat page images, and the browser only receives short lived, signed image links that expire after 5 minutes. Scripts inside a file never run. A caption under the area in Small: "Proof.pdf, 1.2 MB, uploaded Fri 6 Nov, 14:02. Scanned clean." If the scan has not finished the area shows "Still scanning. Verify and Reject are off until this is done." File type chip "PDF" or "Image" in Tag style.
6. Order facts (right column), definition list card: raised, radius 16, padding 16, gap 8. Rows, label Small and value 15 px 600 text: "Member" (name, email under it), "Plan" ("12 months"), "Price version" ("v1, from settings"), "Expected amount" ("R699.00", Mono body), "Payment reference" (Mono 13 with Copy), "Channel" ("Upload"), "Order created" ("Fri 6 Nov, 13:41"), "Access now" ("Provisional until Sat 14 Nov" or "None").
7. Reference match check: card, raised, radius 16, padding 16, gap 10. H3 compact "Check against the bank statement". Label "Paste the statement line", text area minimum height 88, Mono body, placeholder "Paste the line from the bank statement". Secondary "Check line" (44 high). Result list under it, three rows with icon and words, never colour alone: "Reference found" or "Reference not found" (success tick or error cross), "Amount matches R699.00" or "Amount is R649.00, not R699.00", "Date within 5 days of the order". A fourth row "Name on proof matches the member" is a checkbox the administrator ticks by eye. The match removes spaces and ignores case.
8. Bank statement matching notes: Label "Matching notes, optional" with text area minimum height 80, 0 to 500 characters, Small helper "For example the statement date and line number. Never paste account numbers." Saved with the decision and shown in the audit trail.
9. Audit trail card: raised, padding 16, gap 8, H3 compact "History". Entries as rows in Mono body time then text: "6 Nov 13:41 Order created", "6 Nov 14:02 Proof uploaded, access provisional", "6 Nov 14:05 Proof scanned clean", "7 Nov 09:12 Opened by Admin AD". Link "See in audit log" goes to A10 filtered by the reference.
10. Sticky decision bar at the bottom of the panel, 80 high, padding 16 24, hairline top rule, raised. Left: destructive "Withdraw provisional access" (1 px error border, error label 15 px 600), shown only when the member has provisional access. Right, gap 12: "Reject" (destructive, 44 high) and "Verify payment" (primary, 48 high, 16 px 600). Verify stays disabled until "Reference found" and "Amount matches" are both shown, or the administrator ticks "Confirmed on the statement without a pasted line" with a reason.
11. Verify dialog (480 wide): title "Verify this payment?", body "This activates 12 months of platform access and practical tasks, until Sat 27 Nov 2027. We email the member." Summary lines in Small: "LM4K 7F3A 91C2, R699.00". Actions "Keep checking" (focused first) and primary "Verify payment".
12. Reject dialog (480 wide): title "Reject this payment?", select "Reason" (options "Reference does not match", "Amount is wrong", "Proof is unclear", "Payment not received", "Other"), required text area "Message to the member, they will read this" (minimum height 96, 10 to 500 characters). Body Small: "Access is withdrawn if it was provisional." Actions "Keep checking" and destructive "Reject payment".
13. Withdraw dialog (480 wide): title "Withdraw provisional access?", body "The member loses access now and is emailed. The payment stays open so they can send better proof." Required reason field as above. Actions "Keep access" and destructive "Withdraw access".
14. Stale two factor check: if the last check is older than 15 minutes, each decision first shows a 6 digit code dialog (44 by 52 boxes).

**Tablet, 768 to 1023 px.**
1. Slide over panel 600 wide from the right, scrim behind. Header 72, padding 0 20.
2. Body is a single column, padding 20, gap 16: flag banners, viewer (minimum height 360), order facts, reference match, notes, history.
3. Decision bar 80 high, same buttons. "Withdraw provisional access" drops to a second row above it, full width, 44 high, when the bar is under 560.
4. Dialogs 480 wide.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Full page, not a panel. Top bar 56: back icon button 44 by 44 to the queue, title "Payment" 17 px 700, overflow icon button with "Open in audit log".
2. Content padding 16, gap 14. Reference in Mono 18 with a full width "Copy reference" secondary, 48 high. Status pill under it, aligned to the start.
3. Flag banners, full width, 14 px.
4. Order facts as a card, label above value, padding 14.
5. Proof viewer: card, viewing area minimum height 320, pinch to zoom, double tap fits width. Buttons "Rotate" and "Download" full width, 48 high, side by side.
6. Reference match card: text area full width, "Check line" full width 48 high, results as rows 44 high. Notes field after it.
7. History card, entries wrapped to two lines.
8. Sticky action bar, 72 high plus safe area, padding 12 16, hairline top rule, canvas. It holds "Reject" (destructive, 48 high) and "Verify payment" (primary, 48 high), side by side, 12 gap. "Withdraw provisional access" is a full width destructive button 48 high at the end of the content, never in the bar, so it is not hit by mistake.
9. Dialogs become bottom sheets (radius 20 top, padding 24 plus safe area, buttons stacked and full width, primary or destructive first).
10. No bottom tab bar on this screen, the action bar replaces it. At 320 the two bar buttons stack (2 by 48 high, 8 gap).

**States.**
* Default: Waiting, nothing checked yet, Verify disabled with Small under the bar "Check the statement line to verify."
* Loading: skeleton header, viewer plate and three skeleton cards. Decision buttons are not rendered until facts load, so nobody verifies blind.
* Pending scan: viewer says "Still scanning", decision buttons disabled with the reason in Small.
* Scan failed: error banner "Not safe. This file did not pass our safety check. Ask the member for a new proof." Verify is off, Reject is on.
* No proof yet (email channel): viewer card says "No file. This member said they will email proof." and a secondary "Attach proof received by email" (opens file picker, same scan rules). Verify stays disabled until a proof or the statement line check.
* Flags: one or two warning banners as above. Flags never block verifying, they ask for a second look and the reason is recorded.
* Already decided: read only. Banner "Verified by Admin AD on Sat 7 Nov, 09:20." or "Rejected by Admin AD on Sat 7 Nov, 09:20. Reason: Amount is wrong." Decision bar replaced by a secondary "Back to queue".
* Being checked by someone else: info banner "Heads up. Admin AD opened this 3 minutes ago." Buttons still work, a second confirm line appears.
* Working: the decision button shows the 18 px spinner and "Working", same width.
* Success: panel closes, queue toast as A11. Verified sets platform access and practical tasks to Active.
* Error: banner "Not saved. We could not record your decision. Nothing has changed. Reference a1b2c3d4."
* Conflict: if the member's order changed meanwhile, "This payment changed while you were looking. Reload to see it."
* Offline: warning banner and all decisions disabled. Rate limited: calm countdown.

**Behaviour and copy.**
* The proof is private. Every view and download is written to the audit log with the administrator, time and order (CP4).
* Decisions are final once recorded. A wrong verify is corrected by a separate Change access action in A09, which asks for a reason.
* Verify creates the entitlement dates from the moment of verification, and a provisional window is replaced, never doubled.
* Keyboard: Escape closes a dialog first, then the panel. J and K move to the next or previous payment while the panel is open. Focus moves to the panel header on open and back to the row on close.
* Tab order: close, previous and next, copy, flag links, viewer toolbar, order facts, statement field, Check line, notes, History link, Withdraw, Reject, Verify.
* Live announcements: "Reference found", "Reference not found", "Payment verified", "Payment rejected".
* Copy for the member emails lives in E screens, not here. The reject message is sent as written.

**Dark theme.** Panel raised #111823 on scrim rgba(0,0,0,0.60), viewer plate sunken #172130, proof images dimmed by 8 percent but with a "Show true colours" toggle so a genuine document is not misjudged. "Verify payment" is brass #C8A56A with #0B1017 label. Destructive buttons use #F08A8A on a 1 px #F08A8A border. Warning banners keep raised fill with #E3B35A borders.

**Board notes.** No board. Needs a board for the viewer plate, the flag banners and the phone action bar. Conflicts: m2 (S59) lists "Request clearer proof" and "Mark seen on statement" as separate actions. The brief limits this panel to Verify, Reject and Withdraw, so "clearer proof" is covered by the Reject reason "Proof is unclear" and the member can upload again from M04.

### A13 Plans, prices and banking details
* Route /admin/settings. Visible to the owner for editing, and to administrators read only. Source: Derived. Tags: PY1, PY2, PY9, AD9, CP6.

**Intention.** The owner keeps the two plans, the banking details members pay into, the terms version and the proof email address correct, with a record of every change. It should feel careful rather than technical: a few plain fields, a clear before and after, and a confirmation that says what members will see. Success is a change that took effect once, with a reason, and no member left with old bank details.

**Desktop, 1024 px and wider.**
1. Shell R4. No nav link is active, because there is no Settings link in R4; the owner reaches the page from the avatar menu (item "Settings"). Page padding 40 32, gap 22, content capped at 1120.
2. Title row: H1 "Plans and payments" (34 / 1.1) at the left. At the right a Small line "Last changed Thu 19 Nov, 10:22 by Owner MN".
3. Intro Body dense 15: "These figures are what members see and pay. Prices here are illustrations until you set the real ones."
4. Card "Plans": raised, hairline, radius 16, padding 24, gap 14. H2 compact 20 "Plans". Two plan rows, each a canvas filled well, radius 12, 1 px hairline, padding 16, gap 14, laid out as a grid of columns: "Plan name" text field (240, "12 months membership"), "Price in rand" field (140, 44 high, with a fixed "R" prefix inside, value "699.00", numbers only, two decimals), "Months" field (90, whole number, "12"), "Active" toggle (52 by 32, with the word "On" or "Off" after it in Label), and a Small line under the row "Practical tasks run for the same number of months." Second row: "6 months membership", "449.00", "6".
5. Under the rows, Small: "Switching a plan off hides it from new orders. Orders already placed keep their price."
6. Card "Banking details": same card style, H2 compact "Banking details". Fields in a two column grid, 14 gap, labels 13 px 600, inputs 44 high: "Bank name" ([BANK NAME]), "Account name" ([ACCOUNT NAME]), "Account number" (Mono, [ACCOUNT NUMBER]), "Branch code" (Mono, [BRANCH CODE]), "Account type" (select: Cheque, Savings, Business), "Proof email address" ([PROOF EMAIL ADDRESS], email type). Helper Small under the card: "Members see these details on the payment page and in their emails."
7. Card "Terms": H2 compact "Terms version". Field "Terms version in force" (200 wide, Mono, "2026.1"), Small "Members agree to this version when they join. A new version asks them to agree again." Link "Open the terms".
8. Warning banner (8.9, 14 px): "**Check twice.** Wrong bank details send members' money to the wrong place. Changes take effect straight away and are recorded."
9. Action row, right aligned: secondary "Discard changes" and primary "Review changes" (44 high). Both disabled until a field changes.
10. Change confirmation dialog (560 wide, raised, radius 20, padding 28, gap 14): title H3 "Save these changes?" Body 16 textSecondary: "Members will see the new details straight away." A before and after list: each changed field is a row with the label in Small, the old value struck through in textMuted, the new value in text weight 600 (for example "Branch code" "[BRANCH CODE] then [NEW BRANCH CODE]"). Field "Reason" (required, text area minimum height 80, 10 to 300 characters). Field "Two factor code" (6 digit boxes, 44 by 52) when the last check is older than 15 minutes. Actions "Keep editing" (focused first) and primary "Save changes".
11. Read only block under everything, H2 compact "Rules we apply for you", Small list: "Provisional access starts when a proof is uploaded and can be withdrawn." "Proof by email is activated within 24 hours of receipt." "Weekly tasks run for the months paid."

**Tablet, 768 to 1023 px.**
1. Padding 32 24, gap 20, H1 30.
2. Plan rows: the fields wrap to two lines inside the well (name full width, then price, months and toggle in one row of 3).
3. Banking and terms cards keep two columns at 14 gap.
4. Action row sticky at the bottom, 72 high, canvas, hairline top rule, only while there are unsaved changes.
5. Confirmation dialog 560 wide.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Top bar 56 with back, title "Plans" 17 px 700. Padding 18 16, gap 12, H1 phone 26 "Plans and payments".
2. Plan cards: one per plan, padding 16, gap 12, fields full width, 48 high, price field with "R" prefix, toggle row 48 high with the label "Active" at the left.
3. Banking card, fields full width in one column, account number and branch code in Mono. "Proof email address" full width.
4. Terms card, full width field.
5. Banner full width.
6. Sticky bar 72 high with "Review changes" primary full width, shown while changes exist. "Discard changes" is a link under the last card.
7. The confirmation dialog becomes a bottom sheet, the before and after list in one column, buttons stacked, "Save changes" first.
8. Bottom tabs five items. No tab is active. At 320 the price field stays full width.

**States.**
* Default: current values, buttons disabled.
* Loading: skeleton cards and fields.
* Unsaved: buttons enabled, Small line "You have changes that are not saved."
* Validation: "Enter a price like 699.00." "Months must be a whole number from 1 to 36." "Account number must be digits only." "Enter a valid email address." "Switch on at least one plan." Each as a 2 px error border, 16 px icon, message below, plus a summary banner linking to the first error.
* Read only (administrators): fields shown as plain text rows, banner info "Heads up. Only the owner can change these." and no buttons.
* Working: "Save changes" shows the spinner and "Working".
* Success: toast "Saved. Members see the new details now." and the "Last changed" line updates.
* Error: banner "Not saved. We could not save the changes. Nothing has changed. Reference a1b2c3d4."
* Conflict: if another owner saved first, "Someone changed this while you were editing. Reload to see it." with "Reload".
* Offline, rate limited: standard.

**Behaviour and copy.**
* Prices are stored in cents, shown as "R699.00" and "R449.00". Nothing else in the product types a price.
* Changing a price creates a new price version. Orders already created keep the old version, and A12 shows the version on each order.
* Banking details are shown to members on M01 and in emails. Changing them also writes an audit entry (AD6) with a reason, and the old value is kept in the entry.
* The proof email address is the only address members are told to send proof to.
* A change to the terms version is announced to members on next sign in.
* Focus goes to the H1 on load, to the first invalid field on error, to the dialog title on open and back to "Review changes" on close.
* Tab order follows the page. Enter in a field never submits. Ctrl or Cmd plus S opens the confirmation.
* Leaving with unsaved changes asks "Leave without saving?" with "Stay" and "Leave".

**Dark theme.** Wells on canvas #0B1017 inside raised #111823 cards. Toggles in the on state are brass #C8A56A with a canvas knob. "Review changes" and "Save changes" are brass with #0B1017 labels. Struck through old values use #8E8B80, new values #ECE7DB.

**Board notes.** No board. Needs a board for the plan row grid and the before and after dialog. Plan prices are illustrations from the business plan, always read from settings. The m2 draft (S83) also lists a provisional window in days and a model answer rule. This spec leaves them out of the page because the plan fixes provisional as "until verified" and the model answer rule is set per task (A05).

### A14 Two factor setup
* Route /admin/security. Visible to administrators and the owner (required before they can use any other admin page). Source: Board (Security, first card). Tags: AC9, AD1.

**Intention.** Staff protect their account with a second step so that stolen passwords do not expose payments or student work. The page should feel short and reassuring: scan, type six digits, save eight recovery codes. Success is two factor switched on and the recovery codes safely saved.

**Desktop, 1024 px and wider.**
1. Shell R4 top bar. Until setup is done the links are visible but disabled (textMuted) and only the avatar menu works. After setup "Overview" is the default landing.
2. Page padding 40 32, gap 22. Centred column, 560 wide, because it is a short flow (R5 style card inside the shell).
3. Eyebrow "Admin and owner, two factor" (Eyebrow style, brass).
4. Card: raised, hairline, radius 16, padding 28, gap 14, 560 wide. H2 card 24 / 1.15 700 "Set up your second step".
5. Row, 16 gap, top aligned: QR plate 120 by 120 (sunken, radius 12, 1 px hairline), at its right Body dense 15: "Scan this with an authenticator app, then type the 6 digit code it shows." Under it Small "Cannot scan? Show the key instead." as a link (44 high). The key shows in Mono 15, grouped in fours, with a Copy icon button 44 by 44.
6. Label "6 digit code". Six boxes, 44 by 52, radius 10, 1 px controlBorder, raised, Geist Mono 20 px 600, 8 gaps. One hidden input receives paste and the browser's one time code hint.
7. Primary "Verify and turn on" (48 high). Disabled until six digits are entered.
8. Small: "You will also get 8 recovery codes. Store them somewhere safe."
9. After verifying, step two replaces the card content (same card): H2 card "Save your recovery codes". Body dense: "Each code works once if you lose your phone. We show them only now." A grid of 8 codes in two columns, each in a sunken well, radius 10, padding 10 12, Geist Mono 15, for example "7QK2 M9XD". Buttons row, 12 gap: secondary "Copy codes", secondary "Download as text file". Checkbox row (22 by 22, radius 6, 44 high): "I have saved these codes." Primary "Finish" (48 high), disabled until ticked.
10. Success state: success banner "**Two factor is on.** You will be asked for a code each time you sign in." and a card "Security board" below.
11. Security board card (shown once setup is done, and the page's normal view): raised, radius 16, padding 24, gap 12, H2 compact "Security board". Rows (min 52, hairline rules): "Two factor" with success pill "On" and the date "Turned on Fri 6 Nov"; "Recovery codes" with "6 of 8 left" and secondary "Make new codes" (44 high); "Signed in on" with "This device, Pretoria, now" and one more device; "Password" with "Changed 20 Oct" and link "Change password" (goes to S14); "Last code check" with "27 Nov, 14:02". Small: "Making new codes ends the old ones."
12. Tag line, boards only.

**Tablet, 768 to 1023 px.**
1. Page padding 32 24. Column 560 wide, centred. Card padding 24. QR plate and text stay in one row.
2. Recovery codes stay two columns. Buttons wrap.
3. Security board rows keep one line, button at the right.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Top bar 56, title "Security" 17 px 700, initials. Padding 18 16, gap 12.
2. Card full width minus 32, padding 20. H2 card shortened to 22. QR plate 160 by 160, centred, then text under it. "Show the key instead" link 44 high.
3. Six code boxes, each 44 by 52 with 6 px gaps, 6 by 44 plus 5 by 6 equals 294 wide, fits 288 at 320 by dropping to 42 wide. Boxes are a single one time code field underneath, so the phone keyboard fills them at once.
4. Sticky action bar 72 high with primary "Verify and turn on". The bar replaces the in card button.
5. Recovery codes in one column of 8 wells, 44 high, 8 gap. "Copy codes" and "Download as text file" stacked, full width, 48 high. Checkbox row 48. Sticky bar holds "Finish".
6. Security board rows become cards, each padding 14 with the button full width 48 high.
7. Bottom tabs five items, disabled before setup. At 320 as above.

**States.**
* Default (first sign in as staff): step one with QR and empty boxes, other pages locked behind this one.
* Loading: skeleton QR plate and lines. The QR is requested only once per setup so a refresh does not change the key.
* Code wrong: 2 px error border on the boxes, message "That code did not work. Check the time on your phone and try again." Focus returns to the first box. After 5 wrong tries "Too many tries. Wait 10 minutes." with a countdown.
* Code expired: "That code has expired. Type the new one."
* Working: "Verify and turn on" shows the spinner and "Working".
* Success: step two appears and the live message reads "Two factor is on. Save your recovery codes."
* Finished: Security board only.
* Already on: step one never shows again. "Reset two factor" is not available to the member. It needs a second owner (Users, Manage).
* Error: "Not saved. We could not turn on two factor. Reference a1b2c3d4."
* Offline, rate limited: standard.

**Behaviour and copy.**
* Required for administrators and the owner. Markers are offered it but it is not forced in the MVP (derived, to confirm).
* Boxes: typing moves forward, Backspace moves back, paste fills all six, only digits are accepted, the field is one accessible text input named "6 digit code" with the boxes decorative.
* Recovery codes are shown once and stored hashed. Copy gives "Copied" for 2 seconds with a polite announcement.
* Leaving step two without ticking the box asks "Leave without saving your codes?" with "Stay" and "Leave". Leaving turns two factor back off.
* "Make new codes" asks for a current 6 digit code, then shows the new eight with the same checkbox rule.
* Every setup, code check, new code set and failure is written to the audit log (AC9).
* Focus: H1 on load, first box on step one, first code on step two. Tab order: nav, QR key link, boxes, Verify.
* Keyboard: Enter in the boxes verifies.

**Dark theme.** QR plate sunken #172130 with the code drawn on a light quiet zone so it stays scannable (the plate is the one place that does not invert). Boxes raised #111823 with #6F7886 borders. Primary is brass #C8A56A with #0B1017 label. Code wells sunken #172130.

**Board notes.** Matches the first card on the Security board ("Admin and owner, two factor", "Set up your second step", QR 120, boxes 44 by 52, "Verify and turn on", "You will also get 8 recovery codes"). Added (derived): the recovery code step, the Security board card, the manual key and the error states. The board sets the QR plate at 120. The phone layout enlarges it to 160 for scanning from another screen.

### A15 Data requests
* Route /admin/privacy. Visible to the owner (full control) and administrators (read only, can start). Source: Derived, from the Security board's Data export and Delete account cards. Tags: CP2, CP3, CP7.

**Intention.** The owner receives members' requests to download or delete their data and makes sure each is answered within 30 days, as the privacy notice promises. The page should show the due date clearly, never let one slip, and make deletion careful. Success is every request completed or refused with a reason before it is due.

**Desktop, 1024 px and wider.**
1. Shell R4. No link is active, the page is reached from the avatar menu ("Data requests") and from a Needs attention row on A01.
2. Page padding 40 32, gap 22, content capped at 1120.
3. Title row: H1 "Data requests" (34 / 1.1).
4. Intro Body dense 15: "We reply to every request within 30 days of receiving it. The due date is shown for each."
5. Filter chips, 44 high, 12 gap: "Open 3" (selected), "Due soon 1", "Done 12", "Refused 1", "All 16". Select "Kind" (160: All, Export, Deletion).
6. Table card, padding 8 24. Header row 44, Caption: "Reference" (100), "Kind" (110), "Member" (fills), "Received" (110), "Due" (150), "Status" (120), action (90). Column gap 12.
7. Rows, minimum height 64, hairline rules, 15 px. Reference in Geist Mono tag style "D2041". Kind "Export" or "Deletion". Member name 600 with email in Small. Received "Mon 9 Nov". Due reads "Wed 9 Dec" with Small under it "12 days left". Under 7 days left the Small turns warning and reads "5 days left", and when overdue error "2 days overdue". Status pill: "New" (brass), "In progress" (warning), "Done" (success), "Refused" (error). Action small secondary "Open" (90 wide).
8. Sorting: due date soonest first among Open.
9. Footnote Small 14: "Marks that the school or records rules need may be kept as the privacy notice describes."
10. Detail panel: right side panel 520 wide, raised, radius 16 on its left corners, padding 24, gap 16, over a scrim. H2 compact "D2041, deletion". Sections:
 * "Request": Small lines "Received Mon 9 Nov, 08:14", "Due Wed 9 Dec", "Requested from the member's account".
 * "Identity check": checkbox rows (44 high) "The request came from the signed in member." and "The email matches the account." Text area "Notes, optional" (minimum height 80).
 * "For an export": Mono body "Status: not generated". Primary "Generate export", then Small "We email the member a link that works for 7 days."
 * "For a deletion": checklist with tick boxes (each a row of 44): "Anonymise profile", "Delete files and drafts", "End all sessions", "Keep the payment record skeleton and marks required for records". Each shows "Done" or "To do".
 * "Notification preview": a sunken well with the email text the member will get, read only.
 * Buttons: "Start" (secondary, when New), "Complete" (primary), "Refuse with a reason" (destructive). "Complete" and "Refuse" are owner only. Close icon button 44 by 44.
11. Complete dialog (480 wide): "Complete this request?" body "We email the member and record it. Deleted data cannot be brought back." Actions "Keep working" and primary "Complete request". Refuse dialog: required "Reason the member will read" (10 to 500 characters), actions "Cancel" and destructive "Refuse request".

**Tablet, 768 to 1023 px.**
1. Padding 32 24, gap 20, H1 30. Chips wrap. The kind select sits on its own row.
2. Table columns: "Reference and kind" (130), "Member" (fills), "Due" (130), "Status" (110), action (90). Received shows in Small under the member name.
3. Detail panel is a right drawer 440 wide.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Top bar 56 with back and "Data requests", initials. Padding 18 16, gap 12, H1 phone 26.
2. Chips in a scroll strip, 44 high, 8 gap.
3. Each request is a card, padding 16, gap 10, 12 apart: reference tag and status pill on one line, kind and member name 16 px 600, "Received Mon 9 Nov" Small, due line "Due Wed 9 Dec, 5 days left" in warning when under 7 days (icon plus words), "Open" secondary 48 high full width.
4. Detail opens as a full height sheet, header 56 with "Close", sticky bar 72 high with the next action (for example "Generate export" or "Complete"). "Refuse with a reason" is a full width destructive button at the end of the content, 48 high.
5. Bottom tabs five items. At 320 the pill wraps under the reference.

**States.**
* Default: Open requests, soonest due first.
* Loading: skeleton chips and three rows.
* Empty: centred card, icon holder, H2 card "No open requests", sentence "New requests will show here. We tell you when one is due soon." No button.
* Due soon: any request with under 7 days left shows warning and adds a Needs attention row on A01 ("1 data request due in 5 days", pill "Soon").
* Overdue: error pill "Overdue", error banner above the table "A request is past its due date. Reference a1b2c3d4." The text never hides it.
* Export ready: Mono body "Link sent Tue 10 Nov. Expires Tue 17 Nov."
* Working: buttons show the spinner and "Working". Deletion runs in the background and the checklist ticks off, with a progress line "2 of 4 done".
* Success: toasts "Export sent. D2041 is done." and "Deletion complete. D2042 is done."
* Error: "Not saved. We could not update the request. Nothing has changed. Reference a1b2c3d4."
* Read only: for administrators, Complete and Refuse are hidden and Small says "Only the owner can finish a request."
* Offline, rate limited: standard.

**Behaviour and copy.**
* The due date is received date plus 30 days, counted in calendar days, and shown in South African time.
* A deletion cannot be completed until the identity check boxes and the four checklist items are done.
* Financial records and marks that must be kept stay, with the member's name removed, as described in the privacy notice (CP3).
* Every step writes to the audit log (AD6) with who and when.
* Member copy comes from S15 and S16. The reference format is "D2041".
* Focus moves to the H1 on load, to the panel heading on open and back to "Open" on close. Escape closes the panel or dialog.
* Tab order: nav, chips, kind select, rows, pagination, panel.
* Due soon counts are announced politely on load.

**Dark theme.** Table on raised #111823, due soon text #E3B35A, overdue #F08A8A, done #6CCBA0. "Generate export" and "Complete request" are brass #C8A56A with #0B1017 labels. Panel and dialogs use raised with the dialog shadow.

**Board notes.** No board for the admin side. The member requests are on the Security board ("Data export" with "Expect it within 30 days, usually much sooner. Reference D2041." and "Delete account" with "Request deletion"). This page is the other end of those requests and needs a board for the detail panel and the phone sheet. Owner only completion follows the m2 intent (S82).

## 16. Emails

All emails share the layout rules in each entry. Marks never appear in any email.

### E01 Invite
* Sent by the system when an administrator or owner invites a person (marker, administrator, or a student the administrator adds to a cohort). Not a screen: an HTML email with a plain text twin. Source: Board (Emails, left card), adapted. Tags: AC1, AC3, AD5, NT1.

**Intention.** A person who has been asked to join LM Legal gets one calm message with one button. It must say who invited them, that the link is personal and that it works for 7 days, and it must never look like a prize or a phishing attempt. Success is a click on "Set up my account" that lands on P18 (staff) or P03 (invited student) with the token already checked.

**Desktop, 1024 px and wider (a desktop mail client, body 640 px).**
1. Outer wrapper: a full width table, canvas fill (#F7F3EC light, #0B1017 dark), padding 24 top and bottom, content centred. Hidden preheader text of up to 90 characters: "Your personal link works for 7 days. Set up your account when you are ready."
2. Mail container: 640 px maximum width, raised fill (#FDFBF7 light, #111823 dark), 1 px hairline border, radius 16 where the client supports it (square corners in Outlook for Windows), overflow hidden.
3. Header block: padding 16 24, 1 px hairline rule below, gap 4. Eyebrow "Invite" in Geist Mono 12, brass (#7A5A1E light, #C8A56A dark), uppercase, plus 0.04 em tracking. Subject line 17 px 600 text colour: "You are invited to LM Legal". Meta line 14 px textMuted: "From LM Legal. To name@example.co.za". The real Subject header repeats the same words.
4. Body: padding 24 32, gap 12, maximum 640. Wordmark "LM Legal" 16 px 700, minus 0.02 em, text colour, plain text so it survives blocked images.
5. H2 22 / 1.2 700 minus 0.02 em: "Welcome, you have a place".
6. Paragraph 15 / 1.55 textSecondary: "[INVITER NAME] has invited you to LM Legal as a [ROLE]. Set up your account to begin." Roles read "student", "marker" or "administrator". For students a second paragraph: "You will practise a real legal matter every week and a marker will give you feedback."
7. Button "Set up my account": 44 high, padding 0 20, radius 12, fill primary (#14263F light, #C8A56A dark), label onPrimary 15 px 600, aligned to the start, a bulletproof table button with the whole 44 px as the link. Link target is absolute: https://[APP DOMAIN]/invite/[TOKEN].
8. Small line 14 px textMuted: "This link works for 7 days and only for you."
9. Fallback line 14 px textSecondary: "If the button does not work, copy this address into your browser:" followed by the full address in Geist Mono 13, allowed to wrap at any character.
10. Footer: padding 14 32, 1 px hairline rule above, 13 / 1.5 textMuted: "You received this because an administrator invited you. If you were not expecting it, ignore it and nothing happens. Privacy notice: https://[APP DOMAIN]/privacy. [COMPANY NAME], [COMPANY ADDRESS]."

**Tablet, 768 to 1023 px (mail client or iPad mail, body 600 px).**
1. Wrapper padding 20 top and bottom, container 600 wide, the same radius and hairline.
2. Header block padding 16 24 as desktop. The meta line wraps to two lines if the address is long.
3. Body padding stays 24 32, giving 536 px of text width, which keeps lines near 70 characters.
4. H2 stays 22. The button stays 44 high and aligned to the start, not full width.
5. The fallback address wraps. Footer padding 14 32.
6. Nothing changes in order. Only the container narrows by 40 px.

**Phone, 360 to 767 px (mail app, body 360 px with 16 px padding).**
1. Wrapper has no side padding. The container is full width, radius 0, with a 1 px hairline rule at the top and bottom only.
2. Header block padding 16. Subject 17 px wraps to two lines at most. Meta line wraps.
3. Body padding 20 16, gap 12. H2 20 / 1.2. Paragraphs 15 / 1.55.
4. The button is full width, 48 high, centred label, radius 12 (the touch rule in 8.1 wins over the 44 high default).
5. Link fallback wraps with no sideways scroll.
6. Footer padding 14 16, 13 px, bottom padding 24 so the last line clears the home bar.
7. At 320 nothing changes except that the subject may take three lines. Fonts never go below 13.

**States.**
* Default: a student invite, with the role line and the second paragraph.
* Staff invite: role "marker" or "administrator", the second paragraph is replaced by "You will use a staff sign in with a second step code." (P07).
* Resent invite: a new token is made and the old link stops working. The eyebrow stays "Invite" and the meta line adds "Sent again".
* Expired link (after 7 days): the link opens P18 or P05 style expired card, not this email. The email is never edited after sending.
* Revoked invite: the link says "This invite was withdrawn." The email is not recalled.
* Delivery failure: the administrator sees "Invite not delivered" on A09 with a Resend button. No retry loop sends more than 3 attempts in 24 hours.
* Images blocked or dark mode forced by the client: the email has no images, so it stays readable.

**Behaviour and copy.**
* Format: one multipart message, HTML first part and plain text second part, UTF8, language set to South African English. HTML uses tables for layout, inline styles for the light values, and a dark colour scheme media query that swaps the tokens. The meta tags for colour scheme list light and dark so clients that honour them follow the system setting.
* Dark values: canvas #0B1017, raised #111823, text #ECE7DB, textSecondary #B4B0A4, textMuted #8E8B80, brass #C8A56A, primary button #C8A56A with label #0B1017, hairline rgba(236,231,219,0.10).
* All links are absolute and use https. The token is single use and expires after 7 days (a setting). Links carry no tracking parameters and no click redirects.
* Plain text version, in this order: "You are invited to LM Legal", blank line, "[INVITER NAME] has invited you to LM Legal as a [ROLE]. Set up your account to begin.", blank line, "Set up my account: https://[APP DOMAIN]/invite/[TOKEN]", blank line, "This link works for 7 days and only for you.", blank line, "You received this because an administrator invited you. If you were not expecting it, ignore it. Privacy notice: https://[APP DOMAIN]/privacy". Lines wrap at 72 characters. The address sits on its own line so it never breaks.
* Never in this email: a password, a mark, a price, or the invitee's other personal details.
* Sent from a no reply sending address with a reply to address of [SUPPORT EMAIL]. Sending is logged with a minimal audit record.

**Dark theme.** Follows the system setting through the colour scheme media query. The button turns brass with a near black label. The hairline and container fill use the dark tokens. If the client forces its own inversion, the email still reads because it is text only.

**Board notes.** Matches the left card on the Emails board (eyebrow, subject, meta, wordmark, H2, paragraph, button, expiry line, footer). The board copy says "practise real legal work every week", which suits students only, so the spec adds the role line. How an invite interacts with payment for students is open: the business plan makes registration public and paid, so the invite is for staff and for pilot students an administrator adds. The board has no fallback address line, and the spec adds one.

### E02 Reminder 48 hours before the deadline
* Sent by the system 48 hours before a matter is due, to members who have not submitted. Source: Board (Emails, middle card), adapted. Tags: NT1, NT2, ST4, TK9.

**Intention.** A friendly nudge, not a threat. The member sees which matter, when it is due and how far they got, and one button takes them back to where they stopped. Success is the member continuing the draft the same day.

**Desktop, 1024 px and wider (mail client, body 640 px).**
1. Wrapper, container, hairline, radius and colours exactly as E01 items 1 and 2. Hidden preheader up to 90 characters: "Restraint of trade. 3 of 6 stages done. Your draft is saved."
2. Header block, padding 16 24: eyebrow "Reminder", subject 17 px 600 "Week 7 is due Friday at 17:00", meta 14 px textMuted "Sent 48 hours before the deadline". Subject and meta are live values: the week number and the real due weekday and time in South African time.
3. Body padding 24 32, gap 12: wordmark "LM Legal" 16 px 700.
4. H2 22 / 1.2 700: "Your matter is due in 2 days".
5. Paragraph 15 / 1.55 textSecondary: "Restraint of trade. You have finished 3 of 6 stages. Your draft is saved."
6. Progress strip: a bar 8 px high, 60 percent of the body width in the board, radius 4, track sunken (#E9E1CD light, #172130 dark), fill brass. In email it is two nested table cells with background colours so it renders everywhere. Under it Small 14 textMuted: "Step 3 of 6, Questions". The strip is decorative and a text line carries the same fact.
7. Deadline line, 15 px text colour weight 600: "Due Fri 13 Nov, 17:00 SAST." Late work is still accepted, so add Small 14: "Late work is accepted and marked late."
8. Button "Continue my matter": 44 high, padding 0 20, radius 12, primary fill, onPrimary 15 px 600. Link https://[APP DOMAIN]/app/matters/[MATTER ID].
9. Footer padding 14 32, 13 px textMuted: "Turn reminders off in Notifications. Account safety emails cannot be turned off." with "Notifications" linking to https://[APP DOMAIN]/app/notifications, then "[COMPANY NAME], [COMPANY ADDRESS]".

**Tablet, 768 to 1023 px (body 600 px).**
1. Container 600 wide, wrapper padding 20.
2. Header and body paddings unchanged, 536 text width.
3. The progress strip becomes 70 percent of the body width so it never looks tiny. Button stays 44 high and auto width.
4. Footer wraps to three lines at most.

**Phone, 360 to 767 px (body 360 px, 16 px padding).**
1. Container full width, radius 0, hairline top and bottom.
2. Header padding 16, subject wraps to two lines. Body padding 20 16, H2 20 / 1.2.
3. Progress strip is full width of the body (328 at 360).
4. Deadline line 15 px wraps. The button is full width, 48 high.
5. Footer padding 14 16, link to Notifications has a 44 px tall hit area (padding 12 0).
6. At 320 nothing else changes.

**States.**
* Default: a draft in progress, as above.
* Not started: paragraph "You have not started yet. It takes a while, so start today." The strip shows 0 of 6 and the button reads "Start my matter".
* Almost done (stage 6 reached): paragraph "You are on the last stage. Read it through and submit." The button reads "Finish and submit".
* Already submitted: no email is sent. The job checks again just before sending.
* Extension or moved deadline: the due line uses the new time, since values are read at send time.
* Reminders off in S12: not sent.
* Provisional member: sent as normal. Suspended or revoked member: not sent.
* Matter closed before send time: not sent.

**Behaviour and copy.**
* One reminder per matter. The second, 4 hour reminder is shown in the app as a "Due soon" banner, not by email, to keep the inbox quiet.
* Times are Africa/Johannesburg. "SAST" is shown because this is a deadline and there is room.
* The button goes to the matter at the stage where the member stopped. If the member is signed out, sign in returns to the same place (P16 return path).
* Plain text version: subject line, blank line, "Your matter is due in 2 days.", "Restraint of trade. You have finished 3 of 6 stages. Your draft is saved.", "Due Fri 13 Nov, 17:00 SAST. Late work is accepted and marked late.", blank line, "Continue my matter: https://[APP DOMAIN]/app/matters/[MATTER ID]", blank line, "Turn reminders off in Notifications: https://[APP DOMAIN]/app/notifications. Account safety emails cannot be turned off."
* No marks, no ranking and no comparison with other students appear.
* Dark mode through the colour scheme media query with the tokens in E01.

**Dark theme.** Progress fill brass #C8A56A on track #172130. Button brass with #0B1017 label. Everything else as E01.

**Board notes.** Matches the middle card on the Emails board. Added: start and last stage variants, the SAST label and the late work line. The board's "Your matter is due in 2 days" is a live value, 48 hours rounded in days.

### E03 Feedback ready
* Sent when a marker publishes a mark. Source: Board (Emails, right card). Tags: NT1, NT2, AC6, AC7, MK6.

**Intention.** Tell the student their feedback is ready and bring them back to the app, without showing the mark. The mark, the comments and the model answer stay in the app so they are never left sitting in an inbox or forwarded by accident. Success is a sign in and a read of S10.

**Desktop, 1024 px and wider (mail client, body 640 px).**
1. Wrapper and container as E01. Hidden preheader up to 90 characters: "A marker has reviewed your memo. Sign in to read it." It never contains a number.
2. Header block: eyebrow "Feedback", subject 17 px 600 "Your Week 6 feedback is ready", meta 14 px textMuted "Marks are not shown in email".
3. Body padding 24 32, gap 12. Wordmark "LM Legal" 16 px 700.
4. H2 22 / 1.2 700: "Feedback is waiting for you".
5. Paragraph 15 / 1.55 textSecondary: "A marker has reviewed your memo. Sign in to read your mark, comments and the model answer." The model answer part is dropped from the sentence when its release rule is not yet met: "Sign in to read your mark and comments."
6. Button "Read my feedback": 44 high, padding 0 20, radius 12, primary fill. Link https://[APP DOMAIN]/app/matters/[MATTER ID]/feedback.
7. Small 14 textMuted line: "Your feedback stays in the app, where only you can see it."
8. Footer padding 14 32, 13 px textMuted: "We keep marks in the app so they are not sitting in your inbox." then "Turn feedback emails off in Notifications. Account safety emails cannot be turned off." and company line. The board's requirement tag line ("NT1 NT2 AC6 AC7") is shown on the board only and is not in the sent email.

**Tablet, 768 to 1023 px (body 600 px).**
1. Container 600, wrapper padding 20.
2. Text width 536, paragraph wraps to three lines at most.
3. Button stays 44 high, auto width.
4. Footer wraps.

**Phone, 360 to 767 px (body 360 px, 16 px padding).**
1. Container full width, radius 0, hairline top and bottom.
2. Header padding 16. Body padding 20 16. H2 20.
3. Button full width, 48 high.
4. Footer padding 14 16.
5. At 320 the same, subject may wrap to three lines.

**States.**
* Default: as above, the week number comes from the matter.
* Late submission: nothing changes. The email never says late.
* Model answer not yet released: second clause removed as in item 5.
* Re marked or corrected mark (if an administrator ever reopens a mark): subject "Your Week 6 feedback was updated". The body says "A marker has updated your feedback." No number is shown.
* Feedback emails turned off in S12: not sent, the Notifications page still shows the item.
* Student asked a question and the marker answered: a separate message, not part of the MVP.
* Suspended access: not sent. The person sees nothing new until access is restored.

**Behaviour and copy.**
* Hard rule: no mark, no score, no band, no total, no per criterion figure, no words such as "pass", "fail", "excellent" and no comments from the marker appear in the subject, the preheader, the body, the plain text version or any link parameter. The marker's name is never included either.
* The button signs the member in first if needed, then goes to S10 for the right matter, and focus lands on its H1.
* Plain text version: "Your Week 6 feedback is ready", blank line, "A marker has reviewed your memo. Sign in to read your mark, comments and the model answer.", blank line, "Read my feedback: https://[APP DOMAIN]/app/matters/[MATTER ID]/feedback", blank line, "We keep marks in the app so they are not sitting in your inbox. Turn feedback emails off in Notifications: https://[APP DOMAIN]/app/notifications".
* The send is logged against the notification record so S12 and the email always agree.
* Dark mode through the colour scheme media query with the tokens in E01.

**Dark theme.** As E01: brass button with near black label, raised #111823 container, hairline rgba(236,231,219,0.10).

**Board notes.** Matches the right card on the Emails board. Conflict to flag: the board says the email lets the student read "the model answer" in the same breath, while the model answer timing is an open question (business plan says after submit, boards say after the mark is published). The spec keeps the board wording only when the release rule is met.

### E04 Verify email
* Sent right after registration (P03) and when a member asks for a new link (P05). Source: Derived from the Emails board style and P04 and P05. Tags: AC2, AC3, NT1.

**Intention.** Prove the person owns the address, without drama. The email says what it is for, gives one button and says how long the link lives. Success is a click that lands on P05 and ends on the payment step.

**Desktop, 1024 px and wider (mail client, body 640 px).**
1. Wrapper, container, header block structure as E01. Hidden preheader up to 90 characters: "Confirm your email so we can set up your order. The link works for 24 hours."
2. Header block: eyebrow "Verify email", subject 17 px 600 "Confirm your email address", meta 14 px textMuted "From LM Legal. To name@example.co.za".
3. Body padding 24 32, gap 12: wordmark "LM Legal".
4. H2 22 / 1.2 700: "Confirm your email, [FIRST NAME]".
5. Paragraph 15 / 1.55 textSecondary: "Thanks for joining LM Legal. Confirm that this is your address and we will take you to the next step, which is your order and payment."
6. Button "Confirm my email": 44 high, padding 0 20, radius 12, primary fill. Link https://[APP DOMAIN]/verify/[TOKEN].
7. Small 14 textMuted: "This link works for 24 hours and only once."
8. Fallback paragraph 14 px with the address in Geist Mono 13.
9. Safety line 14 px textSecondary: "If you did not sign up, ignore this email. No account is active until the address is confirmed."
10. Footer padding 14 32, 13 px: "Account safety emails cannot be turned off. Privacy notice: https://[APP DOMAIN]/privacy. [COMPANY NAME], [COMPANY ADDRESS]."

**Tablet, 768 to 1023 px (body 600 px).**
1. Container 600, wrapper padding 20, body 536 text width.
2. Button auto width 44 high. Fallback address wraps. Footer wraps.

**Phone, 360 to 767 px (body 360 px, 16 px padding).**
1. Container full width, radius 0.
2. Header padding 16, body padding 20 16, H2 20 / 1.2.
3. Button full width, 48 high.
4. The long address wraps at any character. Footer padding 14 16.
5. At 320 the same.

**States.**
* Default: first send after registration.
* Resent: the previous link stops working. Eyebrow stays, meta adds "Sent again".
* Already verified person asks again: no email is sent, the page says "This address is already confirmed."
* Expired (after 24 hours) or used: the link opens P05 with "This link has expired" or "This link was already used" and a form for a new link.
* Rate limited: more than 3 sends in an hour are refused on screen with a calm countdown. No email is sent.
* Wrong address typed: the person never sees this email. P04 offers "Use a different email".
* Bounce: logged. P04 shows a gentle hint after a hard bounce.

**Behaviour and copy.**
* Single use token, 24 hours (a setting), stored as a hash, never the token itself.
* The plain text version: "Confirm your email address", blank line, "Thanks for joining LM Legal. Confirm that this is your address and we will take you to the next step, which is your order and payment.", blank line, "Confirm my email: https://[APP DOMAIN]/verify/[TOKEN]", blank line, "This link works for 24 hours and only once. If you did not sign up, ignore this email."
* The email has no marks, prices or banking details.
* Link opens P05, then goes to M01 when the member is signed in.
* Dark mode through the colour scheme media query with the tokens in E01.

**Dark theme.** As E01. The wordmark and H2 use #ECE7DB on #111823 and the button is brass with a near black label.

**Board notes.** No board. Built from the Emails board style. Copy follows P04 and P05. Needs a board only if the group wants a different visual weight for safety emails.

### E05 Password reset
* Sent when someone uses "Forgot password" (P08). Source: Derived from the Emails board style and P08, P09. Tags: AC5, NT1.

**Intention.** Give the person a safe way back in. The email states that the link works for 1 hour, once, and what to do if they did not ask. Success is a click that lands on P09 and a new password set.

**Desktop, 1024 px and wider (mail client, body 640 px).**
1. Wrapper and container as E01. Hidden preheader up to 90 characters: "Use this link within 1 hour to choose a new password."
2. Header block: eyebrow "Password reset", subject 17 px 600 "Reset your LM Legal password", meta 14 px textMuted "Link valid for 1 hour".
3. Body padding 24 32, gap 12: wordmark "LM Legal".
4. H2 22 / 1.2 700: "Choose a new password".
5. Paragraph 15 / 1.55 textSecondary: "We got a request to reset the password for this account. Use the button to choose a new one."
6. Button "Reset my password": 44 high, padding 0 20, radius 12, primary fill, link https://[APP DOMAIN]/reset/[TOKEN].
7. Warning line, 14 px, a 2 px warning left bar (#8A5A00 light, #E3B35A dark), padding 8 12, text colour: "This link works for 1 hour and only once."
8. Fallback paragraph 14 px with the address in Geist Mono 13.
9. Safety paragraph 14 px textSecondary: "If you did not ask for this, ignore this email. Your password stays the same. If you keep getting these, tell us at [SUPPORT EMAIL]."
10. Request details, Small 14 textMuted: "Asked for on Fri 6 Nov, 14:02 from a browser in [CITY OR REGION]." The place is approximate and only shown if known.
11. Footer padding 14 32, 13 px: "Account safety emails cannot be turned off. [COMPANY NAME], [COMPANY ADDRESS]."

**Tablet, 768 to 1023 px (body 600 px).**
1. Container 600, wrapper padding 20, text width 536.
2. Button auto width, 44 high. The warning bar keeps its 2 px edge and full text width.
3. Footer wraps.

**Phone, 360 to 767 px (body 360 px, 16 px padding).**
1. Container full width, radius 0.
2. Header padding 16. Body padding 20 16, H2 20 / 1.2.
3. Button full width, 48 high.
4. Warning line full width, text 15.
5. Footer padding 14 16.
6. At 320 the subject may take three lines, nothing scrolls sideways.

**States.**
* Default: account found.
* Address not registered: no reset email goes to a stranger. P08 shows the same neutral message in both cases ("If that address has an account, we have sent a link."). Optionally a short "You asked to reset a password, but there is no LM Legal account for this address" email is sent, with no link, so a person who mistyped learns why. Off by default.
* Several requests: only the latest link works. Earlier links say "This link has expired" on P09.
* Expired after 1 hour or used: P09 offers a new link.
* Staff account: the same email. After the reset the staff step code is still needed (P07).
* After success: a second, separate notice "Your password was changed" goes out (an account safety email, no link, with "If this was not you, contact [SUPPORT EMAIL] now").
* Rate limited: more than 3 requests in an hour show a calm countdown on P08 and send nothing.

**Behaviour and copy.**
* Token single use, 1 hour (a setting, shown in the email as "1 hour"), stored as a hash. Using the link ends all other sessions after the new password is saved.
* No password and no hint is ever included.
* Plain text version: "Reset your LM Legal password", blank line, "We got a request to reset the password for this account. Use the link to choose a new one.", blank line, "Reset my password: https://[APP DOMAIN]/reset/[TOKEN]", blank line, "This link works for 1 hour and only once. If you did not ask for this, ignore this email. Your password stays the same."
* The wording never says "your account was compromised" and never threatens.
* Dark mode through the colour scheme media query with the tokens in E01.

**Dark theme.** Warning left bar #E3B35A. Button brass with #0B1017 label. Other tokens as E01.

**Board notes.** No board. Built from the Emails board style. The "link valid for 1 hour" figure comes from the assignment and replaces the 24 hour figure that applies to the verify link in E04. The location line and the second "password changed" notice are derived and need a decision from the owner.

### E06 Order created
* Sent when a member creates an order (the first time M01 is opened for a plan). Source: Derived from the Emails board style, M01 and the business plan. Tags: PY2, PY3, NT1.

**Intention.** Give the member everything needed to pay by EFT in one place: the amount, the unique reference and the banking details. It should read like a clear invoice, not a sales message. Success is a correct payment that carries the reference, and a member who knows what to do next.

**Desktop, 1024 px and wider (mail client, body 640 px).**
1. Wrapper and container as E01. Hidden preheader up to 90 characters: "Pay R699.00 by EFT. Use reference LM4K 7F3A 91C2 so we can match it."
2. Header block: eyebrow "Order", subject 17 px 600 "Your LM Legal order and payment details", meta 14 px textMuted "Order a1b2c3d4".
3. Body padding 24 32, gap 12: wordmark "LM Legal".
4. H2 22 / 1.2 700: "Pay by EFT to get started".
5. Paragraph 15 / 1.55: "Thanks, [FIRST NAME]. Here is what you need to pay for your plan. We check every payment by hand."
6. Order summary block: raised fill, 1 px hairline, radius 12, padding 4 16. Rows of 44 minimum height, 1 px hairline top rule (none on the first), label 15 px textSecondary at the left, value 15 px text colour 600 at the right: "Plan" "12 months", "Amount" "R699.00", "Order" "a1b2c3d4". Amount and plan come from settings at the time of the order.
7. Reference well: sunken fill (#E9E1CD light, #172130 dark), radius 12, padding 16, centred. Small 14 textMuted "Your payment reference". Reference in Geist Mono 20 px 600 text colour with 0.04 em tracking: "LM4K 7F3A 91C2". Small 14 under it: "Use this exact reference. If it is missing or different we cannot match your payment."
8. Banking block heading Label 14 px 600 "Pay into this account". Five rows of 44 minimum, label Small 14 textMuted (140 wide), value Geist Mono 14 text colour: "Bank" [BANK NAME], "Account name" [ACCOUNT NAME], "Account number" [ACCOUNT NUMBER], "Branch code" [BRANCH CODE], "Account type" [ACCOUNT TYPE]. Values come from settings.
9. Next step paragraph 15 px: "After you pay, send your proof of payment. Upload it for access straight away while we check, or email it and we activate your account within 24 hours of receiving it."
10. Button "Send my proof of payment": 44 high, padding 0 20, radius 12, primary fill. Link https://[APP DOMAIN]/app/payment/[ORDER ID].
11. Footer padding 14 32, 13 px: "Prices are in South African Rand. Never pay into a different account, and tell us if a message asks you to. Questions: [SUPPORT EMAIL]. [COMPANY NAME], [COMPANY ADDRESS]."

**Tablet, 768 to 1023 px (body 600 px).**
1. Container 600, wrapper padding 20, text width 536.
2. Summary and banking blocks are full width of the text column. Banking labels narrow to 130.
3. The reference stays on one line at 20 px. Button auto width, 44 high.

**Phone, 360 to 767 px (body 360 px, 16 px padding).**
1. Container full width, radius 0.
2. Header padding 16, body padding 20 16, H2 20 / 1.2.
3. Order summary rows stay as label left, value right. Reference well padding 14, reference at 18 px mono so "LM4K 7F3A 91C2" fits on one line at 320 (about 14 characters).
4. Banking rows stack: Small label on its own line, value mono 14 under it, wrapping at any character, row minimum height 64. No sideways scroll.
5. Button full width, 48 high. Footer padding 14 16.
6. The reference and account number are plain text so a long press selects and copies them.

**States.**
* Default: 12 month plan, as above.
* 6 month plan: "Plan" "6 months", "Amount" "R449.00".
* Banking details missing in settings: the email is not sent and the administrator sees an error on A13. Members never get an email with a placeholder.
* Order changed (plan switched before paying): a new email replaces the old one, subject adds "Updated", and the old reference stops matching. The old email is not recalled.
* Order cancelled: no email, M04 style card on screen.
* Already paid: no reminder is sent.
* Resend: from M01 the "Email me these details again" link sends the same email, same reference.

**Behaviour and copy.**
* Money is in South African Rand with two decimals. The amount is a setting, read at the time the order is made, and the email never lists a price elsewhere.
* The reference is shown with spaces for reading. Copying from the app writes "LM4K7F3A91C2". The email says "Use this exact reference" and accepts either spacing in matching.
* Never include a card number, a PIN or a request to reply with banking login details. The email contains only the company's own receiving account.
* Plain text version, in this order: "Your LM Legal order and payment details", blank line, "Plan: 12 months", "Amount: R699.00", "Reference: LM4K 7F3A 91C2", blank line, "Pay into this account", "Bank: [BANK NAME]", "Account name: [ACCOUNT NAME]", "Account number: [ACCOUNT NUMBER]", "Branch code: [BRANCH CODE]", "Account type: [ACCOUNT TYPE]", blank line, "Use this exact reference. If it is missing or different we cannot match your payment.", blank line, "Send my proof of payment: https://[APP DOMAIN]/app/payment/[ORDER ID]".
* No marks and no study content.
* Dark mode through the colour scheme media query with the tokens in E01.

**Dark theme.** Reference well #172130 on container #111823, reference text #ECE7DB. Banking values #ECE7DB, labels #8E8B80. Brass button with #0B1017 label.

**Board notes.** No board. Built from M01's instruction card and the Emails board style. The plan prices R699.00 and R449.00 are illustrative and read from settings. Needs a board for the reference well and banking rows in email.

### E07 Proof uploaded
* Sent after a member uploads proof of payment (M01 to M02). Source: Derived from the Emails board style and M02. Tags: PY4, PY5, SB4, NT1.

**Intention.** Confirm that the proof arrived and be honest that the access is provisional. The member is in already, so the tone is warm and clear: you can start, and we are still checking. Success is a member who understands the access could be withdrawn if the payment does not arrive.

**Desktop, 1024 px and wider (mail client, body 640 px).**
1. Wrapper and container as E01. Hidden preheader up to 90 characters: "You have access now. It is provisional until we confirm your payment."
2. Header block: eyebrow "Proof received", subject 17 px 600 "We have your proof of payment", meta 14 px textMuted "Access is provisional until we verify".
3. Body padding 24 32, gap 12: wordmark "LM Legal".
4. H2 22 / 1.2 700: "Thank you. You have access now".
5. Provisional notice: a bordered block, 1 px warning border (#8A5A00 light, #E3B35A dark), radius 12, raised fill, padding 14 16, text 14 px text colour with a bold warning lead: "Provisional access. We are checking your payment. We may withdraw access if the payment is not received or the document is not valid." This sentence is the same in the app banner.
5a. A small text label "Provisional" before the lead is included so the notice is understood without colour.
6. Paragraph 15 / 1.55 textSecondary: "We are verifying your payment. We will email you when it is confirmed, or if we need anything from you."
7. Receipt block as E06 item 6, rows "Reference" "LM4K 7F3A 91C2" (Geist Mono), "Amount" "R699.00", "Plan" "12 months", "Uploaded" "Fri 6 Nov, 14:02", "File" "proof.pdf".
8. Button "Go to my dashboard": 44 high, padding 0 20, radius 12, primary fill, link https://[APP DOMAIN]/app.
9. Footer padding 14 32, 13 px: "If the details above look wrong, reply to this email or write to [SUPPORT EMAIL]. [COMPANY NAME], [COMPANY ADDRESS]."

**Tablet, 768 to 1023 px (body 600 px).**
1. Container 600, wrapper padding 20, text width 536.
2. Notice and receipt blocks full width of the text column. Button auto width.

**Phone, 360 to 767 px (body 360 px, 16 px padding).**
1. Container full width, radius 0.
2. Header padding 16, body padding 20 16, H2 20 / 1.2.
3. Notice padding 14 and text 14 wrapping to five lines at 360.
4. Receipt rows stay label left and value right; the file name wraps and is middle truncated to 28 characters.
5. Button full width, 48 high. Footer padding 14 16.
6. At 320 the notice text wraps to six lines, nothing clips.

**States.**
* Default: upload, access provisional.
* Proof sent again after a rejection: eyebrow "Proof received", subject "We have your new proof", the paragraph adds "Thanks for sending it again."
* Entitlement already active (an administrator verified first): no email. The verified email E09 is sent.
* Upload failed: no email. The app shows the upload error.
* Duplicate within 5 minutes: only one email.
* Suspended before send: no email.

**Behaviour and copy.**
* Sent only after the server has stored the file and created the provisional entitlement. If the file is later rejected as unreadable, E10 follows.
* The file itself is never attached to the email and the file name is shown but its contents are not.
* Plain text version: "We have your proof of payment", blank line, "Thank you. You have access now.", "Provisional access. We are checking your payment. We may withdraw access if the payment is not received or the document is not valid.", blank line, "Reference: LM4K 7F3A 91C2", "Amount: R699.00", "Plan: 12 months", "Uploaded: Fri 6 Nov, 14:02", blank line, "Go to my dashboard: https://[APP DOMAIN]/app".
* The words "provisional" and "may withdraw" always appear, in both HTML and plain text.
* Dark mode through the colour scheme media query with the tokens in E01.

**Dark theme.** Notice border and lead #E3B35A on #111823. Button brass with #0B1017 label.

**Board notes.** No board. Built from M02 and the business plan, which says upload gives immediate provisional access that may be withdrawn. Needs a board for the notice block in email.

### E08 Proof by email expected
* Sent automatically when a member chooses "I will email it" and presses "I will email my proof" on M01. It is the automatic reply the popup (O02) promises. Source: Derived from the Emails board style, M01 and O02. Tags: PY4, PY5, NT1.

**Intention.** Say what to send, where to send it and what the member can expect: activation within 24 hours of receipt. The message must be exact so the proof can be matched. Success is an email with the reference in the subject line that an administrator can match in seconds.

**Desktop, 1024 px and wider (mail client, body 640 px).**
1. Wrapper and container as E01. Hidden preheader up to 90 characters: "Send your proof with reference LM4K 7F3A 91C2. We activate you within 24 hours."
2. Header block: eyebrow "Proof by email", subject 17 px 600 "Send your proof of payment by email", meta 14 px textMuted "Activation within 24 hours of receipt".
3. Body padding 24 32, gap 12: wordmark "LM Legal".
4. H2 22 / 1.2 700: "We will activate your account within 24 hours".
5. Paragraph 15 / 1.55 textSecondary: "Once we receive your proof of payment we check it and switch your account on, usually well within 24 hours. We will email you the moment it is done."
6. Checklist, 15 px text colour, 4 rows each with a 16 px tick icon drawn as a text character in a circle so it renders without images, gap 8: "Send your proof to [PROOF EMAIL ADDRESS].", "Attach your proof of payment as a PDF, PNG or JPG.", "Put your reference in the subject line: LM4K 7F3A 91C2.", "Send it from the address you registered with, if you can."
7. Button "Open my email app" is a mailto link: 44 high, padding 0 20, radius 12, primary fill, link mailto:[PROOF EMAIL ADDRESS] with the subject prefilled as "LM4K 7F3A 91C2". It is the only mailto in the email and the address is also written in text.
8. Secondary text link 15 px underlined: "See my order" https://[APP DOMAIN]/app/payment/[ORDER ID]/pending.
9. Small 14 textMuted: "No access is switched on until we receive and check your proof. Access you get this way is not provisional, it starts when we activate you."
10. Footer padding 14 32, 13 px: "This is an automatic reply. Your proof goes to a different address, written above. [COMPANY NAME], [COMPANY ADDRESS]."

**Tablet, 768 to 1023 px (body 600 px).**
1. Container 600, wrapper padding 20, text width 536.
2. Checklist rows may wrap to two lines. Button auto width and the text link beside it, 20 apart, or under it if it does not fit.

**Phone, 360 to 767 px (body 360 px, 16 px padding).**
1. Container full width, radius 0.
2. Header padding 16, body padding 20 16, H2 20 / 1.2.
3. Checklist rows wrap, each row at least 44 high.
4. Button "Open my email app" full width, 48 high. The "See my order" link is a full width secondary text row, 44 high, centred.
5. Footer padding 14 16.
6. At 320 the same, the address wraps at any character.

**States.**
* Default: as above.
* Order already has a proof: no email, M03 shows the state.
* Proof email arrives: a different message, an internal notification for administrators in A11. The member gets E09 when verified.
* Proof email not received after 24 hours: M03 shows the "Taking longer than usual" banner. A manual nudge goes out only from support.
* Member changed to upload instead: E07 follows and this email is out of date. Its link still opens M01 with the order state correct.
* Mailbox full or bounced: logged, M03 shows the instructions again.

**Behaviour and copy.**
* The 24 hour promise matches the popup O02 word for word where it can: "We will activate your account within 24 hours of receiving your proof."
* The reference in the subject line is a request, not a rule: an administrator can still match by amount and name, and the order reference is also accepted.
* Plain text version: "Send your proof of payment by email", blank line, "We will activate your account within 24 hours of receiving your proof.", blank line, "1 Send it to [PROOF EMAIL ADDRESS].", "2 Attach your proof of payment as a PDF, PNG or JPG.", "3 Put your reference in the subject line: LM4K 7F3A 91C2.", blank line, "See my order: https://[APP DOMAIN]/app/payment/[ORDER ID]/pending".
* The email never states a day or time that is shorter than the promise and never says "guaranteed".
* Dark mode through the colour scheme media query with the tokens in E01.

**Dark theme.** Tick circles use a brass outline #C8A56A. Button brass with #0B1017 label. Other tokens as E01.

**Board notes.** No board. Built from the business plan (popup and automatic email, activation within 24 hours of receipt) and M01. The mailto button is a derived choice and needs a board decision.

### E09 Payment verified
* Sent when an administrator verifies a payment (A12). Source: Derived from the Emails board style and M03. Tags: PY6, PY7, AD5, NT1.

**Intention.** Good news, plainly said. The payment is confirmed, access is active, and the member sees the dates their weekly tasks run. Success is a member who stops worrying and opens the dashboard.

**Desktop, 1024 px and wider (mail client, body 640 px).**
1. Wrapper and container as E01. Hidden preheader up to 90 characters: "Your payment is confirmed and your access is active."
2. Header block: eyebrow "Payment verified", subject 17 px 600 "Your payment is confirmed", meta 14 px textMuted "Reference LM4K 7F3A 91C2".
3. Body padding 24 32, gap 12: wordmark "LM Legal".
4. Success mark: a 56 circle in a table cell with a 1.5 px success border (#1F6B4A light, #6CCBA0 dark) and a tick character, centred or at the start. Optional, since some clients block shapes: the next line carries the meaning.
5. H2 22 / 1.2 700: "You are all set".
6. Paragraph 15 / 1.55: "We have checked your payment and it is confirmed. Your access is now active, so it is no longer provisional."  The second sentence appears only when the member had provisional access. For email proof members it reads "Your account is now active."
7. Receipt block as E06 item 6: "Plan" "12 months", "Amount" "R699.00", "Practical tasks run" "Mon 9 Nov 2026 to Sun 8 Nov 2027" (the real start and end dates, South African time), "Reference" "LM4K 7F3A 91C2".
8. Paragraph 15: "You will get a new matter every week for that period. After it ends you keep the rest of the platform, and we will tell you before then."
9. Button "Go to my dashboard": 44 high, padding 0 20, radius 12, primary fill, link https://[APP DOMAIN]/app.
10. Footer padding 14 32, 13 px: "This is your payment record. Keep it for your files. Questions: [SUPPORT EMAIL]. [COMPANY NAME], [COMPANY ADDRESS]."

**Tablet, 768 to 1023 px (body 600 px).**
1. Container 600, wrapper padding 20, text width 536.
2. Receipt block full width. Button auto width, 44 high.

**Phone, 360 to 767 px (body 360 px, 16 px padding).**
1. Container full width, radius 0.
2. Header padding 16, body padding 20 16, H2 20 / 1.2.
3. Success circle 48 at the start. Receipt rows: the date range row stacks (label above, value below) so the dates never clip.
4. Button full width, 48 high. Footer padding 14 16.
5. At 320 the same.

**States.**
* Default: provisional access confirmed.
* Email proof members: first sentence "Your account is now active."
* Renewal: subject "Your renewal is confirmed", and the dates row shows the new period.
* Payment verified with a different amount (administrator accepted it): the amount row shows the amount received. Any note is not included.
* Entitlement already active: still sent once.
* Email off: payments are an account email and cannot be turned off.
* Resend: not offered.

**Behaviour and copy.**
* Sent only after the verified status is stored and both entitlements, PLATFORM_ACCESS and PRACTICAL_TASKS, are active.
* The dates come from the entitlement, not the payment date, in South African time.
* The mark and any feedback never appear. No mention of other members.
* Plain text version: "Your payment is confirmed", blank line, "You are all set. We have checked your payment and it is confirmed.", blank line, "Plan: 12 months", "Amount: R699.00", "Practical tasks run: Mon 9 Nov 2026 to Sun 8 Nov 2027", "Reference: LM4K 7F3A 91C2", blank line, "Go to my dashboard: https://[APP DOMAIN]/app".
* Dark mode through the colour scheme media query with the tokens in E01.

**Dark theme.** Success circle border and tick #6CCBA0. Receipt block hairline rgba(236,231,219,0.10). Button brass with #0B1017 label.

**Board notes.** No board. Built from M03 and the Emails board style. The date range example is illustrative. Needs a board for the success mark in email.

### E10 Payment not verified or access withdrawn
* Sent when an administrator rejects a proof, or withdraws or suspends access after provisional access. Source: Derived from the Emails board style and M04. Tags: PY4, PY6, AD5, NT1.

**Intention.** Say plainly what happened, give the reason in the administrator's own words, and show one way forward. The member should not feel accused. Success is a new proof sent or a message to support.

**Desktop, 1024 px and wider (mail client, body 640 px).**
1. Wrapper and container as E01. Hidden preheader up to 90 characters: "We could not verify your payment. Here is why and what to do next."
2. Header block: eyebrow "Needs attention", subject 17 px 600 "We could not verify your payment", meta 14 px textMuted "Reference LM4K 7F3A 91C2".
3. Body padding 24 32, gap 12: wordmark "LM Legal".
4. H2 22 / 1.2 700: "We could not verify your payment".
5. Paragraph 15 / 1.55: "Nothing is lost. Here is what we found and what to do."
6. Reason block: a 2 px hairline bar at the start, padding 4 0 4 14, Body card 16 / 1.5 text colour, the administrator's reason in quotes: "The reference on the document did not match your order. The amount was R449.00 instead of R699.00." Under it Small 14 textMuted: "Checked by our team on Fri 6 Nov, 16:20."
7. Access line (only when access had been given): 15 px with a lock mark, bold lead "Your access has been paused." then "Your submissions and marks are safe."
8. How to resubmit, H3 17 px 600 "How to send it again", then a numbered list, 15 px: "Check the reference is LM4K 7F3A 91C2.", "Check the amount is R699.00.", "Upload a clearer proof, or write to us if you think we made a mistake."
9. Button "Upload new proof": 44 high, padding 0 20, radius 12, primary fill, link https://[APP DOMAIN]/app/payment/[ORDER ID]/issue. Beside it a secondary text link "Contact support" (mailto or https://[APP DOMAIN]/contact with the order reference prefilled), 44 high hit area.
10. Footer padding 14 32, 13 px: "If you have already fixed this, you can ignore this email. [COMPANY NAME], [COMPANY ADDRESS]."

**Tablet, 768 to 1023 px (body 600 px).**
1. Container 600, wrapper padding 20, text width 536.
2. Reason block full width. Button and support link side by side, wrapping if narrow.

**Phone, 360 to 767 px (body 360 px, 16 px padding).**
1. Container full width, radius 0.
2. Header padding 16, body padding 20 16, H2 20 / 1.2.
3. Reason block padding 4 0 4 12, text 15.
4. Numbered list rows at least 44 high.
5. "Upload new proof" full width, 48 high. "Contact support" a second full width secondary row, 44 high.
6. Footer padding 14 16.
7. At 320 the same.

**States.**
* Rejected proof with access never given (email proof): the access line is hidden and the subject stays the same.
* Provisional access withdrawn: subject "Your access has been paused", eyebrow "Access paused", the access line shows, and the reason must be filled in.
* Payment not received (nothing matched after the check period): reason "We have not received a payment for this reference yet." and the button reads "Send proof again".
* Reason missing: the reason block says "We did not leave a note. Please contact us and we will explain." This is a fallback only, since an administrator must write a reason.
* Several rejections: each sends one email. A second in 10 minutes is merged into the first.
* Resolved already: no email.
* Suspended for other reasons (not payment): handled outside this email.

**Behaviour and copy.**
* Tone: no blame words. The words "failed" and "invalid" are not used in the headline. "Rejected" appears only in the status pill in the app, never in this email.
* The reason is plain text from the administrator, escaped and limited to 500 characters. Links in the reason are not made clickable.
* No mark, no other member's details.
* Plain text version: "We could not verify your payment", blank line, "Nothing is lost. Here is what we found and what to do.", blank line, "Why: [REASON]", "Checked by our team on Fri 6 Nov, 16:20.", blank line, "How to send it again: 1 Check the reference is LM4K 7F3A 91C2. 2 Check the amount is R699.00. 3 Upload a clearer proof, or write to us.", blank line, "Upload new proof: https://[APP DOMAIN]/app/payment/[ORDER ID]/issue", "Contact support: https://[APP DOMAIN]/contact".
* Payment emails cannot be turned off.
* Dark mode through the colour scheme media query with the tokens in E01.

**Dark theme.** Eyebrow stays brass #C8A56A. The lock lead uses text colour with the word "paused" in #F08A8A only where it is also marked by the lock mark. Reason bar rgba(236,231,219,0.10). Button brass with #0B1017 label.

**Board notes.** No board. Built from M04 and the business plan (administrator rejects with a reason, member resubmits). Needs a board for the reason block and a decision on whether withdrawn access and rejection are two templates or one.

### E11 Practical tasks ending
* Sent 30 days and 7 days before the PRACTICAL_TASKS entitlement ends. Source: Derived from the Emails board style, S18 and the business plan. Tags: PY7, PY8, NT1.

**Intention.** Tell the member, early and kindly, that their weekly matters finish on a date, that everything else stays, and how to renew. It should be informative, not a sales push. Success is a member who knows the date and either renews or carries on without surprise.

**Desktop, 1024 px and wider (mail client, body 640 px).**
1. Wrapper and container as E01. Hidden preheader up to 90 characters: "Your weekly matters finish on Fri 6 Nov. Your marks and portfolio stay open."
2. Header block: eyebrow "Tasks ending", subject 17 px 600 "Your weekly matters finish in 30 days" (or "in 7 days"), meta 14 px textMuted "Last matter ends Fri 6 Nov".
3. Body padding 24 32, gap 12: wordmark "LM Legal".
4. H2 22 / 1.2 700: "Your weekly matters finish on Fri 6 Nov".
5. Paragraph 15 / 1.55: "Your 12 months of practical tasks end on Fri 6 Nov. After that you keep your marks, feedback, progress and portfolio, but new weekly matters stop until you renew."
6. Summary block as E06 item 6: "Practical tasks end" "Fri 6 Nov 2026", "Matters left" "3" (the number of matters still to be released, a real count), "Days left" "30" (or "7").
7. 7 day version only, a warning left bar (2 px, #8A5A00 light, #E3B35A dark) with 14 px text: "Only 7 days left. Renew before the end date so there is no gap in your weekly matters."
8. Paragraph 15: "Renewal is by EFT, like your first payment. Choose a plan when you are ready."
9. Button "Renew": 44 high, padding 0 20, radius 12, primary fill, link https://[APP DOMAIN]/pricing. Beside it a secondary text link "See my progress", https://[APP DOMAIN]/app/progress, 44 high.
10. Footer padding 14 32, 13 px: "You will not lose anything if you do not renew. Prices are shown on the pricing page. [COMPANY NAME], [COMPANY ADDRESS]."

**Tablet, 768 to 1023 px (body 600 px).**
1. Container 600, wrapper padding 20, text width 536.
2. Summary block full width. Button and link side by side, wrapping if narrow.

**Phone, 360 to 767 px (body 360 px, 16 px padding).**
1. Container full width, radius 0.
2. Header padding 16, body padding 20 16, H2 20 / 1.2.
3. Summary rows label left, value right, 44 minimum.
4. "Renew" full width, 48 high. "See my progress" a full width secondary row, 44 high.
5. Footer padding 14 16.
6. At 320 the same.

**States.**
* 30 day email: as above, no warning bar.
* 7 day email: subject "in 7 days", warning bar shown.
* Renewed already: neither email is sent.
* 6 month plan: the same, the dates and counts follow the entitlement.
* No matters left: "Matters left" row reads "0" and the paragraph adds "Your last matter has already been released."
* Entitlement provisional and unpaid: not sent, E10 rules apply.
* Suspended: not sent.
* Inside 7 days and the 30 day email was missed: only the 7 day email is sent, not both.

**Behaviour and copy.**
* Dates are the entitlement end date in South African time, read at send time. Counts are live at send time.
* The email never states a price, since prices come from settings and appear on the pricing page. A price can be shown only if the line reads "Prices on the pricing page".
* This is an account email tied to payment and cannot be turned off, to avoid silent endings. Flag for the owner to confirm.
* No marks. The progress link goes to the app where marks live.
* Plain text version: "Your weekly matters finish on Fri 6 Nov", blank line, "Your 12 months of practical tasks end on Fri 6 Nov. After that you keep your marks, feedback, progress and portfolio, but new weekly matters stop until you renew.", blank line, "Matters left: 3", "Days left: 30", blank line, "Renew: https://[APP DOMAIN]/pricing", "See my progress: https://[APP DOMAIN]/app/progress".
* Dark mode through the colour scheme media query with the tokens in E01.

**Dark theme.** Warning bar #E3B35A. Button brass with #0B1017 label. Other tokens as E01.

**Board notes.** No board. Built from the business plan rule (12 months of tasks, then platform access stays) and S18. The 30 and 7 day timing comes from the assignment. Tutorship and the career hub are not mentioned in this email, since they are Coming soon only.

### E12 Submission receipt
* Sent when a member submits a matter (S08 to S09). Source: Derived from the Emails board style and S09 (Submitted board). Tags: SB4, ST6, NT1.

**Intention.** A short, exact receipt: what was submitted, when, and that it is safe. The member should feel done. Success is a receipt that proves the submission time, especially near a deadline.

**Desktop, 1024 px and wider (mail client, body 640 px).**
1. Wrapper and container as E01. Hidden preheader up to 90 characters: "Week 7 received Thu 12 Nov, 16:41. Receipt S1042."
2. Header block: eyebrow "Receipt", subject 17 px 600 "We received your Week 7 matter", meta 14 px textMuted "Receipt S1042".
3. Body padding 24 32, gap 12: wordmark "LM Legal".
4. Success mark as E09 item 4 (56 circle, success border, tick).
5. H2 22 / 1.2 700: "Submitted. Nicely done".
6. Paragraph 15 / 1.55: "Restraint of trade. We have your memo and your answers. A marker will review it and you will get an email when your feedback is ready."
7. Receipt block as E06 item 6, rows: "Receipt" "S1042" (Geist Mono), "Matter" "Week 7 Restraint of trade", "Submitted" "Thu 12 Nov, 16:41", "Words" "412", "Status" "On time" or "Late" (text only, with a leading word, not colour alone).
8. Paragraph 14 textSecondary: "Feedback usually arrives within [FEEDBACK TARGET]. Your draft cannot be changed after submitting."
9. Button "See my receipt": 44 high, padding 0 20, radius 12, primary fill, link https://[APP DOMAIN]/app/matters/[MATTER ID]/done.
10. Footer padding 14 32, 13 px: "Keep this email as proof of when you submitted. Your mark is not sent by email. [COMPANY NAME], [COMPANY ADDRESS]."

**Tablet, 768 to 1023 px (body 600 px).**
1. Container 600, wrapper padding 20, text width 536.
2. Receipt block full width. Button auto width, 44 high.

**Phone, 360 to 767 px (body 360 px, 16 px padding).**
1. Container full width, radius 0.
2. Header padding 16, body padding 20 16, H2 20 / 1.2.
3. Success circle 48. Receipt rows label left, value right, the matter title wraps.
4. Button full width, 48 high. Footer padding 14 16.
5. At 320 the same.

**States.**
* Default: on time.
* Late: the "Status" row reads "Late" and the paragraph adds "Late work is accepted and marked late." No penalty wording.
* Resubmitted by an administrator (reopened): subject "We received your Week 7 matter again", receipt number unchanged.
* Receipts off: payments and account emails cannot be turned off, but this one is a receipt for work and can be turned off in S12 under "Receipts". The in app receipt is always kept. Flag for the owner to confirm, since the S12 board lists four toggles that do not include receipts.
* Delayed send (server queue): the "Submitted" time is the true time saved, not the time the email was sent.
* Duplicate: only one email per submission.

**Behaviour and copy.**
* The receipt number is the anonymous submission reference that markers see (for example S1042). It is never a student number.
* Never shows marks, the memo text, or the marker. The word count is shown only as a number.
* Plain text version: "We received your Week 7 matter", blank line, "Submitted. Nicely done.", blank line, "Receipt: S1042", "Matter: Week 7 Restraint of trade", "Submitted: Thu 12 Nov, 16:41", "Words: 412", "Status: On time", blank line, "See my receipt: https://[APP DOMAIN]/app/matters/[MATTER ID]/done", blank line, "Keep this email as proof of when you submitted. Your mark is not sent by email."
* Dark mode through the colour scheme media query with the tokens in E01.

**Dark theme.** Success circle #6CCBA0 border and tick. Receipt block on #111823 with hairline rgba(236,231,219,0.10). Button brass with #0B1017 label.

**Board notes.** No board for the email. The receipt rows follow the Submitted board (receipt reference in Geist Mono, success tick). The word count row and the on time or late row are derived. The feedback target time is a placeholder until the company sets it.

## 17. Overlays and shared states

### O01 Publish mark dialog
* Opens from "Publish mark" on K02 (desktop, tablet drawer) and from "Publish" on K04 (phone). Visible to the marker who claimed the submission. Source: Board (Main, Part 2, "Dialog and toast"). Tags: MK6, MK7, MK8, MA3.

**Intention.** Make a mistaken publish hard. The marker stops for a moment, sees the total, learns what happens next and is told it cannot be undone. Success is a deliberate publish, or a calm return to editing.

**Desktop, 1024 px and wider.**
1. Scrim over the whole page: rgba(11,23,38,0.48) light, rgba(0,0,0,0.60) dark. Clicking the scrim does nothing (it does not close the dialog, to avoid a lost publish or a lost draft).
2. Dialog: centred, 480 wide, maximum height 90 percent of the viewport, raised (#FDFBF7 light, #111823 dark), 1 px hairline, radius 20, padding 28, gap 14, shadow 0 12 px 40 px rgba(0,0,0,0.18). It enters in 240 ms with an ease out and an 8 px rise.
3. Title H3 17 / 1.3 600 text: "Publish this mark?" The dialog is labelled by this title.
4. Body 16 / 1.5 textSecondary: "The student will be told straight away and the model answer unlocks. You cannot edit it after publishing." When the release rule is "after the student submits": "The student will be told straight away. You cannot edit it after publishing."
5. Summary line Small 14 textMuted: "Total 15 / 20, five criteria scored." The total is a live value. Numbers use tabular figures.
6. Optional detail list (not on the board): a sunken block, radius 12, padding 12 14, five rows "Issue identification 3", "Application of law 3", "Procedure and forum 3", "Advice and prospects 3", "Clarity and structure 3" in 14 px with the numbers right aligned. Collapsed by default behind a link "Show scores" (44 high hit area), so the board layout is unchanged when closed.
7. Action row, right aligned, 12 gap: "Keep editing" (secondary, 44 high, padding 0 20, first in focus order, initial focus) then "Publish mark" (primary, 44 high). In dark mode the primary is brass.
8. Working state: "Publish mark" shows an 18 px spinner and the word "Working" at the same width. "Keep editing" is disabled. The dialog cannot close by Escape while working.
9. The page behind is inert (not focusable, hidden from the reading order).

**Tablet, 768 to 1023 px.**
1. The dialog is the same 480 wide, centred, over the scrim. The score drawer behind it stays collapsed and inert.
2. Maximum height 90 percent of the viewport. If the details list is open and the content is taller than that, the body scrolls inside the dialog and the action row stays pinned.
3. Opens from the drawer handle button "Publish mark" (44 high).
4. Landscape tablets keep the dialog centred, at least 24 px from every edge.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. A bottom sheet: full width, anchored to the bottom, radius 20 on the top corners, padding 24 plus the bottom safe area, gap 14, upward shadow, enters in 240 ms rising from the edge. A 4 by 36 grab bar at the top is decorative, and the sheet is not draggable to close.
2. Title H3 "Publish this mark?" 17 px. Body 16 px wraps to four lines at 360. Summary line Small.
3. Buttons stacked, full width, 48 high, 12 gap: primary "Publish mark" first, then secondary "Keep editing". Initial focus is on "Keep editing" for external keyboards, while the visual order stays primary first, as 8.10 says.
4. The sheet is at most 80 percent of the height and scrolls inside if the details list is open.
5. At 320 the body wraps to five lines. In landscape (under 500 high) the sheet becomes a centred dialog, 440 wide, with buttons side by side.
6. The sticky bar behind the sheet is covered by the scrim.

**States.**
* Default: open, nothing pressed.
* Working: spinner, "Working", both buttons disabled.
* Success: dialog closes, toast "Mark published. S1039 is now with the student." (O04), page read only with a success pill "Published".
* Error: dialog closes and an error banner appears on the page, "Not saved. We could not publish. Your scores are kept. Reference a1b2c3d4." The marker can try again.
* Conflict (submission reassigned): the dialog closes and the banner reads "This submission was moved to another marker. Your draft is kept."
* Not available: when fewer than five criteria are scored the button that opens the dialog is disabled, so this dialog is never shown incomplete.
* Offline: the dialog cannot be opened while offline. The offline banner shows.
* Rate limited: "Too many requests. Try again in 20 seconds." with the countdown on the primary button.

**Behaviour and copy.**
* Focus is trapped. Escape closes (when not working) and focus returns to "Publish mark" on the page. Tab cycles Keep editing, Publish mark, and the "Show scores" link if present.
* Publishing is sent once, with an idempotency key, so a double click cannot publish twice.
* The student is told by an in app notification and by E03, with no mark in the email.
* Announced as a dialog with the title and the body as its description. After a successful publish a polite announcement says "Mark published."
* Student names never appear here.

**Dark theme.** Dialog raised #111823 with hairline rgba(236,231,219,0.10) and the only shadow on the page. "Publish mark" is brass #C8A56A with #0B1017 label. Scrim rgba(0,0,0,0.60).

**Board notes.** Matches the "Dialog and toast" block on the Main board of Part 2. The details list and the release rule variants are derived. Conflict to flag: the board says the model answer "unlocks" on publish, while the business plan says the model answer is released after submit. The spec shows the board wording when the release rule is "after the mark is published".

### O02 Proof by email 24 hour popup
* Opens from M01 after "I will email my proof". Visible to the signed in owner of the order. Source: Derived from M01 and the business plan (popup, automatic email, activation within 24 hours of receipt). Tags: PY4, PY5, NT1.

**Intention.** Tell the member exactly what happens next, once, and show them the reference so they can send the proof correctly. It should be reassuring and short. Success is a member who sends the proof with the reference and closes the popup knowing the 24 hour promise.

**Desktop, 1024 px and wider.**
1. Scrim as O01.
2. Dialog: centred, 560 wide, raised, 1 px hairline, radius 20, padding 28, gap 14, shadow 0 12 px 40 px rgba(0,0,0,0.18). Enters in 240 ms. The dialog is labelled by its title.
3. Icon holder at the top, centred or at the start: a 56 circle with a 1 px brass border and a 24 px clock icon in brass, stroke 1.6.
4. Title H3 17 / 1.3 600: "We will activate your account within 24 hours".
5. Body 16 / 1.5 textSecondary: "Once we receive your proof of payment we check it and activate your account, usually well within 24 hours."
6. List with 16 px tick icons, 15 px text colour, 8 px gap: "We have sent you an email with these details.", "Please send your proof to [PROOF EMAIL ADDRESS].", "Put your reference in the subject line."
7. Reference well: sunken fill, radius 12, padding 12 16, reference "LM4K 7F3A 91C2" in Geist Mono 500 16 text colour, with a Copy small secondary (44 high, 88 wide) at the right. The Copy writes "LM4K7F3A91C2" and the label swaps to "Copied" with a tick for 2 seconds.
8. Small 14 textMuted: "You can close this and come back at any time."
9. Action row, right aligned: one primary button "Got it", 44 high, initial focus.
10. The dialog appears once per order. Reopening is possible from M03 through the link "Show these steps again".

**Tablet, 768 to 1023 px.**
1. Dialog 560 wide, centred, at least 24 px from every edge. Content as desktop.
2. If the viewport is under 700 high (landscape), the body scrolls inside the dialog and "Got it" stays pinned.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Bottom sheet, full width, radius 20 on the top corners, padding 24 plus the safe area, upward shadow, up to 85 percent of the height.
2. Icon holder 48 circle at the start. Title 17 px wraps to two lines. Body 16 px.
3. The list rows are at least 44 high with a 12 gap. The reference well is full width, with the Copy button under the reference, full width, 44 high.
4. "Got it" full width, 48 high.
5. At 320 the title wraps to three lines and the sheet scrolls inside itself.

**States.**
* Default: as above.
* Copied: Copy button reads "Copied" for 2 seconds, polite announcement "Reference copied".
* Clipboard blocked: the reference is selected and a Small line says "Press and hold to copy."
* Closing: moves the member to M03.
* Offline: the dialog still opens, because the choice was saved before the popup. If saving the choice failed, the dialog does not open and an error banner reads "Not saved. We could not record your choice. Reference a1b2c3d4." with "Try again".
* Email not sent: a Small line "We could not send the email just now. These steps are also on your order page." appears under the list. The 24 hour promise still stands because it relates to receipt of the proof.
* Rate limited: calm countdown on the earlier button, not in the dialog.
* Second visit: not shown again for the same order.

**Behaviour and copy.**
* Focus is trapped. Escape closes and goes to M03. Focus starts on "Got it".
* The popup and E08 say the same thing in the same words: "We will activate your account within 24 hours of receiving your proof."
* No provisional access is granted by this path. The popup never says "you have access now".
* The announcement is "We will activate your account within 24 hours" with the list read in order.
* The reference is shown only to the owner.

**Dark theme.** Dialog raised #111823, hairline rgba(236,231,219,0.10), shadow kept. Clock icon and holder border brass #C8A56A. Reference well sunken #172130. "Got it" brass with #0B1017 label.

**Board notes.** No board. Built from M01 (dialog description) and the business plan. Needs a board for the clock icon holder and the reference well. Width 560 follows 8.10.

### O03 Delete request confirmation
* Opens from "Request deletion" on S16 (delete my account). The same dialog pattern is used for other destructive confirmations: "Delete this block?" (A03), "Reassign S1042 to Thandi Mokoena?" (K03), "Discard changes?" (A04). Source: Board (Main, Part 2, "Delete request" button, and the Security board for the account card), with the Calibration board for the reassign variant. Tags: CP3, AD3, MK10, BL2.

**Intention.** Make a serious choice slow and clear, without scaring or guilt. The person confirms exactly what they asked for and what happens next. Success is an informed request, or a safe step back.

**Desktop, 1024 px and wider.**
1. Scrim as O01. The page behind is inert.
2. Dialog: centred, 480 wide, raised, 1 px hairline, radius 20, padding 28, gap 14, dialog shadow.
3. Title H3 17 / 1.3 600: "Request deletion?"
4. Body 16 / 1.5 textSecondary: "We will start removing your account. Our Information Officer will confirm when it is done, within 30 days."
5. Small 14 textMuted: "Until then your account works as normal. You can cancel the request before we start."
6. Action row right aligned, 12 gap: "Keep my account" (secondary, 44 high, initial focus) then "Request deletion" (destructive, 44 high, transparent, 1 px error border, label error 16 px 600).
7. Working state: the destructive button shows the spinner and "Working", same width.
8. Error state inside the dialog: an error banner (8.9, error, 14 px) above the buttons: "Not requested. Nothing was changed. Try again."
9. Variants of the same frame: "Delete this block?" body "This removes the block from this draft." buttons "Keep it" and "Delete block" (destructive). "Reassign S1042 to Thandi Mokoena?" body "Your saved scores travel with the submission. The change is recorded in the audit log." buttons "Cancel" and "Reassign" (primary, not destructive). "Discard changes?" buttons "Keep editing" and "Discard" (destructive).

**Tablet, 768 to 1023 px.**
1. Same dialog, 480 wide, centred, at least 24 px from the edges.
2. Landscape under 500 high: the body may scroll inside, the action row stays pinned.

**Phone, 360 to 767 px.**
1. Bottom sheet, full width, radius 20 on the top corners, padding 24 plus the bottom safe area, upward shadow.
2. Title 17 px, body 16 px, the Small line 14 px.
3. Buttons stacked, full width, 48 high, 12 gap: the safe choice first ("Keep my account"), then the destructive one ("Request deletion"). The destructive button keeps its outlined error style.
4. At 320 the body wraps to five lines. In landscape the sheet becomes a centred dialog, 440 wide.

**States.**
* Default: closed until the button is pressed.
* Working: spinner on the destructive button. Both buttons are disabled.
* Success: the dialog closes and S16 becomes the "Deletion requested" card. Toast "Deletion requested. Reference D2042."
* Error: banner inside the dialog as in item 8.
* Session too old: the re authenticate sheet (O06) opens before this dialog and asks for the password.
* Offline: the destructive button is disabled and a Small line says "You are offline. Try again when you are back online."
* Rate limited: calm countdown on the destructive button.

**Behaviour and copy.**
* The destructive button never receives initial focus. Enter on the typed confirmation field of S16 does not open the dialog, only the button does.
* Escape and "Keep my account" close it and return focus to "Request deletion" on the page.
* The request goes to the Information Officer. It is not an instant wipe, and the audit log keeps a minimal, non personal record, as the privacy notice says.
* Announced as an alert dialog.

**Dark theme.** Destructive border and label #F08A8A. Dialog raised #111823 with hairline and the shadow. Scrim rgba(0,0,0,0.60).

**Board notes.** The Main board shows a destructive "Delete request" button next to "Confirm". The dialog copy comes from S16, where the Security board gives the card. The reassign variant comes from the Calibration board's "Reassign" button, whose confirmation dialog is derived and needs a board.

### O04 Toasts
* Used across the member, marker and administrator apps for short confirmations. Source: Board (Main, Part 2, toast "Mark published. S1039 is now with the student."), extended with copy per event. Tags: NT1, MK6, TK8, AD3.

**Intention.** Confirm that something worked without interrupting. A toast is a quiet "done". It never carries an error, a warning or a decision, because those need to stay on screen.

**Desktop, 1024 px and wider.**
1. Position: bottom left of the viewport, 24 px from the left and bottom edges, above the page content and below dialogs. A second toast stacks above the first with an 8 px gap. At most 2 are visible, and a third replaces the oldest.
2. Shape: fill primary (#14263F light, #C8A56A dark), label onPrimary (#F7F3EC light, #0B1017 dark), 15 px 500, padding 14 18, radius 14, no shadow, no border, left aligned, maximum width 420, aligned to the start.
3. Optional action at the right of the text, a text link in the same colour, underlined, 44 high hit area: used only for "Undo" where an undo exists. The MVP has no undo, so none is shown.
4. A close icon button 44 by 44 appears only on keyboard focus or hover, at the end.
5. Auto dismiss after 6 seconds, paused on hover and on focus. Entering in 160 ms with a fade and an 8 px rise, leaving with a fade. Reduced motion uses a fade only.
6. Copy per event (all sentences, sentence case, a full stop at the end):
 * Draft saved by hand (K02, A03): "Draft saved at 14:02."
 * Mark published (K02): "Mark published. S1039 is now with the student."
 * Calibration note saved (K03): "Note saved."
 * Reassigned (K03): "S1042 reassigned to Thandi Mokoena."
 * Model answer saved (A05): "Model answer saved."
 * Rubric saved (A04): "Descriptors saved."
 * Task scheduled (A06): "Week 7 scheduled for Mon 9 Nov, 08:00."
 * Task unscheduled (A06): "Week 7 is no longer scheduled."
 * Cohort created (A08): "Pilot cohort 2 created."
 * Invite sent (A09): "Invite sent to name@example.co.za."
 * Invite resent (A09): "Invite sent again."
 * Payment verified (A12): "Payment verified. LM4K 7F3A 91C2 is now active."
 * Payment rejected (A12): "Payment marked as not verified. The member has been emailed."
 * Copy to clipboard (M01, O02): "Reference copied." "Account number copied."
 * Verification email sent (P04, P05): "We sent a new link."
 * Password changed (S14): "Password changed. Other devices were signed out."
 * Preferences saved (S12): "Preferences saved."
 * Question sent (S10): "Question sent. A marker will reply."
 * Data export requested (S15): "Export requested. Reference D2041."
 * Deletion requested (S16, O03): "Deletion requested. Reference D2042."
 * Settings saved (A13): "Settings saved."
7. Where a toast would repeat an on screen change that is already obvious (for example a page that turns to the success card), no toast is shown.

**Tablet, 768 to 1023 px.**
1. Same bottom left position, 24 px from the edges, maximum width 420.
2. If the score drawer (K02) is collapsed, toasts sit above the drawer handle: bottom offset 24 plus the drawer height of 44 (handle only) when it is collapsed, and above the buttons row when expanded.
3. Same timing and copy.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Toasts sit above the bottom tab bar (56 plus the safe area) and above any sticky action bar (72), 16 px from the sides and 12 px above the bar, full width minus 32, left aligned text.
2. Text wraps to two lines at most at 360 with 15 px; longer copy is shortened ("Reassigned to Thandi Mokoena.").
3. Dismiss by swipe sideways or by the 6 second timer. Swipe is not required, since the timer always dismisses.
4. At 320 the toast is 288 wide.
5. In landscape, bottom offset 12 above the bar.

**States.**
* Default: appears after the event, as above.
* Stacked: two events in a row show two toasts.
* Hovered or focused: timer paused.
* Offline: a toast is not used. The offline banner (O05) shows instead.
* Error: never a toast. An error banner with "Not saved." appears (O05).
* Reduced motion: no rise.
* Screen reader: each toast is a polite live region, role status, announced once, and not moved into focus.

**Behaviour and copy.**
* The toast never takes focus and never blocks a control.
* The copy states the result and, where it helps, the thing affected. It does not repeat marks, names of students or payment amounts.
* A toast that names a reference uses Geist Mono for the reference only where the toast is wide enough.

**Dark theme.** Toast fill is brass #C8A56A with #0B1017 label, so it stays visible on #0B1017. No shadow, as in 3.5.

**Board notes.** Matches the toast on the Main board of Part 2. The copy per event is derived from the screens that trigger each toast. The board toast is drawn at start alignment with no close button, which the spec keeps.

### O05 Banners
* Seven banner kinds used on pages: Heads up (info), Saved (success), Due soon (warning), Not saved (error), Provisional access, Offline and Due soon on matter pages. Source: Board (Main, Part 2, "Banners") for the first four, derived for provisional access, offline and due soon placement. Tags: NT1, PY4, ST4.

**Intention.** Tell the person something that stays true for a while, in plain words, with what happened and what to do. Banners are for conditions, toasts are for moments. Success is a person who understands the state of the page without needing to read twice.

**Desktop, 1024 px and wider.**
1. Inline banner (info, success, warning, error): layout per 8.9. Radius 12, 1 px border in the status colour, fill raised, padding 14 16, gap 12, an icon 20 at the start, text 15 / 1.45 (14 in dense forms) in text colour, bold lead in the status colour. Sits inside the page content width with 14 px or 22 px gaps like a block. The Main board draws them at the full content width of its 1000 px frame, 15 px text.
2. Heads up (info, #1F4E79 light, #8FB8E8 dark): "Heads up. Week 7 opens on Monday at 08:00." Dismissible with a 44 by 44 close button at the end. Dismissal is remembered for that notice only.
3. Saved (success, #1F6B4A, #6CCBA0): "Saved. Your draft was saved at 14:02." Disappears after 6 seconds or when the person edits again, not dismissible by button.
4. Due soon (warning, #8A5A00, #E3B35A): "Due soon. 4 hours left to submit." Shown above the matter card when under 24 hours remain. The number updates every minute and announces only at 4 hours, 1 hour and 15 minutes.
5. Not saved (error, #A32A2A, #F08A8A): "Not saved. We could not reach the server. Your text is kept on this device." with a "Try again" small secondary (44 high) at the end. Stays until it works. Error banners carry a reference when the server gave one: "Reference a1b2c3d4."
6. Provisional access (full width, warning): radius 0, no side borders, 1 px warning border top and bottom, raised fill, directly under the top bar on every member screen: "Provisional access. We are checking your payment. We may withdraw access if the payment is not received or the document is not valid." with a "See my order" link. Not dismissible. Text 15 px, padding 12 32.
7. Offline (full width, warning): "You are offline. Your work is kept on this device." with a "Try again" small secondary. Sits under the top bar, above the provisional banner if both show. It clears itself, with the polite announcement "You are back online."
8. Due soon (matter page): as item 4, placed above the stage card, and the dashboard card pill reads "Due in 4 hours".
9. Order when several show: offline, provisional, page level banners. Never more than three at once. A fourth message goes into a single "More notices" link.
10. Icons: info (circle with i), success (circle with tick, stroke 2.2), warning (triangle), error (circle with exclamation). Each is also named in the bold lead so colour is never alone.

**Tablet, 768 to 1023 px.**
1. Inline banners keep the page width (768 minus 48 of padding). Text 15 px, wrapping to two lines.
2. Full width banners keep padding 12 24 and text 15 px, wrapping to two lines.
3. Close and Try again buttons keep 44 high targets, with Try again below the text if the line is too long.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Inline banners: full width minus 32, padding 12 14, icon 20, text 14 px, wrapping to three or four lines.
2. Full width banners: padding 12 16, text 14 px, up to four lines. The provisional banner links to the order with a 44 high text row under the text.
3. Buttons inside banners (Try again) drop under the text, full width, 44 high.
4. Close buttons stay 44 by 44 at the top right.
5. At 320 text wraps to five lines at most. Sticky bars are above banners in the order of the stack, so banners never sit under a sticky bar.

**States.**
* Default: one banner.
* Loading: a banner is not drawn until the data arrives, so there is no flash.
* Success to normal: success banner leaves after 6 seconds.
* Error recovery: error banner changes to "Saved." when the retry works.
* Offline during editing: the offline banner shows and the autosave pill reads "Not saved" with a Retry link.
* Rate limited: a calm banner "Too many requests. Try again in 20 seconds." with a live countdown, status colour warning.
* Provisional access ends: the banner disappears when the entitlement is verified. If the access is withdrawn, the page changes to M04.
* Screen reader: info, success and warning use role status, errors use role alert, and the offline banner uses role status.

**Behaviour and copy.**
* Lead words in bold: "Heads up.", "Saved.", "Due soon.", "Not saved.", "Provisional access.", "You are offline."
* Copy explains the result and what to do next. It does not blame ("We could not reach the server", not "You failed").
* The banner text is never the only place a critical date lives.

**Dark theme.** Banner fill raised #111823, borders and bold leads in the dark status colours: info #8FB8E8, success #6CCBA0, warning #E3B35A, error #F08A8A. Text #ECE7DB.

**Board notes.** Matches the four banners drawn on the Main board of Part 2 (Heads up, Saved, Due soon, Not saved). The provisional, offline and due soon placements are derived from the business plan and section 9.

### O06 Re authenticate sheet (401)
* Appears in place when any request in the app returns 401 because the session ended. Visible to any signed in role. Source: Board (Security, "Session expired" card), adapted into a sheet. Tags: AC4, AC5.

**Intention.** Let the person sign in again without losing their place or their work. It should feel like a pause: "you were signed out for your safety, your work is safe." Success is a sign in that returns to the same screen with the draft intact.

**Desktop, 1024 px and wider.**
1. Scrim over the whole page as O01. The page content behind is inert and visible, so the person sees their work is still there.
2. Sheet: centred dialog form, 480 wide, raised, 1 px hairline, radius 20, padding 28, gap 14, dialog shadow.
3. Eyebrow "Session expired" in brass, Geist Mono 13.
4. Title H2 card 24 / 1.15 700: "You were signed out".
5. Warning banner (8.9, warning, 14 px): bold lead "For your safety." then "You were idle for 30 minutes. Your draft was saved before you left." The idle time comes from the setting. If the draft may not be saved: "Part of your last change may not have been saved. We will show you what we have when you return."
6. Field "Email address": filled and read only, text 16 px, a "Not you?" link opens the full sign in page P06 and discards the sheet.
7. Field "Password": 44 high, show toggle 44 by 44, current password autocomplete, initial focus.
8. Primary button "Sign in and continue", full width, 48 high. Under it a Small line "Forgot your password? Reset it" with the link.
9. Staff members: after the password, the sheet changes to the step code fields (P07: six digit boxes 44 by 52, 8 gaps, "Check code") and then closes.
10. No close button. A signed out session cannot be dismissed. A secondary text link "Sign out instead" (44 high) goes to P06.

**Tablet, 768 to 1023 px.**
1. Same 480 wide centred dialog, at least 24 px from the edges.
2. The code boxes (staff) fit at 44 by 52 with 8 gaps.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Bottom sheet, full width, radius 20 on the top corners, padding 24 plus the safe area, up to 90 percent of the height, scrolls inside, upward shadow. The keyboard pushes the sheet up and the primary button stays visible above it.
2. Eyebrow, title 24 px wraps to two lines at 320, banner text 14 px.
3. Fields full width, 48 high (the 16 px text prevents zoom).
4. "Sign in and continue" full width, 48 high. "Sign out instead" full width, 44 high.
5. Bottom tab bar and sticky bars sit under the scrim and are inert.
6. At 320 the banner wraps to five lines.

**States.**
* Default: email read only, password empty.
* Working: button shows spinner and "Working".
* Wrong password: field error "That does not match. Try again." under the field, 2 px error border and icon, focus stays in the field.
* Rate limited or paused: after too many tries the sheet changes to the P17 message "Sign in paused" with a countdown.
* Offline: warning banner inside the sheet, button disabled. "You are offline. Your work is kept on this device."
* Success: the sheet closes with a 160 ms fade, focus returns to the control that was active, and the failed request is retried once automatically.
* Another device or password change: lead "For your safety." text "You were signed out because your password changed."
* Different account signs in: the app reloads to avoid mixing drafts, after asking "Switch to a different account? Unsaved changes on this device stay here."

**Behaviour and copy.**
* The sheet is announced as an alert dialog. Focus goes to the password field and is trapped. Escape does nothing, since there is no dismiss.
* The draft is kept in the browser and merged with the server copy after sign in, never overwritten silently.
* No credentials are stored in the page. The email stays in memory for the tab only.
* Key copy: "You were signed out", "For your safety. You were idle for 30 minutes. Your draft was saved before you left.", "Sign in and continue".

**Dark theme.** Warning lead and border #E3B35A on #111823. Inputs raised #111823, border #6F7886. "Sign in and continue" is brass #C8A56A with #0B1017 label. Scrim rgba(0,0,0,0.60).

**Board notes.** Matches the Security board's "Session expired" card for content and P16. The sheet form is the in app version P16 refers to. The step code state is derived from P07.

### O07 Account menu and mobile menu sheet
* The account menu opens from the avatar on desktop and tablet and from the initials on phones. The mobile menu sheet is the public header menu on phones (R1). Source: Derived from R1 and R2, with the Account board for the item names. Tags: AC6, AC7, CP3.

**Intention.** Give quick access to account, theme and sign out, and give phone visitors a full menu on public pages. The menu should be short, calm and keyboard friendly. Success is a person finding "Account and data" or "Sign out" in one tap.

**Desktop, 1024 px and wider.**
1. Trigger: avatar circle 36, sunken fill, 1 px hairline, initials 13 px 600. A 44 by 44 hit area. It is a menu button, with the accessible name "Account menu for [NAME]". Focus ring 2 px brass, 2 px offset.
2. Popover: anchored below the avatar, right aligned to the avatar, 8 px gap below the top bar, 240 wide, raised, 1 px hairline, radius 12, shadow 0 12 px 40 px rgba(0,0,0,0.18), padding 8, enters in 160 ms.
3. Header row inside, padding 8 12: name 15 px 600 text and email Small 14 textMuted, truncated with an ellipsis. Not clickable.
4. Rows, each 44 high, radius 8, padding 0 12, 15 px textSecondary, hover secondaryHoverFill: "Account and data" (goes to S13), "Notifications" (S12, member only), "Theme", "Sign out". For markers and administrators, "Account and data" is replaced by "Security" where it applies (A14) and "Theme" and "Sign out" stay.
5. "Theme" row: a label and a small three way segmented control inside the row, "System", "Light", "Dark", each 44 high, 99 radius, the selected one with a 2 px brass border. The choice is remembered per device.
6. A 1 px hairline between "Theme" and "Sign out". "Sign out" has the same style as other rows, text colour weight 600.
7. Escape closes and focus returns to the avatar. Arrow keys move between rows. Home and End jump.

**Tablet, 768 to 1023 px.**
1. Same trigger and popover, 240 wide, anchored right under the avatar, 24 px from the screen edge.
2. Touch rows are 48 high. The theme segmented control rows stay 44 high.
3. On portrait with a keyboard open nothing changes.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Member, marker and administrator areas: tapping the initials in the 56 high top bar (a 44 by 44 target) opens a bottom sheet: full width, radius 20 on the top corners, padding 16 plus the safe area, upward shadow. Header row with name and email, then rows 56 high: "Account and data", "Notifications", "Theme" (with the three way control, each segment 44 high), "Sign out". A "Close" secondary button, 48 high, full width, at the bottom.
4. Public mobile menu sheet (R1): the 44 by 44 menu button at the right of the 56 high header opens a full height sheet (raised, padding 16, top safe area). At the top a header row with the wordmark "LM Legal" and a 44 by 44 close button. Links stacked as 56 high rows with hairline rules: "How it works", "Pricing", "Privacy". Then "Sign in" (secondary, 48 high, full width) and "Join now" (primary, 48 high, full width) with a 12 gap, above the safe area at the bottom of the sheet. A theme switch row, 56 high, "Theme" with the segmented control, "System", "Light", "Dark".
5. When signed in on a public page, the sheet shows "Dashboard" and "Sign out" in place of the two buttons.
6. The sheet locks page scroll behind it. Scrolling inside the sheet works. Focus is trapped. Escape or the close button closes it.
7. At 320 rows keep 56 high and labels never truncate. The segmented control wraps to a vertical list if its segments do not fit.

**States.**
* Default: closed.
* Open: as above.
* Signing out: "Sign out" shows a spinner and "Working", then the page goes to P06 with the toast "You have been signed out." shown on that page.
* Offline: all rows work. "Sign out" still signs out on the device and queues the server step.
* Unread notifications: a 20 circle count badge (warning border, 12 px Geist Mono) appears at the right of the "Notifications" row.
* Provisional access: the header row shows a small pill "Provisional" (warning) under the email.
* Loading: the name and email show two skeleton bars, 12 high, 6 radius, until they arrive.
* Rate limited and error: not applicable.

**Behaviour and copy.**
* Menu role and pattern: menu button with expanded state, items are menu items, the theme control is a radio group. Focus moves to the first item on open.
* The choice of theme is applied immediately and remembered per device. The system setting is the default.
* "Sign out" ends this session only. A second row "Sign out on all devices" is in S13, not here.
* Key copy: "Account and data", "Theme", "Sign out", "Join now".

**Dark theme.** Popover and sheets use raised #111823 with hairline rgba(236,231,219,0.10) and the shadow. The selected theme segment border is brass #C8A56A. "Join now" is brass with #0B1017 label.

**Board notes.** No board. R2 describes the account menu in one line (Account and data, Theme, Sign out) and R1 describes the sheet. Needs a board for the popover and both phone sheets. Part 2 boards do not draw them.

### O08 Loading skeletons per page type
* Used while data loads, on every page type. Source: Board (Main, Part 2, "Loading" card with three bars), extended per page type. Tags: ST1, MK1, AD1.

**Intention.** Show the shape of what is coming so the page does not jump, and say nothing alarming. A skeleton is quiet and honest. Success is a layout that does not shift by more than a few pixels when the real content arrives.

**Desktop, 1024 px and wider.**
1. Base bar: sunken fill (#E9E1CD light, #172130 dark), height 12, radius 6, no border. Widths vary (90, 75, 60 percent) so it looks like text. A slow 1.4 second shimmer sweeps across (a lighter band moving left to right). Under reduced motion it is a static fill.
2. Skeleton card: raised, 1 px hairline, radius 16, padding keeps the real card's padding (20 on the Main board, 24 elsewhere), three bars at 60, 90 and 75 percent with a 10 gap. Cards keep their real minimum heights.
3. Page types:
 * List or table page (K01, A02, A08, S02): header row 44 with three bars, then 3 rows of 64 (56 for admin tables) each with bars for the main cell and the status pill, hairline rules between rows. The title and filter chips draw as bars (title 34 high at 30 percent width, chips 44 high at 99 radius, 90 wide).
 * Dashboard (S01, A01): H1 bar, then for the member a matter card (title bar, two text bars, 12 progress bar, a 44 high button shape) and two small cards in a row with 20 gap. For the administrator four stat cards with a 40 high number bar and a 12 high label bar, then two list cards.
 * Matter stage (S03 to S08): a 230 wide stage list column of 6 rows of 44 high radius 12, and a main card with a title bar, five text bars, and a 44 high button shape.
 * Review (K02): pill bar, H1 bar, three card skeletons on the left (a text card, a memo card with seven bars, a model answer card) and five cards on the right, each with a row of five 44 by 44 squares of radius 12.
 * Form and payment (P03, M01): header block bars, form card with five field shapes (6 px label bar, 44 high input shape of radius 12), and the sticky summary card on the right with three row bars.
 * Detail with receipt (M03, M04, S09): header pill bar, H1 bar, card with a 56 circle and a timeline of 5 rows.
 * Feedback (S10): score card with a 64 high number bar and two text bars, then five criterion rows with an 8 high bar at the right.
 * Builder (A03): palette of seven 44 high shapes with a dashed border, three block cards, inspector card.
 * Chart (S11): a sunken plate 160 high with six bars of different heights and a caption bar.
4. Buttons never skeleton. They show the "Working" state only when pressed. Where a primary button would be shown before the data arrives, it is a 44 high sunken shape, 120 wide.
5. Timing: no skeleton for the first 150 ms, so quick loads do not flash. Minimum display time 300 ms once shown.
6. The top bar and bottom tab bar are never skeletons. They load first with real content.

**Tablet, 768 to 1023 px.**
1. Same skeletons with the tablet structure: stat cards two by two, stage list as a horizontal strip of six 44 high chips, review page with a collapsed drawer handle (44 high bar) at the bottom.
2. Tables keep the header row shape and row heights.
3. Builder shows an "Add block" button shape (44 high, 140 wide) instead of the palette.

**Phone, 360 to 767 px (board frame 390 by 844).**
1. Top bar and bottom tab bar are real. The content area scrolls normally.
2. Rows become card skeletons: raised, hairline, radius 16, padding 16, three bars and a 48 high full width button shape, 12 between cards.
3. Dashboard: H1 bar (26 high), matter card skeleton, then stacked cards. Stats in a two column grid with 10 gap.
4. Matter: stage header bar (44 high) then the card, then a sticky bar shape (72 high, disabled).
5. Review: skeleton cards stacked and the sticky bar disabled.
6. At 320 the same structures with full width bars.

**States.**
* Default: skeleton on first load.
* Partial: when part of a page is ready, that card renders and the others stay skeleton. One slow card never blocks the rest.
* Long wait: after 10 seconds a Small line appears under the skeleton, "Still loading. This is taking longer than usual." and after 30 seconds an error card with "Try again" and a reference (the standard error state).
* Offline: the offline banner shows, and skeletons turn into the last known content if it exists, otherwise an error card.
* Error: the skeleton is replaced by the standard error card with the reference.
* Empty: the skeleton is replaced by the page's empty state, never by a blank area.
* Reduced motion: static fill, no shimmer.

**Behaviour and copy.**
* The container carries aria busy true and a visually hidden polite message "Loading". The skeleton shapes are hidden from screen readers.
* Skeletons are not focusable and do not trap focus. Focus goes to the H1 once the page is ready.
* No text in skeletons except the visually hidden "Loading".
* Contrast of skeleton shapes is decorative and does not need 3 to 1, but they stay visible against raised and canvas surfaces.

**Dark theme.** Bars use sunken #172130 on raised #111823 and on canvas #0B1017. The shimmer band is rgba(236,231,219,0.06). Card hairlines rgba(236,231,219,0.10).

**Board notes.** Matches the "Loading" card on the Main board of Part 2 (a raised card with three bars). The per page type shapes are derived from each screen's layout and need a board. The 150 ms and 300 ms timings are derived from section 9.

## 18. Design gaps: what still needs a board

The two Design canvases cover desktop frames (1000 px wide) and a few phone frames (390 by 844). Everything below was derived from those boards using the tokens and components in sections 3 to 9. Before the build phase that uses each screen, draw a board for it and check this document against the board.

| Gap | Screens | What the board must settle |
| --- | --- | --- |
| Paid public sign up and pricing | P02, P03, P05, P07, P09 | Plan cards, the degree and school fields, the summary bar on phones, the verify result states |
| Payment and proof | M01, M02, M03, M04 | The reference well, the copy rows, the two option cards, the dropzone and file row states, the provisional access banner, the 24 hour timeline |
| Lapsed tasks | S18 | The notice card, the Coming soon cards for later phases |
| Administrator payments | A11, A12, A13, A15 | The queue table, the slide over detail panel, the proof viewer, the settings page, the data requests list |
| Support pages | P12, P13 | Cookie note, contact form |
| Emails | E04 to E12 | Nine new templates in the style of E01 to E03 |
| Overlays | O02, O07 | The 24 hour popup and the account and mobile menus |
| Tablet | Every screen | No board exists for 768 to 1023. The rules in section 6 and the tablet sections of each screen are derived and should be checked on real tablets |
| Wide desktop | Every screen | Content is capped at 1120 inner width above 1600. Not drawn |
| Phone landscape | Every screen | Rules in section 6 are derived |
| Fifth admin tab | R4 | Payments is added as a fifth bottom tab on phones. The board has four |
| Dark theme for new screens | All derived screens | Dark values follow the tokens but were not drawn for the derived screens |

### Where this document differs from the boards, on purpose

* The landing page and the sign up screens follow the business plan (public paid sign up) instead of the boards' invite only wording.
* The admin navigation adds Payments.
* The member shell is limited to the payment screens until an entitlement exists.
* Marks never appear in emails, as on the Emails board.

## 19. Open questions that change the screens

* Model answer timing: the business plan releases the model answer after the student submits. The boards release it after the mark is published. The Feedback screen, the marker review model answer panel and the model answer editor all depend on this.
* Marking cost: at the plan prices, marking every submission by hand costs more than the 12 month plan brings in at 10 minutes a review. If only some tasks are marked, the Feedback screen needs a "not marked this week" state.
* Prices and VAT: whether R699.00 and R449.00 are final, and whether they include VAT. The pricing and payment screens show a VAT line only when the setting exists.
* Refunds and cancellation: the wording shown before payment and in the terms.
* Proof file retention period and the Information Officer details used in the privacy notice.
* Support response time and the proof email address, shown on the payment screens.
* Whether pilot members pay. This decides whether the pilot uses the payment screens at all.
* Whether markers may see student names after publishing.
* Bank details and the reference format.

## 20. Handover notes for the build

* Colours live in one token file with light and dark values, exactly as in section 3. No screen hard codes a hex value.
* All prices, banking details, the proof email address and terms versions are read from settings.
* Build the shared components in section 8 once, with every state, then assemble screens from the recipes in section 7.
* Every screen ships with its loading, empty, error and success states, a keyboard pass, a screen reader pass, a 200 percent zoom pass and a check at 320, 390, 768, 1024, 1280 and 1600 widths.
* Package versions and the font loading plan are decided at install time from the registry, not from this document.
