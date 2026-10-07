# Krushi Bajar Samiti (APMC) — REST API Documentation

## Standard API Response Envelope
All APIs adhere to a standardized JSON response envelope:

### Success Response
```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {
    "mobileNumber": "Mobile number must be a valid 10-digit Indian number"
  }
}
```

---

## 1. Authentication Endpoints

### 1.1 Farmer Registration
- **Method:** `POST`
- **URL:** `/api/auth/register`
- **Access:** Public
- **Request Body:**
```json
{
  "fullName": "Ramesh Baban Patil",
  "mobileNumber": "9822000004",
  "password": "your_secure_password",
  "village": "Malegaon Budruk",
  "taluka": "Baramati",
  "district": "Pune",
  "aadhaarMasked": "XXXX-XXXX-8921",
  "preferredLanguage": "mr"
}
```

### 1.2 User Login
- **Method:** `POST`
- **URL:** `/api/auth/login`
- **Access:** Public
- **Request Body:**
```json
{
  "usernameOrMobile": "9822000004",
  "password": "your_secure_password"
}
```
- **Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsIn...",
    "userId": 4,
    "role": "ROLE_FARMER",
    "name": "Ramesh Baban Patil",
    "preferredLanguage": "mr"
  }
}
```

---

## 2. Sale Requests & Arrival Management

### 2.1 Submit Sale Request
- **Method:** `POST`
- **URL:** `/api/sale-requests`
- **Access:** `ROLE_FARMER`
- **Request Body:**
```json
{
  "marketId": 1,
  "grainId": 1,
  "approxQuantity": 45.0,
  "unit": "QUINTAL",
  "expectedSellingDate": "2026-10-05",
  "expectedPricePerUnit": 4900.0,
  "cropYear": "2025-2026 (Kharif)",
  "villageLocation": "Malegaon Budruk, Baramati",
  "remarks": "Clean yellow soybean ready for delivery"
}
```

### 2.2 Supervisor Review & Scheduling
- **Method:** `PUT`
- **URL:** `/api/sale-requests/{id}/approve`
- **Access:** `ROLE_SUPERVISOR`
- **Request Body:**
```json
{
  "scheduledDate": "2026-10-06",
  "timeSlot": "09:00 AM - 11:00 AM",
  "collectionGate": "Gate No. 2 (Heavy Weighbridge)",
  "remarks": "Approved based on daily processing capacity"
}
```

---

## 3. Physical Intake & Central Lot Management

### 3.1 Verify Arrival & Issue Token
- **Method:** `POST`
- **URL:** `/api/arrivals/verify`
- **Access:** `ROLE_STAFF`
- **Request Body:**
```json
{
  "requestCode": "REQ-2026-0001",
  "vehicleNumber": "MH-12-FC-4921"
}
```
- **Response Data:** Token issued `KBS-1025` with assigned queue position.

### 3.2 Create Central Traceability Lot
- **Method:** `POST`
- **URL:** `/api/lots`
- **Access:** `ROLE_STAFF`
- **Request Body:**
```json
{
  "requestId": 1,
  "tokenId": 1
}
```
- **Response Data:** Returns unique `lotNumber` (e.g., `LOT-2026-00001`) and QR code hash.

---

## 4. Weighment & Quality Verification

### 4.1 Record Manual Weighment
- **Method:** `POST`
- **URL:** `/api/weighments`
- **Access:** `ROLE_STAFF`
- **Request Body:**
```json
{
  "lotId": 1,
  "declaredWeight": 45.00,
  "grossWeight": 68.40,
  "tareWeight": 24.10,
  "scaleIdentifier": "Platform Scale #02"
}
```
- Net actual weight calculated server-side: `grossWeight - tareWeight = 44.30 Quintal`.

### 4.2 Record Manual Quality Inspection
- **Method:** `POST`
- **URL:** `/api/quality-checks`
- **Access:** `ROLE_STAFF`
- **Request Body:**
```json
{
  "lotId": 1,
  "moisturePercentage": 11.40,
  "damagedPercentage": 2.20,
  "foreignMaterialPercentage": 1.10,
  "visualAssessment": "Natural yellow luster, low foreign seed count",
  "assignedGrade": "GRADE_A",
  "inspectionResult": "ACCEPTED",
  "inspectorRemarks": "Meets FAQ oil extraction standards"
}
```

### 4.3 Upload Grain Evidence Photo
- **Method:** `POST`
- **URL:** `/api/grain-photos`
- **Access:** `ROLE_STAFF`
- **Headers:** `Content-Type: multipart/form-data`
- **Form Fields:** `lotId`, `file`, `capturedVia` (`DEVICE_CAMERA` or `FILE_UPLOAD`)

---

## 5. Purchase Offer & Payment Disbursement

### 5.1 Issue Purchase Offer
- **Method:** `POST`
- **URL:** `/api/purchase-offers`
- **Access:** `ROLE_SUPERVISOR`
- **Request Body:**
```json
{
  "lotId": 1,
  "offerType": "FIXED_COMMITTEE_PRICE",
  "offeredRatePerUnit": 4880.00
}
```

### 5.2 Farmer Offer Acceptance
- **Method:** `PUT`
- **URL:** `/api/purchase-offers/{id}/respond`
- **Access:** `ROLE_FARMER`
- **Request Body:**
```json
{
  "decision": "ACCEPT"
}
```

### 5.3 Generate Purchase & Digital Receipt
- **Method:** `POST`
- **URL:** `/api/purchases`
- **Access:** `ROLE_SUPERVISOR`
- **Request Body:**
```json
{
  "lotId": 1,
  "offerId": 1
}
```
- Computes gross amount, statutory APMC cess, unloading fees, and net payable.

### 5.4 Payment Disbursement (Simulated PFMS/DBT)
- **Method:** `PUT`
- **URL:** `/api/payments/{id}/disburse`
- **Access:** `ROLE_ADMIN`
- **Request Body:**
```json
{
  "paymentMode": "DBT_AASHA",
  "bankReference": "PFMS/MAHA/2026/09/882194"
}
```
