# API Documentation

Verified against code at commit `c16963b`; behaviors marked (probed) were confirmed by running the server and calling it with `curl` on 2026-12-18.

All responses are `application/json` and carry `Access-Control-Allow-Origin: *` and `Access-Control-Allow-Headers: Content-Type` (`src/server.js:7-14`). Note `Access-Control-Allow-Methods` is not set.

## REST APIs
### Preflight
- **Method**: OPTIONS
- **Path**: any
- **Purpose**: CORS preflight.
- **Response**: `204`, body `{}` serialized (`src/server.js:25`).

### Health
- **Method**: GET
- **Path**: `/health`
- **Purpose**: Liveness.
- **Response**: `200 {"status":"ok"}` (probed).

### Create invoice
- **Method**: POST
- **Path**: `/invoices`
- **Purpose**: Create an invoice.
- **Request**: `{ "customerId": string, "lines": [{ "description", "qty", "price" }] }`
- **Response**:
  - `201` invoice `{ id, customerId, lines, total, createdAt }` (probed; example `total: 4` for qty 2, price 2)
  - `400 {"error":"invalid json"}` on unparseable body
  - `400 {"error":"customerId and at least one line are required"}` when `customerId` is falsy or `lines` is not a non-empty array

### Get invoice
- **Method**: GET
- **Path**: `/invoices/:id` (digits only)
- **Purpose**: Fetch one invoice.
- **Response**: `200` invoice, or `404 {"error":"not found"}`.

### Fallback
- Any other method/path returns `404 {"error":"not found"}`.

## Known Behaviors (verified)
- Routes match on the full `req.url`, so a query string breaks routing: `GET /invoices/1?x=1` returned `404` (probed).
- Line contents are not validated: `qty: "x"` produced `201` with `"total": null` (NaN serialized as `null`) (probed). Negative or zero values are likewise accepted (by code reading, `src/store.js:7`).
- Request bodies have no size limit (`src/server.js:19`).
- No authentication; no update, delete or list endpoint (`store.all` exists but nothing calls it - `grep` over `src/` finds no caller).

## Internal APIs
### `src/store.js`
- **Methods**: `create({ customerId, lines }) -> invoice`, `get(id: number) -> invoice | null`, `all() -> invoice[]` (shallow copy).
- **Return Types**: invoice objects are the stored references (mutations by callers would affect the store).

## Data Models
### Invoice
- **Fields**: `id` (number, sequential from 1), `customerId` (as supplied), `lines` (as supplied), `total` (`sum(qty * price)`), `createdAt` (ISO 8601 string).
- **Relationships**: none.
- **Validation**: only as listed under Create invoice.
