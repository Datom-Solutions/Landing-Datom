#!/usr/bin/env node
/**
 * Zero-dependency licence gate.
 *
 * Replaces `license-checker-rseidelsohn` so the security workflow does not
 * depend on a large, transitively vulnerable toolchain. Reads the installed
 * dependency tree from package-lock.json, inspects each package's licence,
 * and fails if a copyleft licence that is incompatible with this proprietary
 * site is present.
 *
 * Usage: node scripts/check-licenses.mjs [--strict]
 *   --strict also fails when a package does not declare a licence.
 */
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const strict = process.argv.includes('--strict');

/** Licences we cannot ship in a proprietary product. */
const deniedPattern =
  /^(?:A?GPL-[123]\.0(?:-only|-or-later)?|SSPL-1\.0|BUSL-1\.1|CC-BY-NC(?:-[0-9.]+)?|Commons-Clause|OSL-[23]\.0|RPL-1\.[15]|QPL-1\.0)$/i;

const normalise = (value) => {
  if (!value) return '';
  if (typeof value === 'string') return value.trim();
  if (typeof value === 'object' && typeof value.type === 'string') return value.type.trim();
  return '';
};

/** Evaluate an SPDX expression. `OR` passes if one branch is acceptable. */
const isAllowed = (expression) => {
  const cleaned = expression.replace(/[()]/g, ' ').trim();
  if (!cleaned) return false;

  const orBranches = cleaned.split(/\s+OR\s+/i);
  return orBranches.some((branch) => {
    const andBranches = branch.split(/\s+AND\s+/i);
    return andBranches.every((part) => !deniedPattern.test(part.trim()));
  });
};

const lock = JSON.parse(readFileSync(join(root, 'package-lock.json'), 'utf8'));
const packages = lock.packages ?? {};

const seen = new Set();
const denied = [];
const unknown = [];
let checked = 0;

for (const [key, entry] of Object.entries(packages)) {
  if (!key.startsWith('node_modules/') || entry.link) continue;

  const manifestPath = join(root, key, 'package.json');
  if (!existsSync(manifestPath)) continue;

  let manifest;
  try {
    manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  } catch {
    continue;
  }

  const id = `${manifest.name ?? key}@${manifest.version ?? 'unknown'}`;
  if (seen.has(id)) continue;
  seen.add(id);

  const licence = normalise(manifest.license ?? manifest.licenses);
  checked += 1;

  if (!licence) {
    unknown.push(id);
    continue;
  }

  if (!isAllowed(licence)) {
    denied.push({ id, licence });
  }
}

const unique = (list) => [...new Set(list)].sort();

console.log(`Licence scan: ${checked} packages checked.`);

if (unknown.length) {
  console.warn(`\nPackages without a declared licence (${unknown.length}):`);
  for (const id of unique(unknown)) console.warn(`  - ${id}`);
}

if (denied.length) {
  console.error(`\nDisallowed licences (${denied.length}):`);
  for (const { id, licence } of denied) console.error(`  - ${id}: ${licence}`);
  console.error('\nRemove or replace these dependencies before merging.');
  process.exit(1);
}

if (strict && unknown.length) {
  console.error('\nStrict mode: every dependency must declare a licence.');
  process.exit(1);
}

console.log('No disallowed licences found.');
