# Code Structure

## Build System
- **Type**: npm (no install step needed; no dependencies declared).
- **Configuration**: `package.json` — `main: src/server.js`; scripts `start` = `node src/server.js`, `test` = `node --test`.

## Key Classes/Modules

```mermaid
flowchart LR
    server["src/server.js"] --> store["src/store.js"]
    test["src/store.test.js"] --> store
```

### Existing Files Inventory
- `src/server.js` - HTTP server, routing, JSON body parsing, request validation, response helper; exports the server.
- `src/store.js` - in-memory invoice store (`create`, `get`, `all`).
- `src/store.test.js` - one `node:test` unit test for `store.create` total calculation.
- `package.json` - npm manifest and scripts.
- `README.md` - three-line description of the endpoints.
- `.gitignore` - ignores `node_modules/` and `.DS_Store`.
- `.aire-version`, `CLAUDE.md`, `.claude/`, `aire-workflow/` - AIRE framework files (not application code).
- `spec/context-project/existing-knowledge/` - human-curated context folder for the AIRE workflow (not application source; contents are curated by people and never auto-populated).

## Design Patterns
### Module-level singleton state
- **Location**: `src/store.js` (`invoices`, `nextId`).
- **Purpose**: simplest possible persistence for a demo.
- **Implementation**: `require` caches the module, so all callers share one array.

### Export-server-for-test
- **Location**: `src/server.js` last two lines.
- **Purpose**: allow importing the server without listening.
- **Implementation**: `listen` only when `require.main === module`; `module.exports = server`.

## Critical Dependencies
None. Only Node built-ins (`http`, `node:test`, `node:assert`) are used.
