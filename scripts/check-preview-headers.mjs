import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const run = (env) => {
  execSync('node scripts/generate-config.mjs', {
    cwd: new URL('..', import.meta.url),
    env: { ...process.env, ...env },
    stdio: 'pipe',
  });
  return readFileSync(new URL('../public/_headers', import.meta.url), 'utf8');
};

const prod = run({ CF_PAGES: '', CF_PAGES_BRANCH: '', SITE_ENV: '' });
const preview = run({ CF_PAGES: '1', CF_PAGES_BRANCH: 'fix/something', SITE_ENV: '' });
const main = run({ CF_PAGES: '1', CF_PAGES_BRANCH: 'main', SITE_ENV: '' });
run({ CF_PAGES: '', CF_PAGES_BRANCH: '', SITE_ENV: '' }); // restore

const has = (s, v) => s.includes('X-Robots-Tag: noindex, nofollow');
if (has(prod)) throw new Error('production build must not get X-Robots-Tag');
if (!has(preview)) throw new Error('preview build must get X-Robots-Tag');
if (has(main)) throw new Error('main/production branch build must not get X-Robots-Tag');
console.log('preview-header check: ok');
