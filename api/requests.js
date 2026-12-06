// GET /api/requests?key=YOUR_ADMIN_KEY  – shows all saved demo requests (newest first)
// Set ADMIN_KEY in Vercel → Settings → Environment Variables.
const { listRequests } = require('./_db');

module.exports = async (req, res) => {
  const adminKey = process.env.ADMIN_KEY;
  if (!adminKey) {
    return res.status(500).json({ error: 'ADMIN_KEY is not set in Vercel environment variables' });
  }
  if (req.query.key !== adminKey) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  try {
    const list = await listRequests();
    return res.status(200).json({ count: list.length, requests: list });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
};
