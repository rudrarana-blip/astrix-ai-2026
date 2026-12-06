// POST /api/demo  – saves a "Book a free demo" request in the database
const { addRequest } = require('./_db');

const clean = (v, max) => String(v ?? '').trim().slice(0, max);

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  body = body || {};

  const request = {
    id: Date.now().toString(36),
    name: clean(body.name, 100),
    role: clean(body.role, 40),
    contact: clean(body.contact, 120),
    message: clean(body.message, 1000),
    createdAt: new Date().toISOString(),
  };

  if (!request.name || !request.contact) {
    return res.status(400).json({ error: 'Name and phone/email are required' });
  }

  try {
    await addRequest(request);
    return res.status(201).json({ ok: true, id: request.id });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
};
