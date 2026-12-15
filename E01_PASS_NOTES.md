# E01 Invite — source-level pass

## Implemented
- Student invitation is created from an existing cohort management panel; staff invitations remain available from Members.
- Invite email branches accurately for student, marker, and administrator roles. Student copy includes the practical-work sentence; staff copy explains the staff sign-in second-step code.
- Added direct, token-bearing `/invite/:token` links and token scrubbing from the browser address after the invite screen reads it. Existing `/staff-invite?token=...` links remain accepted for compatibility.
- Invitation lookup communicates invalid, expired, revoked, or already-used states. Resend rotates the one-time token and expiry; revoke marks the active invite unusable and is audited.
- Student acceptance collects study details and Terms/Privacy consent, stores current terms/privacy versions, marks the invited email verified, and attaches the student to the invited cohort. Staff acceptance remains role-appropriate.
- Invite retry loops stop after three delivery attempts; sends are bounded to three invitation sends per invite per 24 hours. A09 displays failed delivery and offers resend/withdraw actions.
- E01 has a dedicated table-based HTML email, inline light styles, light/dark scheme support, hidden preheader, responsive phone sizing, accessible text CTA/fallback URL, and plain-text twin. Sender/recipient, inviter, resend state and URLs are escaped. Email worker supports configured `SUPPORT_EMAIL` reply-to.
- Added route, template, escaping, role-copy and retry-policy tests.

## Validation
- `npm run check`: passed.
- `npm test`: 59/59 passed.
- `npm run build`: passed; existing large-chunk advisory remains.
- No PostgreSQL migration/integration execution or rendered browser/email-client acceptance was run. No ZIP was updated.

## Configuration and scope notes
- Migration `supabase/migrations/202612110009_cohort_student_invitations.sql` must be applied before student invites can be created or accepted.
- Set real `SUPPORT_EMAIL`, `COMPANY_NAME`, and `COMPANY_ADDRESS` deployment values before production email; the sample support address is illustrative, and company identity/address are left blank rather than fabricated.
- Student invitations create a cohort-attached account but do not create a paid membership or grant an entitlement; the existing purchase/access rules remain authoritative.
- E01 relies on the email worker's current generic provider delivery mechanism. No visual claims are made for Outlook/Gmail/mobile mail clients until inspected.
