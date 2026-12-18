# Requirements - EPIC-1 (backend slice): Robust invoice validation and error display

Source: `spec/plans/problem-statement.md`. Depth: Standard.

## Intent Analysis
- Request: make invoice creation reject bad data on the server and explain every outcome to the user on the web page.
- Type: enhancement across two existing repos (backend: validation; frontend: result and error display).
- Scope: `POST /invoices` and the form that calls it. Clarity: high. Risk: low (valid invoices keep the same `201` shape).

## Functional Requirements
- **REQ-F-01** (backend): `POST /invoices` rejects an invoice whose lines hold invalid values with `400` and the body `{"error": "<message>"}`. A line is invalid when `description` is not a non-empty string, `qty` is not a number greater than 0, or `price` is not a number of 0 or more. The message names the first offending field and the line position.

## Non-Functional Requirements
- **REQ-NF-01**: A valid invoice still returns `201` with the unchanged Invoice shape (`id`, `customerId`, `lines`, `total`, `createdAt`). Existing behavior (`GET /invoices/:id`, `/health`, CORS headers) is unchanged.
- **REQ-NF-02**: No new runtime dependencies in either repo. Error bodies keep the existing format `{"error": "<message>"}`.

## Cross-Repo Interface (agreed)
(agreed)
- `POST /invoices` `400` error contract: `{"error": "<message>"}`; the frontend displays `error` verbatim. Source: `spec/plans/cross-repo/backend.md` (stamp 676d757).

## Out of Scope
Authentication, rate limiting, request size limits, persistence, invoice list or lookup UI, multiple lines per invoice, any change to the `201` Invoice shape.

The remaining requirements are owned by other repos; see the PM workspace.
