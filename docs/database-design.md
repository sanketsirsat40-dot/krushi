# Krushi Bajar Samiti (APMC) — Database Architecture & ER Design

## 1. Overview
The Krushi Bajar Samiti database is engineered for complete end-to-end traceability of agricultural produce, from farmer registration and sale request scheduling to weighment, quality testing, photo documentation, auction/purchase, and digital disbursement.

The **Central Anchor Identifier** is the **`Lot ID` (`lot_number`)**, which connects:
- Farmer (`farmer_id`)
- Sale Request (`request_id`)
- Arrival Token (`token_id`)
- Manual Weighment (`weighment_id`)
- Grain Evidence Photos (`photo_id`)
- Manual Quality Check (`quality_check_id`)
- Purchase Offer & Contract (`offer_id`, `purchase_id`)
- Digital Payment (`payment_id`)
- Audited Corrections & Tamper-Resistant Logs (`audit_logs`)

---

## 2. Entity Relationship Diagram (ERD Flow)

```
[ users ] <1---1> [ roles ]
    |
    +----<1---1> [ farmers ] <1---M> [ sale_requests ]
    |                                        |
    +----<1---1> [ staff ]                   | (Approved & Scheduled)
                                             v
                                     [ arrival_slots ]
                                             |
                                             v
                                      [ tokens (Queue) ]
                                             |
                                             v
                                    [[ lots (ANCHOR) ]] <==== QR Code
                                     /    |     |    \
                                    /     |     |     \
                                   v      v     v      v
                      [ weighments ]   [ grain_photos ] [ quality_checks ]
                            |
           [ weighment_corrections ]
                            \
                             v
                    [ purchase_offers ]
                             |
                             v
                        [ purchases ]
                             |
                             v
                        [ payments ]
```

---

## 3. Key Normalization & Data Integrity Rules

1. **Lot Traceability Integrity**: A Lot cannot be deleted once created. Any adjustment to physical weight requires a formal `weighment_corrections` request approved by a `Supervisor` and recorded in `audit_logs`.
2. **Quality Decision Non-Automation**: `quality_checks` stores human-entered grades (`GRADE_A`, `GRADE_B`, `GRADE_C`, `FAQ`, `BELOW_STANDARD`) and explicit inspector verification. Images stored in `grain_photos` are strictly documentary evidence.
3. **No Direct Entity Mutation from Frontend**: State machines enforce transition rules:
   - `sale_requests`: `PENDING` -> `APPROVED` -> `SCHEDULED` -> `ARRIVED` -> `COMPLETED`
   - `purchase_offers`: `PENDING_FARMER_ACCEPTANCE` -> `ACCEPTED_BY_FARMER` -> `SUPERVISOR_APPROVED`
   - `payments`: `PENDING` -> `PROCESSING` -> `PAID`
4. **Bilingual Accessibility**: Market names, grain types, and notifications store dual-script representations (`name` and `name_mr`) to support Marathi farmers and English administrators without loss of fidelity.
