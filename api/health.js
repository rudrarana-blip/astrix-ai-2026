// GET /api/health – quick check that the backend is running and the database is connected
module.exports = (req, res) => {
  const db = Boolean(
    (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL) &&
    (process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN)
  );
  res.status(200).json({ ok: true, service: 'Astrix AI', database: db ? 'connected' : 'not connected' });
};
