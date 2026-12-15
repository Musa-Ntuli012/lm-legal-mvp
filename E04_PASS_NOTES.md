# E04 Verify email — source-level pass

## Implemented
- Responsive 640px multipart confirmation email with spec copy, name salutation, recipient line, token fallback address, 24-hour/single-use message, safety text, privacy link, account safety footer and light/dark styles.
- Email links to `/verify/:token`; direct route resolves and the auth screen captures/scrubs the token after reading it.
- Registration queue includes recipient and deployment company details.
- New resend endpoint is IP-limited to 3 requests/hour, has a 10-minute resend cooldown, invalidates prior unused verification tokens, and queues a new 24-hour token. Unknown addresses receive the neutral response; confirmed accounts get the specified already-confirmed response.
- Verification endpoint distinguishes missing, expired and consumed links. Check-email and verification screens offer resend with an on-screen cooldown and human-friendly messages; direct recovery path takes email and requests a replacement.

## Validation
- `npm run check`: passed.
- `npm test`: 65/65 passed.
- `npm run build`: passed; existing >500 kB advisory remains; `dist/` removed.
- No PostgreSQL/integration run or browser/mail-client visual acceptance. No ZIP was created or updated.

## Remaining limitation
The canonical spec calls for hard-bounce logging and a P04 hint; provider bounce-webhook ingestion and per-address bounce state are not implemented. Treat this as a source-level pass with a deployment/integration limitation, not end-to-end acceptance. The initial email-token schema includes `created_at`, which the resend cooldown query uses; still run the pending database integration check.
