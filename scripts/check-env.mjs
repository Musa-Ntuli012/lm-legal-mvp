#!/usr/bin/env node
/**
 * Keeps .env.example, the server code and the Worker container forwarding in
 * sync. Run with: npm run check:env
 *
 * It fails when:
 *  - the server or the Worker reads a variable that .env.example does not list
 *  - .env.example lists a variable that nothing reads any more
 *  - a variable the API container needs at run time is missing from
 *    CONTAINER_ENV in worker/index.ts, which would silently leave it unset
 */

import {readdir, readFile} from 'node:fs/promises';
import {join, resolve} from 'node:path';

/** Variables the API container must never receive, with the reason. */
const NOT_FOR_CONTAINER = new Map([
  ['NODE_ENV', 'worker/index.ts sets production itself'],
  ['API_PORT', 'worker/index.ts sets 3001 to match defaultPort'],
  ['PAYMENT_PROOF_DIR', 'local filesystem fallback only'],
  ['CLAMD_HOST', 'production scans go through MALWARE_SCAN_URL'],
  ['CLAMD_PORT', 'production scans go through MALWARE_SCAN_URL'],
  ['BOOTSTRAP_OWNER_NAME', 'single use script, run from a trusted machine'],
  ['BOOTSTRAP_OWNER_EMAIL', 'single use script, run from a trusted machine'],
  ['BOOTSTRAP_OWNER_PASSWORD', 'single use script, run from a trusted machine'],
  ['SEED_DEMO_DATA', 'development data seeding only'],
  ['ENABLE_DEV_MEMBERSHIP_SIMULATION', 'development interface work only'],
  ['ALLOW_REMOTE_TEST_DATABASE', 'test harness only']
]);

async function sourceFiles(directory) {
  const entries = await readdir(directory, {withFileTypes: true});
  const files = [];
  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules') continue;
      files.push(...(await sourceFiles(path)));
      continue;
    }
    if (!entry.name.endsWith('.ts')) continue;
    files.push(path);
  }
  return files;
}

const files = [...(await sourceFiles('server')), ...(await sourceFiles('worker'))];
const readNames = new Map();
for (const file of files) {
  const source = await readFile(file, 'utf8');
  for (const match of source.matchAll(/process\.env\.([A-Z0-9_]+)/g)) {
    if (!readNames.has(match[1])) readNames.set(match[1], file);
  }
  for (const match of source.matchAll(/process\.env\[["']([A-Z0-9_]+)["']\]/g)) {
    if (!readNames.has(match[1])) readNames.set(match[1], file);
  }
}

const exampleSource = await readFile('.env.example', 'utf8');
const exampleNames = new Map();
const duplicates = [];
for (const line of exampleSource.split(/\r?\n/)) {
  const match = /^\s*([A-Z0-9_]+)\s*=/.exec(line);
  if (!match) continue;
  if (exampleNames.has(match[1])) duplicates.push(match[1]);
  exampleNames.set(match[1], true);
}

const workerSource = await readFile('worker/index.ts', 'utf8');
const containerBlock = /const CONTAINER_ENV = \[([\s\S]*?)\] as const;/.exec(workerSource);
if (!containerBlock) {
  console.error('Could not find CONTAINER_ENV in worker/index.ts');
  process.exit(1);
}
const containerNames = new Set([...containerBlock[1].matchAll(/'([A-Z0-9_]+)'/g)].map(m => m[1]));

const problems = [];

for (const [name, file] of readNames) {
  if (!exampleNames.has(name)) problems.push(`${name} is read in ${file} but missing from .env.example`);
}
for (const name of exampleNames.keys()) {
  if (!readNames.has(name)) problems.push(`${name} is in .env.example but nothing reads it`);
}
for (const name of duplicates) problems.push(`${name} appears more than once in .env.example`);
for (const [name, file] of readNames) {
  if (containerNames.has(name)) continue;
  if (NOT_FOR_CONTAINER.has(name)) continue;
  problems.push(`${name} is read in ${file} but is not in CONTAINER_ENV in worker/index.ts`);
}
for (const name of containerNames) {
  if (!readNames.has(name)) problems.push(`CONTAINER_ENV forwards ${name} but nothing reads it`);
}

if (problems.length) {
  console.error('Environment documentation is out of sync:');
  for (const problem of problems) console.error(`- ${problem}`);
  process.exit(1);
}

console.log(
  `Environment documentation is in sync: ${exampleNames.size} variables documented, ` +
    `${containerNames.size} forwarded to the API container, ` +
    `${NOT_FOR_CONTAINER.size} intentionally container local.`
);

if (process.argv.includes('--list')) {
  for (const name of [...exampleNames.keys()].sort()) {
    const where = NOT_FOR_CONTAINER.has(name)
      ? 'not in container'
      : containerNames.has(name)
        ? 'forwarded to container'
        : 'worker only';
    console.log(`${name.padEnd(32)} ${where}`);
  }
}

resolve('.');
