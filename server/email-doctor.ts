import 'dotenv/config';
import nodemailer from 'nodemailer';
import type {Pool} from 'pg';
import {smtpFailureSummary} from './email-worker-policy.js';

/**
 * Email delivery doctor.
 *
 * Reports configuration presence, outbox state, and SMTP reachability without printing
 * secret values. Run with:
 *   npm run email:doctor
 *   npm run email:doctor -- --send you@example.com
 *   npm run email:doctor -- --requeue
 */

const args = process.argv.slice(2);
const sendIndex = args.indexOf('--send');
const sendTo = sendIndex >= 0 ? args[sendIndex + 1] : undefined;
const shouldRequeue = args.includes('--requeue');

const maskEmail = (value: string) => {
  const [local, domain] = String(value).split('@');
  if (!domain) return 'unknown recipient';
  return `${local.slice(0, 1)}***@${domain}`;
};

const stamp = (value: string | Date | null | undefined) => (value ? new Date(value).toISOString() : 'none');

const settings: Array<[string, string | undefined, 'required' | 'optional']> = [
  ['DATABASE_URL', process.env.DATABASE_URL, 'required'],
  ['EMAIL_TOKEN_ENCRYPTION_KEY', process.env.EMAIL_TOKEN_ENCRYPTION_KEY, 'required'],
  ['SMTP_HOST', process.env.SMTP_HOST, 'required'],
  ['SMTP_PORT', process.env.SMTP_PORT, 'required'],
  ['SMTP_SECURE', process.env.SMTP_SECURE, 'required'],
  ['SMTP_USER', process.env.SMTP_USER, 'required'],
  ['SMTP_PASSWORD', process.env.SMTP_PASSWORD, 'required'],
  ['EMAIL_FROM', process.env.EMAIL_FROM, 'required'],
  ['PUBLIC_APP_URL', process.env.PUBLIC_APP_URL, 'required'],
  ['SUPPORT_EMAIL', process.env.SUPPORT_EMAIL, 'required'],
  ['FEEDBACK_TARGET', process.env.FEEDBACK_TARGET, 'optional'],
  ['CRON_SECRET', process.env.CRON_SECRET, 'optional'],
];

console.log('LM Legal email doctor');
console.log('=====================');
console.log('\nConfiguration presence. Values are never printed:');
for (const [key, value, level] of settings) {
  const present = Boolean(value && value.trim());
  const state = present ? 'set' : level === 'required' ? 'MISSING' : 'not set';
  console.log(`  ${key}: ${state}`);
}
const encryptionKey = process.env.EMAIL_TOKEN_ENCRYPTION_KEY || '';
console.log(`  EMAIL_TOKEN_ENCRYPTION_KEY format: ${/^[a-f0-9]{64}$/i.test(encryptionKey) ? '32 byte hex' : 'INVALID, must be 64 hex characters'}`);
console.log(`  SMTP target: ${process.env.SMTP_HOST || 'not configured'}:${process.env.SMTP_PORT || '587'} secure=${process.env.SMTP_SECURE || 'false'} auth=${process.env.SMTP_USER ? 'on' : 'off'}`);
console.log(`  Sender: ${process.env.EMAIL_FROM || 'not configured'}`);

async function checkDatabase() {
  if (!process.env.DATABASE_URL) {
    console.log('\nDatabase checks skipped because DATABASE_URL is not set.');
    return null;
  }
  let pool: Pool;
  try {
    const db = await import('./db.js');
    pool = db.pool;
  } catch (error) {
    console.log('\nDatabase checks skipped:', error instanceof Error ? error.message : 'unknown error');
    return null;
  }
  try {
    console.log('\nOutbox by status in the last 14 days:');
    const byStatus = await pool.query(
      "SELECT status, count(*)::int AS total FROM email_outbox WHERE created_at > now() - interval '14 days' GROUP BY status ORDER BY total DESC",
    );
    if (!byStatus.rowCount) console.log('  No outbox rows in the last 14 days. Either nothing was queued or the API writes to a different database.');
    for (const row of byStatus.rows) console.log(`  ${row.status}: ${row.total}`);

    const pending = await pool.query(
      "SELECT count(*)::int AS pending, min(next_attempt_at) AS due FROM email_outbox WHERE status='PENDING'",
    );
    const stuck = await pool.query(
      "SELECT count(*)::int AS stuck FROM email_outbox WHERE status='SENDING' AND sending_at < now() - interval '10 minutes'",
    );
    console.log('\nQueued work right now:');
    console.log(`  PENDING: ${pending.rows[0].pending}, earliest due ${stamp(pending.rows[0].due)}`);
    console.log(`  SENDING older than 10 minutes: ${stuck.rows[0].stuck}`);
    if (Number(stuck.rows[0].stuck) > 0) console.log('  A stalled SENDING row means a worker claimed a message and stopped before finishing.');

    console.log('\nMost recent 10 outbox rows:');
    const recent = await pool.query(
      'SELECT id, recipient, template, status, attempts, next_attempt_at, sent_at, last_error, created_at FROM email_outbox ORDER BY created_at DESC LIMIT 10',
    );
    if (!recent.rowCount) console.log('  None.');
    for (const row of recent.rows) {
      console.log(`  ${stamp(row.created_at)} ${row.template} to ${maskEmail(row.recipient)}`);
      console.log(`    status=${row.status} attempts=${row.attempts} next=${stamp(row.next_attempt_at)} sent=${stamp(row.sent_at)}`);
      if (row.last_error) console.log(`    last_error=${row.last_error}`);
    }

    console.log('\nFailed rows in the last 14 days:');
    const failures = await pool.query(
      "SELECT template, last_error, count(*)::int AS total FROM email_outbox WHERE status='FAILED' AND created_at > now() - interval '14 days' GROUP BY template, last_error ORDER BY total DESC LIMIT 10",
    );
    if (!failures.rowCount) console.log('  None.');
    for (const row of failures.rows) console.log(`  ${row.template}: ${row.total}, code ${row.last_error || 'none'}`);

    if (shouldRequeue) {
      const reset = await pool.query(
        "UPDATE email_outbox SET status='PENDING', attempts=0, next_attempt_at=now(), sending_at=NULL, last_error='requeued_by_doctor' WHERE status='FAILED' OR (status='SENDING' AND sending_at < now() - interval '10 minutes')",
      );
      console.log(`\nRequeued ${reset.rowCount} outbox row(s). Keep the email worker running so they are delivered.`);
    }
  } catch (error) {
    console.log('\nDatabase check failed:', error instanceof Error ? error.message : 'unknown error');
    console.log('Confirm DATABASE_URL points at the same database the API uses, then run the doctor again.');
  }
  return pool;
}


function reportSmtpFailure(error: unknown) {
  const summary = smtpFailureSummary(error);
  console.log('  FAILED:', error instanceof Error ? error.message : 'unknown error');
  if (summary) console.log(`  SMTP detail: ${summary}`);
  const details = (error && typeof error === 'object' ? error : {}) as {code?: string; responseCode?: number; response?: string};
  const code = String(details.code || '');
  const responseCode = Number(details.responseCode || 0);
  const response = String(details.response || '');
  const hints: string[] = [];
  if (responseCode === 525 || /unauthori[sz]ed ip/i.test(response)) {
    hints.push('The provider refused this machine because of its public IP address. This is an IP allow list, not a wrong password.');
    hints.push('Brevo: open Transactional email, then Settings, then Security, then Authorized IPs. Add the current public IP, or switch the restriction off for development.');
    hints.push('Home and mobile connections usually receive a new public IP over time, so an allow list will block sending again after a reconnection or a router restart.');
  }
  if (code === 'EAUTH' || [530, 534, 535].includes(responseCode)) {
    hints.push('The provider rejected the SMTP username or password. Use the provider SMTP key as SMTP_PASSWORD, not the mailbox password.');
    hints.push('Confirm SMTP_USER matches the account that owns the key, then generate a fresh key and restart the worker.');
  }
  if (code === 'EENVELOPE' || [550, 553, 554].includes(responseCode)) {
    hints.push('The sender or recipient was refused. The from address in EMAIL_FROM must be added and verified as a sender with the provider.');
    hints.push('Free mailbox domains are often refused unless verified. Use a verified sender on the organisation domain where possible.');
  }
  if (code === 'ECONNECTION' || code === 'ETIMEDOUT' || code === 'ESOCKET') {
    hints.push('The connection failed. Confirm outbound port 587 is allowed, or switch to port 465 with SMTP_SECURE=true.');
  }
  if (code === 'ENOTFOUND' || code === 'EDNS') hints.push('The SMTP host name did not resolve. Check SMTP_HOST for a typo.');
  if (/sender/i.test(response) && !hints.some((hint) => hint.startsWith('The sender'))) {
    hints.push('The provider response mentions the sender address. Verify it in the provider sender list before retrying.');
  }
  if (!hints.length) hints.push('Compare this response with the provider dashboard: sender verification, SMTP key status, and account suspension.');
  for (const hint of hints) console.log(`  ${hint}`);
}

const pool = await checkDatabase();

if (process.env.SMTP_HOST && process.env.EMAIL_FROM) {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
    auth: process.env.SMTP_USER ? {user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD} : undefined,
  });
  console.log('\nSMTP connection test:');
  try {
    await transporter.verify();
    console.log('  Connection and authentication succeeded.');
  } catch (error) {
    reportSmtpFailure(error);
  }
  if (sendTo) {
    console.log(`\nDirect test message to ${maskEmail(sendTo)}:`);
    try {
      const info = await transporter.sendMail({
        from: process.env.EMAIL_FROM,
        to: sendTo,
        subject: 'LM Legal email test',
        text: 'This is a direct SMTP test from the LM Legal email doctor. It does not use the outbox or an email template.',
      });
      console.log(`  Accepted by the provider: ${info.accepted?.length ? 'yes' : 'no'}${info.messageId ? `, id ${info.messageId}` : ''}`);
    } catch (error) {
      reportSmtpFailure(error);
    }
  }
} else {
  console.log('\nSMTP connection test skipped because SMTP_HOST or EMAIL_FROM is missing.');
}

if (pool) await pool.end();
