export default {
  async fetch(request, env) {
    // Drop conditional headers so a stale edge cache entry revalidates to a full 200 and gets replaced.
    // shortcut: loses 304 responses for assets; revisit if bandwidth matters.
    const headers = new Headers(request.headers);
    headers.delete('If-None-Match');
    headers.delete('If-Modified-Since');

    const response = await env.ASSETS.fetch(new Request(request, { headers }));
    const responseHeaders = new Headers(response.headers);

    const cacheControl = responseHeaders.get('Cache-Control') || '';
    const maxAge = cacheControl.match(/(?:^|,)\s*max-age=(\d+)/i);
    if (maxAge && !responseHeaders.has('Expires')) {
      responseHeaders.set('Expires', new Date(Date.now() + Number(maxAge[1]) * 1000).toUTCString());
    }

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: responseHeaders,
    });
  },
};
