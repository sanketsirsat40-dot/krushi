# Krushi Bajar Samiti — Verification & Testing Protocol

## 1. Automated Test Suites (JUnit 5 & MockMvc)
Located in `backend/src/test/java/com/krushibajarsamiti/`:
1. `AuthSecurityIntegrationTest.java`:
   - Validates credential verification.
   - Rejects unauthenticated calls (`401 Unauthorized`).
   - Verifies RBAC denial (`403 Forbidden`) when Farmer attempts to invoke Staff or Supervisor endpoints.
2. `ProcurementWorkflowTest.java`:
   - Validates end-to-end entity state machine from Sale Request -> Arrival -> Lot -> Weighment -> Quality -> Purchase -> Payment.
3. `WeighmentCorrectionAuditTest.java`:
   - Verifies that locked weighments cannot be mutated without a supervisor-reviewed `weighment_corrections` request.
   - Asserts entry creation in `audit_logs`.

---

## 2. Manual End-to-End Verification Checkpoint

| Step | Action | Expected Output | Role |
| :--- | :--- | :--- | :--- |
| 1 | Register new farmer with mobile `9822000004` | Profile created with user password | Public / Farmer |
| 2 | Login as `farmer_ramesh` | JWT issued with `ROLE_FARMER` | Farmer |
| 3 | Submit Sale Request for 45 Qt Soybean | Status: `PENDING`, ID: `REQ-2026-0001` | Farmer |
| 4 | Login as `supervisor_anil` | Request appears in review queue | Supervisor |
| 5 | Approve & schedule arrival slot | Status: `SCHEDULED`, Gate #2 assigned | Supervisor |
| 6 | Login as `staff_sunil` | Arrival search finds `REQ-2026-0001` | Staff |
| 7 | Check-in vehicle & issue Token | Token `KBS-1025` generated | Staff |
| 8 | Create Central Lot | Lot `LOT-2026-00001` generated with QR Hash | Staff |
| 9 | Enter Gross (68.4 Qt) & Tare (24.1 Qt) | Net Actual Weight: 44.3 Qt, record locked | Staff |
| 10 | Stream device camera or upload grain photo | Photo stored as evidence, linked to Lot | Staff |
| 11 | Enter Moisture (11.4%), Damaged (2.2%), Foreign (1.1%) | Assigned: `GRADE_A`, Result: `ACCEPTED` | Staff |
| 12 | Supervisor issues Purchase Offer @ Rs. 4,880/Qt | Gross: Rs. 2,16,184.00, Status: `PENDING_FARMER` | Supervisor |
| 13 | Farmer reviews & accepts offer | Status: `ACCEPTED_BY_FARMER` | Farmer |
| 14 | System confirms Purchase & generates receipt | Cess deducted, Net: Rs. 2,14,660.08 | System / Clerk |
| 15 | Admin/Supervisor disburses payment | Status: `PAID`, Reference: `APMC-PAY-2026-98741` | Admin / Supervisor |
| 16 | Scan QR Code | Complete traceability sheet displayed | Any Authorized |
| 17 | Farmer logs complaint regarding delay | Status: `OPEN`, Ticket: `CMP-2026-0042` | Farmer |
| 18 | Admin checks Audit Logs | All approval & weighment timestamps verified | Admin |
