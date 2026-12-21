#!/usr/bin/env node
/**
 * Pushes the Cloudflare configuration from .env.cloudflare to Cloudflare.
 *
 *   npm run cloudflare:push              prints the plan, changes nothing
 *   npm run cloudflare:push -- --apply   pushes the SECRET lines as Worker secrets
 *
 * Lines marked # SECRET become Worker secrets with `wrangler secret put`. Lines
 * marked # VAR are compared with the "vars" block of wrangler.jsonc and are
 * never pushed, because they belong in that committed file.
 *
 * Secret values are never printed, only their length. A value starting with
 * REPLACE_ME counts as unfinished and is skipped.
 */

import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';

/** The names that must be # SECRET. Everything else in the container is # VAR. */
const SECRET_NAMES = new Set([
  'DATABASE_URL',
  'SUPABASE_SERVICE_ROLE_KEY',
  'SESSION_SECRET',
  'CRON_SECRET',
  'MALWARE_SCAN_TOKEN',
  'EMAIL_TOKEN_ENCRYPTION_KEY',
  'MFA_SECRET_ENCRYPTION_KEY',
  'SMTP_USER',
  'SMTP_PASSWORD',
  'BREVO_INBOUND_WEBHOOK_TOKEN',
  'BREVO_EMAIL_EVENTS_TOKEN'
]);

const WRANGLER = ['npx', 'wrangler@4'];
const apply = process.argv.includes('--apply');
const problems = [];

function readLines(path) {
  try {
    return readFileSync(path, 'utf8').split(/\r?\n/);
  } catch {
    console.error(`Cannot read ${path}. Copy .env.cloudflare.example to .env.cloudflare and fill it in.`);
    process.exit(1);
  }
}

/** Names the Worker forwards into the container, from worker/index.ts. */
function containerNames() {
  const source = readFileSync('worker/index.ts', 'utf8');
  const block = /const CONTAINER_ENV = \[([\s\S]*?)\] as const;/.exec(source);
  if (!block) {
    console.error('Could not find CONTAINER_ENV in worker/index.ts');
    process.exit(1);
  }
  return new Set([...block[1].matchAll(/'([A-Z0-9_]+)'/g)].map(match => match[1]));
}

/** Reads the "vars" block of wrangler.jsonc as a plain object. */
function wranglerVars() {
  const source = readFileSync('wrangler.jsonc', 'utf8').replace(/^\s*\/\/.*$/gm, '');
  const block = /"vars"\s*:\s*\{([\s\S]*?)\n\s{2}\}/.exec(source);
  if (!block) return {};
  const entries = {};
  for (const match of block[1].matchAll(/"([A-Z0-9_]+)"\s*:\s*"((?:[^"\\]|\\.)*)"/g)) {
    entries[match[1]] = match[2];
  }
  return entries;
}

const entries = new Map();
for (const [index, raw] of readLines('.env.cloudflare').entries()) {
  const line = raw.trim();
  if (!line || line.startsWith('#')) continue;
  const match = /^([A-Z0-9_]+)\s*=(.*?)\s*#\s*(SECRET|VAR)\s*$/.exec(line);
  if (!match) {
    problems.push(`line ${index + 1}: "${line.split('=')[0]}" needs a trailing # SECRET or # VAR marker`);
    continue;
  }
  const [, name, rawValue, kind] = match;
  const value = rawValue.trim().replace(/^(['"])(.*)\1$/, '$2');
  if (entries.has(name)) problems.push(`${name} appears more than once`);
  entries.set(name, {value, kind, line: index + 1});
}

const forwards = containerNames();
for (const name of forwards) {
  if (!entries.has(name)) problems.push(`${name} is forwarded to the container but missing from .env.cloudflare`);
}
for (const [name, entry] of entries) {
  if (!forwards.has(name)) {
    problems.push(`${name} is in .env.cloudflare but the Worker never forwards it`);
    continue;
  }
  const expected = SECRET_NAMES.has(name) ? 'SECRET' : 'VAR';
  if (entry.kind !== expected) {
    problems.push(`${name} is marked ${entry.kind} but it must be ${expected}`);
  }
}

const vars = wranglerVars();
const secrets = [];
const unfilled = [];
const varDrift = [];

for (const [name, entry] of entries) {
  if (entry.value.startsWith('REPLACE_ME')) {
    unfilled.push(name);
    continue;
  }
  if (entry.kind === 'SECRET') {
    secrets.push(name);
    continue;
  }
  const deployed = vars[name];
  if (deployed === undefined) {
    varDrift.push({name, want: entry.value, have: '(missing from wrangler.jsonc vars)'});
  } else if (deployed !== entry.value) {
    varDrift.push({name, want: entry.value, have: deployed});
  }
}

if (problems.length) {
  console.error('The Cloudflare configuration file does not line up with the code:');
  for (const problem of problems) console.error(`- ${problem}`);
  process.exit(1);
}

console.log(`Read .env.cloudflare: ${entries.size} names, ${secrets.length} secrets, ${entries.size - secrets.length - unfilled.length} variables with values.`);

if (secrets.length) {
  console.log(`\nSecrets that will be pushed with wrangler secret put (${secrets.length}):`);
  for (const name of secrets) console.log(`- ${name} (${entries.get(name).value.length} characters)`);
}

if (unfilled.length) {
  console.log(`\nStill unfilled, so they will not be pushed (${unfilled.length}): ${unfilled.join(', ')}`);
}

if (varDrift.length) {
  console.log('\nVariables that differ from the committed wrangler.jsonc "vars" block. Edit that block, do not push these:');
  for (const {name, want, have} of varDrift) console.log(`- ${name}: file has "${want}", wrangler.jsonc has "${have}"`);
} else {
  console.log('\nAll filled variables match the "vars" block of wrangler.jsonc.');
}

if (!apply) {
  console.log(`\nNothing was changed. To push the ${secrets.length} secrets to Cloudflare, run:`);
  console.log('  npm run cloudflare:push -- --apply');
  process.exit(0);
}

console.log(`\nPushing ${secrets.length} Worker secrets with wrangler secret put. Values are not printed.`);
let failed = 0;
for (const name of secrets) {
  const value = entries.get(name).value;
  const result = spawnSync(WRANGLER[0], [WRANGLER[1], 'secret', 'put', name], {
    input: `${value}\n`,
    encoding: 'utf8',
    stdio: ['pipe', 'pipe', 'pipe']
  });
  if (result.status === 0) {
    console.log(`  ${name.padEnd(30)} ok (${value.length} characters)`);
  } else {
    failed += 1;
    const detail = (result.stderr || result.stdout || '').trim().split('\n').slice(-3).join(' ');
    console.log(`  ${name.padEnd(30)} FAILED ${detail}`);
  }
}

if (unfilled.length) {
  console.log(`\nSkipped because they are unfilled: ${unfilled.join(', ')}`);
}
console.log(failed === 0 ? '\nAll required secrets were pushed.' : `\n${failed} secrets failed. Fix the errors above and run again.`);
process.exit(failed === 0 ? 0 : 1);
