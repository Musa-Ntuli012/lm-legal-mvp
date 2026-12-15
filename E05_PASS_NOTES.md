# E05 Password reset — source-level pass

## Implemented
- Responsive multipart reset email with the exact subject/preheader/body, 1-hour/one-use warning stripe, `/reset/:token` CTA and fallback, safety copy, optional support contact, optional SAST request timestamp, company footer and dark-mode colors.
- Reset token is stored hashed for one hour. New request consumes all previous unused reset tokens for that account; reset consumes tokens, updates the password, revokes sessions and queues a separate password-changed safety notice with support contact and no link.
- Forgot-password endpoint remains neutral for unknown addresses; UI copy is the same for both cases. Requests are limited to 3/hour. Existing UI presents countdown on P08 and offers a new request from an invalid/expired P09 link.
- Staff continue through the existing MFA requirement at sign-in after reset.
- Tests cover the reset email safety copy and the separate no-link password-change notice.

## Validation
- `npm run check`: passed.
- `npm test`: 66/66 passed.
- `npm run build`: passed; existing >500 kB advisory remains; `dist/` removed.
- PostgreSQL integration and rendered browser/email-client visual acceptance were not run. No ZIP was created or updated.

## Configuration note
Set `SUPPORT_EMAIL`, `COMPANY_NAME`, and `COMPANY_ADDRESS` in deployment configuration to render real contact/legal details. Request location is omitted because the application does not currently derive a trustworthy approximate region.
