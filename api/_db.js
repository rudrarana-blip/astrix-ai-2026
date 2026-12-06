// Small helper to talk to the Upstash Redis database (added from the Vercel Marketplace).
// Vercel sets these environment variables automatically when you connect the database.
const DB_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const DB_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

const KEY = 'astrix:demo_requests';

async function redis(command) {
  if (!DB_URL || !DB_TOKEN) {
    throw new Error('Database is not connected. Add Upstash Redis in Vercel → Storage.');
  }
  const res = await fetch(DB_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${DB_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(command),
  });
  const data = await res.json();
  if (!res.ok || data.error) throw new Error(data.error || 'Database error');
  return data.result;
}

async function addRequest(item) {
  await redis(['LPUSH', KEY, JSON.stringify(item)]);
}

async function listRequests() {
  const rows = (await redis(['LRANGE', KEY, '0', '-1'])) || [];
  return rows.map(r => {
    try { return JSON.parse(r); } catch { return { raw: r }; }
  });
}

module.exports = { addRequest, listRequests };
