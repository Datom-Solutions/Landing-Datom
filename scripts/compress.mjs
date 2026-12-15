/**
 * Precompression step (runs as part of `npm run build`, after prerender).
 *
 * Cloudflare Pages already Brotli/gzip-compresses text responses at the
 * edge, but we also emit explicit `.gz` and `.br` siblings for every
 * text-ish asset in `dist/` so compression is guaranteed by the build
 * itself (audit D67) regardless of origin/edge settings. Binary images
 * and fonts are already compressed and are skipped.
 */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { brotliCompressSync, constants as zlibConstants, gzipSync } from 'node:zlib';
import { join } from 'node:path';

const root = new URL('../', import.meta.url);
const distDir = new URL('dist/', root).pathname;

const COMPRESSIBLE = new Set([
  '.html',
  '.js',
  '.css',
  '.svg',
  '.json',
  '.txt',
  '.xml',
  '.webmanifest',
]);

let count = 0;
let savedBytes = 0;

function walk(dir) {
  // Dirent-based traversal: no separate stat/access check before reading
  // (avoids check-then-use filesystem races on the file paths).
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
      continue;
    }
    if (!entry.isFile()) continue;
    const ext = entry.name.slice(entry.name.lastIndexOf('.')).toLowerCase();
    if (!COMPRESSIBLE.has(ext)) continue;
    const original = readFileSync(full);
    if (original.length === 0) continue;
    const gz = gzipSync(original, { level: 9 });
    const br = brotliCompressSync(original, {
      params: { [zlibConstants.BROTLI_PARAM_QUALITY]: 11 },
    });
    writeFileSync(`${full}.gz`, gz);
    writeFileSync(`${full}.br`, br);
    count += 1;
    savedBytes += original.length - gz.length;
  }
}

walk(distDir);
console.log(`Precompressed ${count} text assets (.gz + .br)`);
