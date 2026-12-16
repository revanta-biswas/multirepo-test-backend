# API Documentation

All responses are JSON with CORS headers (`Access-Control-Allow-Origin: *`, `Access-Control-Allow-Headers: Content-Type`). Routing compares `req.url` exactly, so a query string (e.g. `/health?x=1`) does not match and yields 404.

## REST APIs
### Preflight
- **Method**: OPTIONS (any path)
- **Path**: any
- **Purpose**: CORS preflight.
- **Request**: none.
- **Response**: `204` with body `{}`.

### Health
- **Method**: GET
- **Path**: `/health`
- **Purpose**: liveness check.
- **Request**: none.
- **Response**: `200 {"status":"ok"}`.

### Create invoice
- **Method**: POST
- **Path**: `/invoices`
- **Purpose**: create and store an invoice.
- **Request**: `{ "customerId": string, "lines": [{ "description", "qty", "price" }] }`.
- **Response**:
  - `201` invoice `{ id, customerId, lines, total, createdAt }`.
  - `400 {"error":"invalid json"}` if the body does not parse.
  - `400 {"error":"customerId and at least one line are required"}` if `customerId` is falsy, `lines` is not an array, or `lines` is empty.
- **Not validated**: types of `customerId`, `description`, `qty`, `price`. Non-numeric `qty`/`price` give `NaN`, which `JSON.stringify` serialises as `null` for `total`.
- **Known defect (reproduced at HEAD)**: a body of valid JSON that is not an object (e.g. `null`) throws `TypeError` inside the async request handler; the process exits (Node 24.11.1, exit code 1) and the request gets no response.

### Get invoice
- **Method**: GET
- **Path**: `/invoices/:id` (id must match `\d+`)
- **Purpose**: fetch one invoice.
- **Request**: none.
- **Response**: `200` invoice, or `404 {"error":"not found"}`.

### Fallback
Any other method/path returns `404 {"error":"not found"}`.

## Internal APIs
### store (`src/store.js`)
- **Methods**: `create({ customerId, lines }) -> Invoice`; `get(id: number) -> Invoice | null`; `all() -> Invoice[]` (copy).
- **Parameters**: `create` expects `lines` to be an array of objects with numeric `qty` and `price`.
- **Return Types**: `Invoice` as below.

## Data Models
### Invoice
- **Fields**: `id` (integer, from 1, incrementing), `customerId` (as supplied), `lines` (as supplied), `total` (sum of `qty*price`), `createdAt` (ISO 8601 string from `new Date().toISOString()`).
- **Relationships**: none.
- **Validation**: only the checks in `server.js` listed above; `store.create` itself validates nothing.
