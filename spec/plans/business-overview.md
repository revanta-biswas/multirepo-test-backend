# Business Overview

Verified against code at commit `c16963b` (2026-12-18).

## Business Context Diagram

```mermaid
flowchart LR
    Client["API client (e.g. frontend)"] -->|HTTP JSON| API["demo-backend invoice API"]
    API --> Store[("In-memory invoice store")]
```

## Business Description
- **Business Description**: `demo-backend` is a tiny sample invoice API (`package.json` description: "Sample invoice API (no dependencies)"). It lets a client create an invoice for a customer and read it back. There is a single module in the workspace (`src/`).
- **Business Transactions**:
  - **Create invoice** - `POST /invoices` with a customer ID and one or more line items; the system computes the total (sum of `qty * price`), assigns a sequential numeric ID and a creation timestamp, and returns the invoice (`src/server.js:29-36`, `src/store.js:6-11`).
  - **Retrieve invoice** - `GET /invoices/:id` returns the invoice or a 404 (`src/server.js:38-43`).
  - **Health check** - `GET /health` returns `{"status":"ok"}` (`src/server.js:26`).
- **Business Dictionary**:
  - **Invoice** - record with `id`, `customerId`, `lines`, `total`, `createdAt`.
  - **Line** - `{ description, qty, price }`; contributes `qty * price` to the total.
  - **Customer ID** - opaque string supplied by the caller; not validated against any customer record (no customer entity exists).

## Component Level Business Descriptions
### `src/` (backend application - the only module)
- **Purpose**: Expose invoice creation and lookup over HTTP.
- **Responsibilities**: Validate minimal input, compute invoice totals, hold invoices for the process lifetime. No persistence, authentication, update, delete or list endpoint exists.
