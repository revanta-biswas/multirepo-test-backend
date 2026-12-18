# Code Structure

Verified against code at commit `c16963b` (2026-12-18).

## Build System
- **Type**: npm (no build step, no transpilation, no lockfile, no `node_modules`).
- **Configuration**: `package.json` - `main: src/server.js`; scripts `start` (`node src/server.js`) and `test` (`node --test`).

## Key Classes/Modules
```mermaid
flowchart LR
    server["src/server.js"] --> store["src/store.js"]
    test["src/store.test.js"] --> store
```

### Existing Files Inventory
Measured with `wc -l src/*.js`: 74 lines total across 3 source files.
- `src/server.js` (49 lines) - HTTP server, routing, CORS, JSON parsing, validation. Exports `server`.
- `src/store.js` (16 lines) - in-memory invoice store; exports `create`, `get`, `all`.
- `src/store.test.js` (9 lines) - `node:test` unit test for total computation.
- `package.json`, `README.md`, `.gitignore` (`node_modules/`, `.DS_Store`), `.gitattributes`.

AIRE tooling (`aire-workflow/`, `.claude/`, `CLAUDE.md`, `.aire-version`) is framework content, not application source. `spec/context-project/existing-knowledge/` is a human-curated context folder (currently empty) used as opt-in context for the AIRE workflow - not application source.

## Design Patterns
### Module-level singleton state
- **Location**: `src/store.js:3-4`
- **Purpose**: Simple in-memory persistence.
- **Implementation**: `invoices` array and `nextId` counter at module scope; shared by every importer.

### Exportable server / run-if-main
- **Location**: `src/server.js:48-49`
- **Purpose**: Let tests import the server without binding a port.
- **Implementation**: `if (require.main === module) server.listen(...)`; `module.exports = server`.

### Manual routing
- **Location**: `src/server.js:24-46`
- **Implementation**: sequence of `if` checks on `req.method` and exact `req.url` / one regex (`/^\/invoices\/(\d+)$/`).

## Critical Dependencies
- None. Only Node built-ins (`http`, `node:test`, `node:assert`). Node v24.11.1 present on the analysis machine; `package.json` declares no `engines`.
