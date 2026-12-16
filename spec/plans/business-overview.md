# Business Overview

Generated against commit `63865fd38012476722ea634868aec1611d9ab074` (see `reverse-engineering-timestamp.md`).

## Business Context Diagram

```mermaid
flowchart LR
    Client["API client (e.g. a frontend)"] -->|"create / fetch invoice"| API["demo-backend invoice API"]
    API --> Store[("In-memory invoice store")]
```

## Business Description
- **Business Description**: `demo-backend` is a minimal invoice API. A client submits a customer id and a list of line items; the system computes the invoice total, stores the invoice and lets the client read it back by id. It is a sample/demo service (`package.json` description: "Sample invoice API (no dependencies)").
- **Business Transactions**:
  - *Create invoice* — `POST /invoices` with `customerId` and one or more `lines` (`description`, `qty`, `price`); returns the stored invoice with an assigned id, computed `total` and `createdAt`.
  - *Retrieve invoice* — `GET /invoices/:id`; returns the invoice or a not-found error.
  - *Health check* — `GET /health`; returns `{ "status": "ok" }`.
- **Business Dictionary**:
  - **Invoice** — record with `id`, `customerId`, `lines`, `total`, `createdAt`.
  - **Line** — one billed item: `description`, `qty`, `price`.
  - **Total** — sum of `qty * price` over all lines (`src/store.js`).
  - **Customer id** — opaque string supplied by the caller; there is no customer entity in this system.

## Component Level Business Descriptions
This workspace is a single module (one `package.json`, no sub-packages).

### demo-backend (`src/`)
- **Purpose**: Provide invoice creation and lookup over HTTP.
- **Responsibilities**: request routing and minimal validation (`src/server.js`); invoice creation, total calculation and storage (`src/store.js`).
