# Code Quality Assessment

Verified against code at commit `c16963b` (2026-12-18).

## Test Coverage
- **Overall**: Poor. No coverage tooling configured; only `store.create` total computation is tested.
- **Unit Tests**: `node --test` -> `tests 1, pass 1, fail 0` (run 2026-12-18; command: `node --test`).
- **Integration Tests**: None. The HTTP layer (`src/server.js`) has no tests.

## Code Quality Indicators
- **Linting**: Not configured.
- **Code Style**: Consistent (single-quote, 2-space) across the 3 files.
- **Documentation**: Fair. `README.md` lists 3 endpoints; the POST body shape is documented in a code comment (`src/server.js:28`).
- **CI/CD**: None (no `.github/`).

## Technical Debt
- `src/store.js:7` / `src/server.js:32-35` - line items not validated; non-numeric `qty`/`price` yield `total: null` (probed), negatives accepted.
- `src/server.js:19` - unbounded request body.
- `src/server.js:26,29,39` - routing on raw `req.url` ignores query strings (probed 404).
- `src/server.js:25` - CORS preflight sets no `Access-Control-Allow-Methods`.
- `src/server.js:11` - wildcard CORS origin.
- No authentication; no persistence (data lost on restart); `store.all` is unused.
- `package.json` has no `engines` field.

## Patterns and Anti-patterns
- **Good Patterns**: zero dependencies; server exported for testability with listen guarded by `require.main === module`; money total computed server-side.
- **Anti-patterns**: module-global mutable state; floating-point arithmetic for monetary totals; `store.get` returns the live stored object.
