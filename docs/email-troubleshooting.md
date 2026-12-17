# Email troubleshooting

The API never sends mail directly. It writes a row to the `email_outbox` table, and a separate worker process delivers that row over SMTP. Anything that stops the worker, blocks the database, or rejects the credentials stops delivery, even when the API keeps returning success.

## Five things that must all be true

1. The API wrote a row into `email_outbox` in the same database the worker reads.
2. The worker process is running and connected.
3. The SMTP credentials are accepted by the provider.
4. The sender address is verified with the provider.
5. The recipient address is accepted, not bounced or blocked.

## Start with the doctor

```sh
npm run email:doctor
```

It prints, without exposing secrets:

* which email settings are present or missing
* whether `EMAIL_TOKEN_ENCRYPTION_KEY` has the correct 64 hex character form
* outbox counts by status for the last 14 days
* how many messages are queued and when the next one is due
* the ten most recent rows with template, status, attempts, and stored error code
* failed rows grouped by template and error code
* a live SMTP connection and authentication test

Then test delivery outside the queue:

```sh
npm run email:doctor -- --send you@example.com
```

If this test message arrives, SMTP and the sender address are fine, so the fault is in the worker or the queue. If it does not arrive, the fault is in the SMTP account, the port, or the provider.

To retry everything that failed, or that stalled mid delivery:

```sh
npm run email:doctor -- --requeue
```

The worker must be running for the requeued rows to be delivered.

## Reading the result

### No outbox rows at all

The API wrote to a different database, or the action never queued mail. Compare `DATABASE_URL` in the API terminal and in the doctor. A row only appears when a flow actually queues mail, for example registration, a password reset, an invite, a released mark, or a submission receipt.

### Rows stay PENDING

The worker is not running, or it is running against another database. Start it in its own terminal:

```sh
npm run dev:email
```

Confirm the startup line prints `LM Legal email worker started.` followed by the transport summary. If the process exits immediately, the message names the missing setting.

### Rows stay SENDING

A worker claimed a message and stopped before finishing. Restart the worker. It automatically returns rows stuck in `SENDING` for more than ten minutes to `PENDING`. The doctor also reports these rows.

### Rows become FAILED

Each attempt records a short machine code, never the provider message or any secret. The worker console prints the fuller SMTP detail for that attempt only.

* `EAUTH`, usually with SMTP response `535`. The provider rejected the username or password. Use the provider SMTP key as `SMTP_PASSWORD`, not the mailbox password.
* `EENVELOPE`, usually with SMTP response `550`, `553`, or `554`. The sender or recipient was refused. The address in `EMAIL_FROM` must be added and verified as a sender with the provider. Free mailbox domains are often refused.
* `EENVELOPE` caused by a bad `EMAIL_TOKEN_ENCRYPTION_KEY`. The payload cannot be decrypted, so confirm the key is unchanged and is 64 hex characters.
* `EAUTH` with SMTP response `525` and the text `Unauthorized IP address`. The credentials are fine; the provider is refusing this machine. Brevo keeps an allow list under Transactional email, Settings, Security, Authorized IPs. Add the current public IP, or switch the restriction off while developing. A home or mobile connection often changes public IP, so an allow list can start blocking again after a reconnection.
* `ECONNECTION`, `ESOCKET`, or `ETIMEDOUT`. The connection failed. Confirm outbound port 587 is allowed, or use port 465 with `SMTP_SECURE=true`.
* `ENOTFOUND` or `EDNS`. The host name did not resolve. Check `SMTP_HOST`.
* Older rows show `Error` because earlier builds stored only the error name. They carry no useful detail, so rely on a fresh attempt and the doctor output.

Five attempts are allowed for normal mail, three for staff invites. After that the row becomes `FAILED` and is not retried automatically. Use `--requeue` once the cause is fixed.

### Rows fail with a name such as `staff_invite_base_url_must_be_https`

Templates refuse to build links on an insecure origin. Before this was relaxed, every invite, verification, reset, order, receipt, reminder, and feedback email failed on a local `http` address while the SMTP account was perfectly healthy. The database can now show the exact reason in `last_error`, for example `staff_invite_base_url_must_be_https` or `order_created_payload_incomplete`.

Loopback origins on `localhost`, `127.0.0.1`, and `::1` are allowed over `http` when `NODE_ENV` is not `production`. Anything else must be `https`, and production still refuses an `http` public URL. If a template rejects your links, check `PUBLIC_APP_URL` first.

### Rows become CANCELLED

This is intentional. Each template rechecks its own preconditions before sending, so stale mail is dropped instead of delivered. Examples: the feedback was withdrawn, the order moved on, the member is no longer active, or the email preference was turned off. A cancelled row is not a failure.

## Reminders need a scheduler

Task reminder and practical ending emails are only queued when something calls the protected cron endpoints with `CRON_SECRET`:

```text
GET /api/cron/task-reminders
GET /api/cron/audit-integrity
```

Locally nothing calls these, so reminder email will never appear. Configure an external scheduler for each environment that needs them.

## Worker resilience

Earlier builds stopped the worker completely when a single delivery iteration raised an error, for example a dropped database connection while a serverless database wakes up. The worker now logs the failure, waits with a capped backoff from 2 seconds up to 60 seconds, and keeps polling. Successful sends and failed attempts are logged with the template name and outbox id, never with message content.

If the worker still stops, the log line explains why. Send that line, together with the doctor output, when asking for help.

## What not to do

* Do not disable TLS, relax the sender check, or switch the email provider in a hurry to make a test pass.
* Do not edit rows in `email_outbox` by hand in production. Use the doctor, which only changes status and attempt counters.
* Do not print `SMTP_PASSWORD` or `EMAIL_TOKEN_ENCRYPTION_KEY` into a terminal, ticket, or chat.

## Related documents

* [Deployment guide](deployment.md)
* [Local install troubleshooting](local-install-troubleshooting.md)
