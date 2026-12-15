/**
 * Cloudflare Pages Function — contact form endpoint (`POST /api/contact`).
 *
 * Validates the payload, verifies a Cloudflare Turnstile token
 * server-side, applies a best-effort per-IP rate limit, then forwards
 * the message by email through the configured relay.
 *
 * Required Cloudflare Pages environment variables (never commit values):
 *   TURNSTILE_SECRET_KEY  server-side Turnstile secret
 *   CONTACT_TO_EMAIL      destination inbox (move to a domain address later)
 *   RESEND_API_KEY        email relay API key (Resend API)
 *   CONTACT_FROM_EMAIL    optional sender, e.g. "Datom <hello@yourdomain>"
 *                         (defaults to Resend's onboarding sender for testing)
 *
 * TODO(owner): confirm the email relay. Resend is wired here because it
 * needs only an API key; swap the `sendEmail` fetch for another provider
 * (SES/Postmark/etc.) if preferred — the request/response contract and
 * the frontend stay unchanged. Until the variables above are set in
 * Cloudflare Pages, the endpoint returns 503 and the frontend falls
 * back to the existing WhatsApp brief flow.
 */

const MAX_NAME = 80;
const MAX_EMAIL = 254;
const MAX_NOTE = 1000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_NEEDS = new Set(['site', 'store', 'system', 'unsure']);

// Best-effort in-memory rate limit (per isolate). For hard limits,
// bind a Workers Rate Limiting / KV store and check it here instead.
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 60_000;
const hits = new Map();

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });
}

function sanitize(value, maxLength) {
  return String(value ?? '')
    .replace(/[^\P{C}\n\t]/gu, '')
    .trim()
    .slice(0, maxLength);
}

export function validatePayload(input) {
  const name = sanitize(input?.name, MAX_NAME);
  const email = sanitize(input?.email, MAX_EMAIL).toLowerCase();
  const need = sanitize(input?.need, 20);
  const note = sanitize(input?.note, MAX_NOTE);

  if (name.length < 2) return { error: 'name_too_short' };
  if (!EMAIL_RE.test(email)) return { error: 'email_invalid' };
  if (!ALLOWED_NEEDS.has(need)) return { error: 'need_invalid' };
  return { value: { name, email, need, note } };
}

function rateLimited(request) {
  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  const now = Date.now();
  const windowStart = now - RATE_WINDOW_MS;
  const recent = (hits.get(ip) ?? []).filter((t) => t > windowStart);
  if (recent.length >= RATE_LIMIT) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

async function verifyTurnstile(env, token, remoteIp) {
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      secret: env.TURNSTILE_SECRET_KEY,
      response: token,
      ...(remoteIp ? { remoteip: remoteIp } : {}),
    }),
  });
  if (!res.ok) return false;
  const data = await res.json().catch(() => null);
  return data?.success === true;
}

async function sendEmail(env, { name, email, need, note }) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${env.RESEND_API_KEY}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      from: env.CONTACT_FROM_EMAIL || 'onboarding@resend.dev',
      to: [env.CONTACT_TO_EMAIL],
      reply_to: email,
      subject: `New Datom enquiry (${need}) — ${name}`,
      text: [
        `Name / Company: ${name}`,
        `Reply-to: ${email}`,
        `Requirement: ${need}`,
        '',
        note || '(no additional notes)',
      ].join('\n'),
    }),
  });
  return res.ok;
}

export async function onRequestPost(context) {
  const { request, env } = context;

  let input;
  try {
    input = await request.json();
  } catch {
    return json({ ok: false, code: 'invalid_json' }, 400);
  }

  // Honeypot: humans never fill the hidden "website" field.
  if (typeof input?.website === 'string' && input.website.trim() !== '') {
    return json({ ok: false, code: 'validation' }, 400);
  }

  const { value, error } = validatePayload(input);
  if (error) return json({ ok: false, code: 'validation', field: error }, 400);

  if (rateLimited(request)) {
    return json({ ok: false, code: 'rate_limited' }, 429);
  }

  if (!env.TURNSTILE_SECRET_KEY) {
    return json({ ok: false, code: 'turnstile_not_configured' }, 503);
  }
  const token = sanitize(input?.turnstileToken, 4096);
  if (!token) return json({ ok: false, code: 'turnstile_missing' }, 400);
  const remoteIp = request.headers.get('cf-connecting-ip');
  const verified = await verifyTurnstile(env, token, remoteIp).catch(() => false);
  if (!verified) return json({ ok: false, code: 'turnstile_failed' }, 403);

  if (!env.RESEND_API_KEY || !env.CONTACT_TO_EMAIL) {
    return json({ ok: false, code: 'email_not_configured' }, 503);
  }
  const sent = await sendEmail(env, value).catch(() => false);
  if (!sent) return json({ ok: false, code: 'email_failed' }, 502);

  return json({ ok: true });
}
