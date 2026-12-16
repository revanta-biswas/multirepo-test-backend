# Dependencies

## Internal Dependencies

```mermaid
flowchart LR
    server["src/server.js"] --> store["src/store.js"]
    test["src/store.test.js"] --> store
```

### `src/server.js` depends on `src/store.js`
- **Type**: Runtime
- **Reason**: delegates invoice creation and lookup.

### `src/store.test.js` depends on `src/store.js`
- **Type**: Test
- **Reason**: unit-tests `create`.

## External Dependencies
None. `package.json` declares no `dependencies` or `devDependencies`. Only Node built-ins are used: `http`, `node:test`, `node:assert`.
