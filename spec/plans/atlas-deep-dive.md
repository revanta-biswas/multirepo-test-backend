# System Architecture

Verified against code at commit `c16963b` (2026-12-18). Local (no-Atlas) baseline.

## System Overview
A single-process Node.js HTTP service with zero npm dependencies. `src/server.js` uses the built-in `http` module for routing and JSON handling; `src/store.js` keeps invoices in a module-level array. All state is lost on restart. Default port `4000` (override with `PORT`).

## Workspace Layout
| Path | What it is |
|---|---|
| `src/` | Application code (the only module) |
| `aire-workflow/`, `.claude/`, `CLAUDE.md`, `.aire-version` | AIRE framework tooling - not application source |
| `spec/context-project/existing-knowledge/` | Human-curated context folder, currently empty; used only as opt-in context input to the AIRE workflow - not application source |
| `spec/plans/`, `runtime-artifacts/` | Generated AIRE documents and audit log |

## Architecture Diagram
```mermaid
flowchart TB
    subgraph Process["Node.js process (src/server.js)"]
        Router["http.createServer handler"]
        Store["store.js: invoices[] + nextId"]
        Router -->|create / get| Store
    end
    Client["HTTP client"] -->|"GET /health, POST /invoices, GET /invoices/:id"| Router
```

## Component Descriptions
### `src/server.js`
- **Purpose**: HTTP entry point and router.
- **Responsibilities**: CORS headers on every response, `OPTIONS` preflight (204), route matching by exact `req.url`, JSON body parsing, minimal validation, response serialization. Exports the `http.Server` and only listens when run directly (`require.main === module`).
- **Dependencies**: `http` (built-in), `./store`.
- **Type**: Application

### `src/store.js`
- **Purpose**: In-memory invoice persistence.
- **Responsibilities**: `create`, `get`, `all`. Auto-increment ID starting at 1.
- **Dependencies**: none.
- **Type**: Application

### `src/store.test.js`
- **Purpose**: Unit test (one test: total computation).
- **Type**: Test

## Data Flow
```mermaid
sequenceDiagram
    participant C as Client
    participant S as server.js
    participant ST as store.js
    C->>S: POST /invoices {customerId, lines[]}
    S->>S: readJson, validate
    alt invalid JSON
        S-->>C: 400 invalid json
    else missing customerId or empty lines
        S-->>C: 400 customerId and at least one line are required
    else valid
        S->>ST: create(body)
        ST-->>S: invoice (id, total, createdAt)
        S-->>C: 201 invoice
    end
    C->>S: GET /invoices/1
    S->>ST: get(1)
    S-->>C: 200 invoice or 404
```

## Integration Points
- **External APIs**: none.
- **Databases**: none (in-memory array).
- **Third-party Services**: none.
- **Consumers**: CORS is `Access-Control-Allow-Origin: *`, so it is designed to be called from a browser frontend (a sibling repo in the `multi-repo-demo` directory; not verified from this repo).

## Infrastructure Components
- **CDK Stacks**: none. No Terraform, CloudFormation, Dockerfile or deployment scripts exist (checked via `git ls-files`).
- **Deployment Model**: `npm start` -> `node src/server.js`.
- **Networking**: none defined; listens on all interfaces at `PORT` (default 4000).
