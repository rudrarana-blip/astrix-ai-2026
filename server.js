// Astrix AI – website backend
// Plain Node.js (no packages needed). Run:  node server.js
// - Serves the website from the "public" folder
// - POST /api/demo      saves a demo request to data/requests.json
// - GET  /api/requests  lists saved requests (needs ?key=ADMIN_KEY)
// - GET  /api/health    simple health check

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const ADMIN_KEY = process.env.ADMIN_KEY || 'astrix-admin-2026'; // change this before going live
const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_FILE = path.join(__dirname, 'data', 'requests.json');

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.ico': 'image/x-icon',
};

// ---------- helpers ----------
function sendJSON(res, status, obj) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(obj));
}

function readRequests() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  } catch {
    return [];
  }
}

function saveRequests(list) {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2));
}

function readBody(req, limit = 10_000) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > limit) {
        reject(new Error('Request too large'));
        req.destroy();
      }
    });
    req.on('end', () => resolve(body));
    req.on('error', reject);
  });
}

const clean = (v, max) => String(v ?? '').trim().slice(0, max);

// ---------- API: save a demo request ----------
async function handleDemo(req, res) {
  let data;
  try {
    data = JSON.parse(await readBody(req));
  } catch {
    return sendJSON(res, 400, { error: 'Invalid data' });
  }

  const request = {
    id: Date.now().toString(36),
    name: clean(data.name, 100),
    role: clean(data.role, 40),
    contact: clean(data.contact, 120),
    message: clean(data.message, 1000),
    createdAt: new Date().toISOString(),
  };

  if (!request.name || !request.contact) {
    return sendJSON(res, 400, { error: 'Name and phone/email are required' });
  }

  const list = readRequests();
  list.push(request);
  saveRequests(list);
  console.log(`New demo request from ${request.name} (${request.role})`);
  sendJSON(res, 201, { ok: true, id: request.id });
}

// ---------- static files ----------
function serveStatic(req, res, urlPath) {
  const filePath = path.normalize(path.join(PUBLIC_DIR, urlPath === '/' ? 'index.html' : urlPath));
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }
  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      return res.end('Not found');
    }
    const type = TYPES[path.extname(filePath).toLowerCase()] || 'application/octet-stream';
    const range = req.headers.range;

    // Range support so the pitch video can be seeked
    if (range && type === 'video/mp4') {
      const [s, e] = range.replace('bytes=', '').split('-');
      const start = parseInt(s, 10);
      const end = e ? parseInt(e, 10) : stat.size - 1;
      res.writeHead(206, {
        'Content-Type': type,
        'Content-Range': `bytes ${start}-${end}/${stat.size}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': end - start + 1,
      });
      return fs.createReadStream(filePath, { start, end }).pipe(res);
    }

    res.writeHead(200, { 'Content-Type': type, 'Content-Length': stat.size });
    fs.createReadStream(filePath).pipe(res);
  });
}

// ---------- router ----------
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === '/api/demo' && req.method === 'POST') return handleDemo(req, res);

  if (url.pathname === '/api/requests' && req.method === 'GET') {
    if (url.searchParams.get('key') !== ADMIN_KEY) return sendJSON(res, 401, { error: 'Unauthorized' });
    return sendJSON(res, 200, readRequests());
  }

  if (url.pathname === '/api/health') return sendJSON(res, 200, { ok: true, service: 'Astrix AI' });

  if (req.method === 'GET') return serveStatic(req, res, decodeURIComponent(url.pathname));

  sendJSON(res, 405, { error: 'Method not allowed' });
});

server.listen(PORT, () => {
  console.log(`Astrix AI website running at http://localhost:${PORT}`);
});
