// Wortfänger shared translation server (Cloudflare Worker).
// Holds one Claude API key as a secret (ANTHROPIC_API_KEY) and forwards Wortfänger's own
// requests to Claude, so people can use the app without a key of their own.
// Guards: only Wortfänger's page may call it, only Wortfänger's prompts are accepted,
// the model and answer length are fixed here, and each visitor is rate-limited.

const PROMPT_STARTS = [
  'Read all German text',                  // photo: fast read and translation
  'Split this German text',                // typed text: fast translation
  'You help an English-speaking learner',  // careful translation and dictionary
  'A learner of German',                   // quiz: easily confused words
];
const MAX_TEXT = 20000;        // characters of prompt text
const MAX_IMAGE = 4000000;     // characters of base64 image data (about 3 MB)

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const allowed = String(env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
    const originOk = !allowed.length || allowed.includes(origin);
    const cors = {
      'Access-Control-Allow-Origin': originOk && origin ? origin : (allowed[0] || '*'),
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'content-type',
      'Access-Control-Max-Age': '86400',
      'Vary': 'Origin',
    };
    const fail = (status, type, message) => new Response(
      JSON.stringify({ type: 'error', error: { type, message } }),
      { status, headers: { ...cors, 'content-type': 'application/json' } },
    );

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (request.method !== 'POST') {
      return new Response(env.ANTHROPIC_API_KEY ? 'Wortfänger translation server is running.' : 'Wortfänger translation server is running, but has no API key yet.',
        { headers: { ...cors, 'content-type': 'text/plain; charset=utf-8' } });
    }
    if (!originOk) return fail(403, 'permission_error', 'This server only answers the Wortfänger app.');
    if (!env.ANTHROPIC_API_KEY) return fail(503, 'api_error', 'The translation server has no API key yet.');

    if (env.LIMITER) {
      const { success } = await env.LIMITER.limit({ key: request.headers.get('CF-Connecting-IP') || 'anonymous' });
      if (!success) return fail(429, 'rate_limit_error', 'Too many translations at once. Wait a minute and try again.');
    }

    let body;
    try { body = await request.json(); } catch { return fail(400, 'invalid_request_error', 'Bad request.'); }

    const msg = body && Array.isArray(body.messages) && body.messages.length === 1 ? body.messages[0] : null;
    const content = msg && msg.role === 'user' && Array.isArray(msg.content) ? msg.content : null;
    if (!content || !content.length || content.length > 2) return fail(400, 'invalid_request_error', 'Not a Wortfänger request.');
    const images = content.filter(c => c && c.type === 'image');
    const texts = content.filter(c => c && c.type === 'text');
    if (texts.length !== 1 || images.length > 1 || images.length + texts.length !== content.length) {
      return fail(400, 'invalid_request_error', 'Not a Wortfänger request.');
    }
    const text = String(texts[0].text || '');
    if (text.length > MAX_TEXT || !PROMPT_STARTS.some(p => text.startsWith(p))) {
      return fail(400, 'invalid_request_error', 'Not a Wortfänger request.');
    }
    if (images.length) {
      const src = images[0].source || {};
      if (src.type !== 'base64' || !['image/jpeg', 'image/png'].includes(src.media_type) || String(src.data || '').length > MAX_IMAGE) {
        return fail(400, 'invalid_request_error', 'That photo is too large or in an unsupported format.');
      }
    }

    const careful = body.tier === 'good';
    const model = careful ? (env.MODEL_GOOD || 'claude-haiku-5-5') : (env.MODEL_FAST || 'claude-haiku-5-5');
    const maxTokens = Math.max(256, Math.min(Number(body.max_tokens) || 4000, careful ? 16000 : 4000));

    const upstream = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({ model, max_tokens: maxTokens, stream: true, messages: [{ role: 'user', content }] }),
    });

    // Never pass the account's own error details through; keep the status so the app can react.
    if (!upstream.ok) {
      const type = upstream.status === 429 ? 'rate_limit_error' : upstream.status >= 500 ? 'overloaded_error' : 'api_error';
      return fail(upstream.status === 401 || upstream.status === 403 ? 503 : upstream.status, type,
        upstream.status === 429 ? 'The shared translator is busy. Try again in a minute.' : 'The shared translator is not available right now.');
    }
    const headers = new Headers(cors);
    headers.set('content-type', upstream.headers.get('content-type') || 'text/event-stream');
    headers.set('cache-control', 'no-store');
    return new Response(upstream.body, { status: 200, headers });
  },
};
