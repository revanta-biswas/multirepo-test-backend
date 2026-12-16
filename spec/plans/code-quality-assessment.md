# Code Quality Assessment

## Test Coverage
- **Overall**: Poor - no coverage tooling configured; coverage not measured.
- **Unit Tests**: 1 test in 1 file (`node --test`: tests 1, pass 1, fail 0). Covers `store.create` total only.
- **Integration Tests**: None. No test exercises `server.js` or any HTTP route.

## Code Quality Indicators
- **Linting**: Not configured (no ESLint/Prettier config or scripts).
- **Code Style**: Consistent (single style across 3 files, 74 lines total by `wc -l src/*.js`).
- **Documentation**: Fair - short `README.md` and inline route comments; response bodies and validation rules are not documented there.

## Technical Debt
- `src/server.js:32` - non-object JSON bodies (e.g. `null`) throw inside the async handler and terminate the process (reproduced by running the server and POSTing `null`).
- `src/server.js:32-34`, `src/store.js:7` - no validation of line field types; bad `qty`/`price` yields `NaN` total, serialised as `null`.
- `src/server.js:19` - request body is accumulated with no size limit.
- `src/server.js:26,29,39` - routes match on raw `req.url`, so query strings cause 404.
- `src/server.js:9-11` - CORS headers omit `Access-Control-Allow-Methods`; origin is `*`.
- `src/store.js` - in-memory only; `all()` is exported but unused in `src/`.
- No authentication, rate limiting or logging beyond the startup message.
- Floating-point arithmetic for money (`qty * price`) with no rounding.

## Patterns and Anti-patterns
- **Good Patterns**: zero dependencies; server exported for testability; clear separation of transport (`server.js`) and storage (`store.js`).
- **Anti-patterns**: unguarded async handler (no try/catch around the body of the request callback); module-level mutable state; `price`/`qty` unvalidated.
