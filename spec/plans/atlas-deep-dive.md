# System Architecture

Analyzed at commit `63865fd38012476722ea634868aec1611d9ab074`.

## System Overview
A single-process Node.js HTTP service with no third-party dependencies. `src/server.js` builds a raw `http.Server` and routes by method and URL; `src/store.js` holds invoices in a module-level array. All data is lost when the process exits.

## Workspace Layout
- `src/` — application code (3 files).
- `aire-workflow/`, `.claude/`, `CLAUDE.md`, `.aire-version` — AIRE framework tooling, not application source.
- `spec/context-project/existing-knowledge/` — human-curated context folder consumed as optional input by the AIRE workflow when the user opts in. Not application source; currently empty.

## Architecture Diagram

```mermaid
flowchart TB
    subgraph Process["Node.js process (src/server.js)"]
        Server["http.Server: routing, JSON parsing, validation, CORS headers"]
        Store["store module: create / get / all"]
        Data[("invoices array + nextId counter")]
        Server --> Store --> Data
    end
    Client["HTTP client"] --> Server
```

## Component Descriptions
### server (`src/server.js`)
- **Purpose**: HTTP entry point.
- **Responsibilities**: answer `OPTIONS` with 204; `GET /health`; `POST /invoices` (JSON parse, 400 on bad JSON or missing `customerId`/empty `lines`, 201 with created invoice); `GET /invoices/:id` (id matched by `^/invoices/(\d+)$`, 404 if absent); 404 for everything else. Every response carries `Content-Type: application/json`, `Access-Control-Allow-Origin: *` and `Access-Control-Allow-Headers: Content-Type`.
- **Dependencies**: Node `http`, `./store`.
- **Type**: Application.
- **Listening**: `process.env.PORT || 4000`, started only when run directly (`require.main === module`); the server object is exported for tests.

### store (`src/store.js`)
- **Purpose**: In-memory persistence.
- **Responsibilities**: `create({customerId, lines})` computes `total` and assigns an incrementing id starting at 1; `get(id)` returns the invoice or `null`; `all()` returns a shallow copy of the list (no caller in `src/`).
- **Dependencies**: none.
- **Type**: Application.

## Data Flow

```mermaid
sequenceDiagram
    participant C as Client
    participant S as server.js
    participant R as store.js
    C->>S: POST /invoices {customerId, lines}
    S->>S: readJson, check customerId and non-empty lines
    S->>R: create(body)
    R-->>S: invoice {id, customerId, lines, total, createdAt}
    S-->>C: 201 invoice
    C->>S: GET /invoices/1
    S->>R: get(1)
    R-->>S: invoice or null
    S-->>C: 200 invoice or 404 {"error":"not found"}
```

## Integration Points
- **External APIs**: none.
- **Databases**: none (in-memory array only).
- **Third-party Services**: none.

## Infrastructure Components
- **CDK Stacks**: none.
- **Deployment Model**: none defined — no Dockerfile, IaC or deploy scripts. Run locally with `npm start`.
- **Networking**: plain HTTP on one port; no TLS, authentication or rate limiting in code.
