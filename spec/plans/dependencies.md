# Dependencies

Verified against code at commit `c16963b` (2026-12-18).

## Internal Dependencies
```mermaid
flowchart LR
    server["src/server.js"] --> store["src/store.js"]
    test["src/store.test.js"] --> store
```

### `src/server.js` depends on `src/store.js`
- **Type**: Runtime
- **Reason**: Creates and reads invoices.

### `src/store.test.js` depends on `src/store.js`
- **Type**: Test
- **Reason**: Exercises `create`.

## External Dependencies
- None. `package.json` has no `dependencies` or `devDependencies`. Only Node built-ins (`http`, `node:test`, `node:assert`) are required.
