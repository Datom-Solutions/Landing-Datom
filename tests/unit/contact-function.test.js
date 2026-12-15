import assert from 'node:assert/strict';
import { test } from 'node:test';
import { onRequestPost, validatePayload } from '../../functions/api/contact.js';

function context(body, env = {}) {
  return {
    request: new Request('https://example.com/api/contact', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    }),
    env,
  };
}

const valid = {
  name: 'Nile Logistics',
  email: 'ops@nile.example',
  need: 'site',
  note: 'UI preview please',
  turnstileToken: 'token',
};

test('validatePayload accepts a clean enquiry and sanitizes control chars', () => {
  const { value, error } = validatePayload({ ...valid, name: '  Nile\u0007 Logistics  ' });
  assert.equal(error, undefined);
  assert.equal(value.name, 'Nile Logistics');
  assert.equal(value.email, 'ops@nile.example');
});

test('validatePayload rejects short names, bad emails and unknown scopes', () => {
  assert.equal(validatePayload({ ...valid, name: 'A' }).error, 'name_too_short');
  assert.equal(validatePayload({ ...valid, email: 'not-an-email' }).error, 'email_invalid');
  assert.equal(validatePayload({ ...valid, need: 'everything' }).error, 'need_invalid');
});

test('honeypot submissions are rejected before any other handling', async () => {
  const res = await onRequestPost(context({ ...valid, website: 'http://spam.example' }));
  assert.equal(res.status, 400);
  assert.equal((await res.json()).code, 'validation');
});

test('invalid JSON bodies are rejected', async () => {
  const res = await onRequestPost(context('{not json'));
  assert.equal(res.status, 400);
  assert.equal((await res.json()).code, 'invalid_json');
});

test('without Turnstile secrets the endpoint reports not-configured (frontend falls back to WhatsApp)', async () => {
  const res = await onRequestPost(context(valid));
  assert.equal(res.status, 503);
  assert.equal((await res.json()).code, 'turnstile_not_configured');
});
