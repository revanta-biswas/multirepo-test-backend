'use strict';
const http = require('http');
const store = require('./store');

const PORT = process.env.PORT || 4000;

function send(res, status, body) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(body));
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (c) => (data += c));
    req.on('end', () => { try { resolve(JSON.parse(data || '{}')); } catch (e) { reject(e); } });
  });
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') return send(res, 204, {});
  if (req.method === 'GET' && req.url === '/health') return send(res, 200, { status: 'ok' });

  // POST /invoices  body: { customerId: string, lines: [{ description, qty, price }] }
  if (req.method === 'POST' && req.url === '/invoices') {
    let body;
    try { body = await readJson(req); } catch (_) { return send(res, 400, { error: 'invalid json' }); }
    if (!body.customerId || !Array.isArray(body.lines) || body.lines.length === 0) {
      return send(res, 400, { error: 'customerId and at least one line are required' });
    }
    return send(res, 201, store.create(body));
  }

  // GET /invoices/:id
  const m = /^\/invoices\/(\d+)$/.exec(req.url);
  if (req.method === 'GET' && m) {
    const inv = store.get(Number(m[1]));
    return inv ? send(res, 200, inv) : send(res, 404, { error: 'not found' });
  }

  return send(res, 404, { error: 'not found' });
});

if (require.main === module) server.listen(PORT, () => console.log('backend on ' + PORT));
module.exports = server;
