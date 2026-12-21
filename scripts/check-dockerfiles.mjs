#!/usr/bin/env node
/**
 * Checks that every COPY and ADD source in a Dockerfile exists relative to that
 * Dockerfile's own directory.
 *
 * Why this matters: wrangler builds an image with the Dockerfile's folder as the
 * build context, so `COPY scanner/clamd.conf` inside scanner/Dockerfile fails on
 * Cloudflare even though it looks right from the repository root. This script
 * caught that failure once; keep it so it cannot happen again.
 *
 * Run with: npm run check:docker
 */

import {readdir, readFile, stat} from 'node:fs/promises';
import {dirname, join, resolve} from 'node:path';

const IGNORED_DIRECTORIES = new Set(['node_modules', 'dist', 'dist-server', '.git', '.wrangler', 'coverage']);

async function findDockerfiles(directory) {
  const found = [];
  for (const entry of await readdir(directory, {withFileTypes: true})) {
    if (entry.isDirectory()) {
      if (IGNORED_DIRECTORIES.has(entry.name)) continue;
      found.push(...(await findDockerfiles(join(directory, entry.name))));
      continue;
    }
    if (/^Dockerfile(\..+)?$/.test(entry.name)) found.push(join(directory, entry.name));
  }
  return found;
}

function parseSources(line) {
  const rest = line.replace(/^(COPY|ADD)\s+/i, '').trim();
  const tokens = [];
  let current = '';
  let quoted = false;
  for (const character of rest) {
    if (character === '"' || character === "'") {
      quoted = !quoted;
      continue;
    }
    if (!quoted && /\s/.test(character)) {
      if (current) tokens.push(current);
      current = '';
      continue;
    }
    current += character;
  }
  if (current) tokens.push(current);
  const values = tokens.filter(token => !token.startsWith('--'));
  if (values.length < 2) return [];
  return values.slice(0, -1);
}

async function exists(path) {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

const dockerfiles = (await findDockerfiles('.')).sort();
if (dockerfiles.length === 0) {
  console.error('No Dockerfiles found');
  process.exit(1);
}

const problems = [];
let checked = 0;

for (const dockerfile of dockerfiles) {
  const context = dirname(dockerfile);
  const lines = (await readFile(dockerfile, 'utf8')).split(/\r?\n/);
  let instruction = '';
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    // Join line continuations.
    instruction = instruction ? `${instruction} ${trimmed}` : trimmed;
    if (instruction.endsWith('\\')) {
      instruction = instruction.slice(0, -1);
      continue;
    }
    const current = instruction;
    instruction = '';
    if (!/^(COPY|ADD)\s/i.test(current)) continue;
    if (/--from=/i.test(current)) continue;
    const sources = parseSources(current);
    for (const source of sources) {
      if (source.startsWith('/') || source.includes('$')) continue;
      checked += 1;
      if (!(await exists(resolve(context, source)))) {
        problems.push(`${dockerfile}: ${source} does not exist relative to the build context ${context === '.' ? 'repository root' : context}`);
      }
    }
  }
}

if (problems.length) {
  console.error('Dockerfile build contexts are broken:');
  for (const problem of problems) console.error(`- ${problem}`);
  process.exit(1);
}

console.log(
  `Dockerfile build contexts resolve: ${dockerfiles.length} Dockerfiles, ${checked} sources, ` +
    'each resolved against its own directory.'
);
for (const dockerfile of dockerfiles) {
  console.log(`  ${dockerfile} (context ${dirname(dockerfile) === '.' ? '.' : dirname(dockerfile)})`);
}
