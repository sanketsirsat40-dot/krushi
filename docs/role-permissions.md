# Krushi Bajar Samiti — Role-Based Access Control (RBAC) Matrix

## 1. Principles of Authorization
Backend authorization is the **authoritative security boundary**. Frontend role toggles and route guards serve solely for user experience. Even if an unauthorized client invokes an API via curl or Postman, Spring Security filters reject the request with `403 FORBIDDEN` or `401 UNAUTHORIZED`.

---

## 2. Role Definitions
1. **FARMER (`ROLE_FARMER`)**:
   - Represents the agricultural producer.
   - May view daily APMC market prices and price history.
   - May create, track, and cancel their own Sale Requests.
   - May view arrival queue tokens, weighment records, and quality certificates.
   - May accept/reject purchase offers.
   - May view digital receipts and track payment disbursement status.
   - May register complaints/grievances and view official replies.
   - **Restriction**: Cannot view or modify other farmers' data or execute clerk operations.

2. **STAFF / CLERK (`ROLE_STAFF`)**:
   - Operational personnel stationed at APMC weighbridges and inspection counters.
   - Verifies incoming farmer arrival and issues digital Queue Tokens (e.g. `KBS-1025`).
   - Creates central Lots (`LOT-2026-00001`).
   - Enters gross, tare, and net weights from manual scale readouts.
   - Captures evidence photographs using device camera or file upload.
   - Enters moisture, damaged grain %, foreign matter %, and assigns manual quality grades.
   - Submits weighment correction requests to supervisor if a clerical typo was made.
   - **Restriction**: Cannot approve sale requests, sanction final purchase offers, or modify system users.

3. **SUPERVISOR (`ROLE_SUPERVISOR`)**:
   - Operational manager and gatekeeper of the APMC committee.
   - Reviews and approves/rejects incoming Sale Requests (rejection requires mandatory justification).
   - Schedules arrival slots (date, time window, designated weighbridge gate).
   - Reviews and approves/rejects Weighment Correction requests with full audit trail.
   - Sanctions procurement purchase offers and validates auction prices against committee guidelines.
   - Reviews quality disputes and escalates grievances.
   - **Restriction**: Cannot perform weighbridge clerk entries or access superadmin system configuration.

4. **ADMIN (`ROLE_ADMIN`)**:
   - System and master data administrator.
   - Manages user accounts, activates/deactivates staff and supervisor credentials.
   - Manages APMC market yards, grain master catalogue, and daily market price publishing.
   - Accesses high-level aggregated analytical reports (procurement volume, daily turnover, farmer outreach).
   - Inspects immutable tamper-resistant audit logs (`audit_logs`).
   - **Restriction**: Does not alter operational grain weighments directly.

---

## 3. Explicit Endpoint Permission Matrix

| Endpoint Route | HTTP Method | Permitted Roles | Description |
| :--- | :--- | :--- | :--- |
| `/api/auth/register` | POST | Anonymous | Farmer registration |
| `/api/auth/login` | POST | Anonymous | JWT authentication for all roles |
| `/api/auth/me` | GET | All Authenticated | Fetch current user context |
| `/api/market-prices` | GET | All Authenticated | Public daily commodity prices |
| `/api/market-prices` | POST/PUT | `ADMIN` | Publish/update commodity rate |
| `/api/sale-requests` | POST | `FARMER` | Create sale request |
| `/api/sale-requests/my` | GET | `FARMER` | List logged-in farmer's requests |
| `/api/sale-requests` | GET | `SUPERVISOR`, `ADMIN` | Search & filter all requests |
| `/api/sale-requests/{id}/approve` | PUT | `SUPERVISOR` | Approve & schedule arrival |
| `/api/sale-requests/{id}/reject` | PUT | `SUPERVISOR` | Reject request with mandatory reason |
| `/api/arrivals/verify` | POST | `STAFF` | Verify physical gate check-in |
| `/api/tokens` | POST | `STAFF` | Issue queue token |
| `/api/lots` | POST | `STAFF` | Generate central traceability Lot |
| `/api/lots/{id}/trace` | GET | All Authenticated | QR Lot full traceability trail |
| `/api/weighments` | POST | `STAFF` | Record manual physical weight |
| `/api/weighments/corrections` | POST | `STAFF` | Request correction for locked record |
| `/api/weighments/corrections/{id}/review` | PUT | `SUPERVISOR` | Approve/Reject correction request |
| `/api/grain-photos` | POST | `STAFF` | Upload evidence photo |
| `/api/quality-checks` | POST | `STAFF` | Human inspector grading entry |
| `/api/purchase-offers` | POST | `SUPERVISOR` | Create purchase offer |
| `/api/purchase-offers/{id}/respond` | PUT | `FARMER` | Farmer accept/reject offer |
| `/api/purchases` | POST | `SUPERVISOR`, `STAFF`| Generate finalized purchase |
| `/api/payments/{id}/disburse` | PUT | `ADMIN`, `SUPERVISOR`| Process disbursement |
| `/api/complaints` | POST | `FARMER` | Submit grievance |
| `/api/complaints/{id}/resolve`| PUT | `SUPERVISOR`, `ADMIN` | Resolve farmer complaint |
| `/api/audit-logs` | GET | `ADMIN` | View immutable audit trail |
| `/api/reports/*` | GET | `ADMIN`, `SUPERVISOR` | Analytical summaries |
