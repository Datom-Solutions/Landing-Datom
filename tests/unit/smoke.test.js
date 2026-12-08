import assert from 'node:assert/strict';
import { test } from 'node:test';

import { readFileSync } from 'node:fs';

test('site has an entry point and a build script', () => {
  const pkg = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8'));
  assert.equal(typeof pkg.scripts.build, 'string');
  assert.ok(readFileSync(new URL('../../index.html', import.meta.url), 'utf8').includes('root'));
});
