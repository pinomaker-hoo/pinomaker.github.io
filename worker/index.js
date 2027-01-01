const postSlugPattern = /^[a-z0-9-]{1,160}$/;
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const dayFormatter = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul', dateStyle: 'short' });
const pageSize = 20;
const maxRequestBytes = 16_384;

function failure(status) {
  return new Response(null, { status });
}

async function readJson(request) {
  const mediaType = request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase();
  if (mediaType !== 'application/json' || !request.body) return null;

  const reader = request.body.getReader();
  const bytes = new Uint8Array(maxRequestBytes);
  let size = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      if (size + value.length > bytes.length) {
        await reader.cancel();
        return null;
      }
      bytes.set(value, size);
      size += value.length;
    }
    return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes.subarray(0, size)));
  } catch {
    return null;
  }
}

async function withinLimit(limiter, request) {
  const key = request.headers.get('CF-Connecting-IP') ?? 'local';
  return (await limiter.limit({ key })).success;
}

async function listMessages(db, search) {
  const thread = search.get('thread') ?? '';
  const cursor = search.get('before');
  const before = cursor === null ? Number.MAX_SAFE_INTEGER : Number(cursor);
  if (thread !== 'guestbook' || !Number.isSafeInteger(before) || before <= 0) return failure(400);

  const { results } = await db.prepare(`
    SELECT id, name, body, created_at AS createdAt
    FROM messages WHERE thread = ? AND id < ? ORDER BY id DESC LIMIT ?
  `).bind(thread, before, pageSize + 1).all();
  const messages = results.slice(0, pageSize);
  const nextCursor = results.length > pageSize ? messages.at(-1).id : null;
  return Response.json({ messages, nextCursor });
}

async function addMessage(request, env) {
  const input = await readJson(request);
  const { thread, requestId } = input ?? {};
  const name = typeof input?.name === 'string' ? input.name.trim() : '';
  const body = typeof input?.body === 'string' ? input.body.trim() : '';
  if (thread !== 'guestbook' ||
      typeof requestId !== 'string' || !uuidPattern.test(requestId) ||
      !name || name.length > 40 || !body || body.length > 2000) {
    return failure(400);
  }
  if (!await withinLimit(env.MESSAGE_LIMIT, request)) return failure(429);

  const [, { results: [message] }] = await env.DB.batch([
    env.DB.prepare(`
      INSERT INTO messages (thread, request_id, name, body, created_at) VALUES (?, ?, ?, ?, ?)
      ON CONFLICT (thread, request_id) DO NOTHING
    `).bind(thread, requestId, name, body, new Date().toISOString()),
    env.DB.prepare(`
      SELECT id, name, body, created_at AS createdAt FROM messages WHERE thread = ? AND request_id = ?
    `).bind(thread, requestId),
  ]);
  return Response.json(message);
}

async function visitCounts(request, env) {
  const day = dayFormatter.format(new Date());
  const counts = env.DB.prepare(`
    SELECT count AS total,
      COALESCE((SELECT count FROM daily_visit_counts WHERE day = ?), 0) AS today
    FROM total_visit_count WHERE id = 1
  `).bind(day);
  if (request.method === 'GET') return Response.json(await counts.first());

  const input = await readJson(request);
  if (typeof input?.browserId !== 'string' || !uuidPattern.test(input.browserId)) return failure(400);
  if (!await withinLimit(env.VISIT_LIMIT, request)) return failure(429);

  const [, { results: [updatedCounts] }] = await env.DB.batch([
    env.DB.prepare(`
      INSERT INTO daily_visitors (day, browser_id) VALUES (?, ?)
      ON CONFLICT (day, browser_id) DO NOTHING
    `).bind(day, input.browserId),
    counts,
  ]);
  return Response.json(updatedCounts);
}

async function postViews(request, env, slug) {
  if (!slug || !postSlugPattern.test(slug)) return failure(400);

  if (request.method === 'GET') {
    const views = await env.DB.prepare('SELECT count FROM post_view_counts WHERE slug = ?').bind(slug).first('count');
    return Response.json({ views: views ?? 0 });
  }

  if (!await withinLimit(env.VIEW_LIMIT, request)) return failure(429);
  const views = await env.DB.prepare(`
    INSERT INTO post_view_counts (slug, count) VALUES (?, 1)
    ON CONFLICT (slug) DO UPDATE SET count = count + 1
    RETURNING count
  `).bind(slug).first('count');
  return Response.json({ views });
}

async function route(request, env, url) {
  if (url.pathname !== '/messages' && url.pathname !== '/visits' && url.pathname !== '/views') return failure(404);
  if (request.method === 'OPTIONS') return failure(204);
  if (request.method !== 'GET' && request.method !== 'POST') return failure(405);
  if (url.pathname === '/visits') return visitCounts(request, env);
  if (url.pathname === '/views') return postViews(request, env, url.searchParams.get('slug'));
  if (request.method === 'POST') return addMessage(request, env);
  return listMessages(env.DB, url.searchParams);
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    const allowed = origin && env.ALLOWED_ORIGINS.split(',').some((value) => value.trim() === origin);
    if (!allowed && (origin || request.method !== 'GET')) return failure(403);

    let response;
    try {
      response = await route(request, env, new URL(request.url));
    } catch (error) {
      console.error('Community API request failed', error);
      response = failure(500);
    }
    response.headers.set('Cache-Control', 'no-store');
    response.headers.set('Vary', 'Origin');
    if (allowed) {
      response.headers.set('Access-Control-Allow-Origin', origin);
      response.headers.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      response.headers.set('Access-Control-Allow-Headers', 'Content-Type');
      response.headers.set('Access-Control-Max-Age', '600');
    }
    return response;
  },

  async scheduled(event, env) {
    const day = dayFormatter.format(new Date(event.scheduledTime));
    await env.DB.prepare('DELETE FROM daily_visitors WHERE day < ?').bind(day).run();
  },
};
