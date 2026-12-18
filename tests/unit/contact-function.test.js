import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = (path) => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8');

test('contact has no backend email function/API keys', () => {
  assert.equal(existsSync(new URL('../../functions/api/contact.js', import.meta.url)), false);
  assert.doesNotMatch(
    read('src/components/sections/Contact.jsx'),
    /turnstile|resend|\/api\/contact/i,
  );
});

test('contact builds mailto/wa.me at runtime (no static literals)', () => {
  const html = read('src/config/index.template.html');
  assert.doesNotMatch(html, /mailto:|wa\.me\//i);
  const hook = read('src/hooks/useContactLinks.js');
  assert.match(hook, /mailto:/);
  assert.match(hook, /wa\.me\//);
});
