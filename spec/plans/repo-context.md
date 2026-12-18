# Repo Context - EPIC-1

## backend
- Where this epic lands: `src/server.js` (the `POST /invoices` handler, lines 29-36, holds the only validation today: `customerId` and non-empty `lines`); `src/store.js` computes `total` and does no checking (lines 6-11). Source: backend deep dive `code-structure.md`, reference doc `backend.md`.
- Patterns: plain Node `http`, no dependencies; errors are `send(res, 400, { error: '<message>' })`. Keep that.
- Tests: `node --test`; only `src/store.test.js` exists (total only). There is no HTTP-layer test, so validation tests start the exported `server` (`module.exports = server`) on an ephemeral port.
- Fragile: `lines[].qty/price` unchecked gives `total: null`; routing matches the full `req.url`.
