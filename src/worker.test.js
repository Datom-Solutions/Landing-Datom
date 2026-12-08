import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker from './worker.js';

test('adds Expires from max-age and leaves the body and encoding untouched', async () => {
  const env = {
    ASSETS: {
      async fetch() {
        return new Response('<h1>Hello</h1>', {
          headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'Content-Encoding': 'br',
            'Cache-Control': 'public, max-age=60',
          },
        });
      },
    },
  };

  const response = await worker.fetch(new Request('https://example.com/'), env);

  assert.equal(response.headers.get('Content-Encoding'), 'br');
  assert.equal(response.headers.get('Cache-Control'), 'public, max-age=60');
  assert.ok(response.headers.has('Expires'));
  assert.equal(await response.text(), '<h1>Hello</h1>');
});
