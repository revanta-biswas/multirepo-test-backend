EPIC TICKET: https://github.com/revanta-biswas/multirepo-test-backend/issues/7

# Stories - EPIC-1 (backend slice): Robust invoice validation and error display


## Story 1.1: Backend rejects invalid invoice line values
**Repo**: backend
**Tracker ID**: 8 (https://github.com/revanta-biswas/multirepo-test-backend/issues/8)
**Persona**: API Integrator
**Covers**: REQ-F-01, REQ-NF-01, REQ-NF-02
**Consumed By**: frontend#2.1

As an API integrator, I want `POST /invoices` to refuse lines with invalid values, so that no invoice with a wrong total can exist.

**Acceptance Criteria**
- AC-1: A line whose `description` is missing, not a string, or empty returns `400 {"error": "<message>"}` and creates no invoice (REQ-F-01).
- AC-2: A line whose `qty` is not a number greater than 0 (a string, `null`, `0`, negative) returns `400 {"error": "<message>"}` and creates no invoice (REQ-F-01).
- AC-3: A line whose `price` is not a number of 0 or more (a string, `null`, negative) returns `400 {"error": "<message>"}` and creates no invoice (REQ-F-01).
- AC-4: The `error` message names the offending field and the line position, for example `lines[0].qty must be a number greater than 0` (REQ-F-01).
- AC-5: A valid request still returns `201` with the unchanged Invoice shape, and no dependency is added (REQ-NF-01, REQ-NF-02).

## Requirements Coverage Matrix
| REQ-ID | Covering stories | Status |
|--------|------------------|--------|
| REQ-F-01 | 1.1 | Full |
| REQ-NF-01 | 1.1 | Full |
| REQ-NF-02 | 1.1 | Full |
