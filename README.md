# Krushi Bajar Samiti (APMC) Digital Management System
**कृषी बाजार समिती डिजिटल व्यवस्थापन प्रणाली**

A production-grade, end-to-end digital agricultural produce procurement and market management platform engineered for Agricultural Produce Market Committees (APMCs / Krushi Bajar Samiti).

---

## 🌟 Key Architecture & Capabilities

1. **Role-Based Access Control (RBAC)**:
   - 4 independent role boundaries: `FARMER`, `STAFF` (Weighbridge/Quality Clerk), `SUPERVISOR`, `ADMIN`.
   - Strict server-side Spring Security authorization.

2. **Full Procurement Workflow Traceability**:
   - Central **Lot ID** (`LOT-2026-00001`) acts as the single source of truth connecting:
     - Farmer Registration & Sale Request
     - Physical Arrival Check-in & Queue Token
     - Manual Dual-Scale Weighment (Gross, Tare, Net)
     - Locked Weighment Correction Workflow (Supervisor-authorized)
     - Grain Photographic Evidence (Device Camera / File Upload — strictly no pseudo-AI quality claims)
     - Manual Quality Inspection & Human Grading
     - Committee Purchase Offer / Auction
     - Digital Purchase Invoice & Statutory Mandi Deductions
     - Payment Processing (DBT / PFMS Simulation)
     - Digital Receipt with QR Verification Code
     - Grievance / Complaint Management
     - Immutable Audit Logging (`audit_logs`)

3. **Bilingual Marathi & English Support**:
   - Instant language switching across all dashboards, forms, print receipts, and notification channels.

4. **Hardware Agnostic**:
   - Responsive design for smartphone, tablet, and desktop screens with HTML5 camera stream integration.

---

## 📂 Project Repository Structure

```
krushi-bajar-samiti/
├── backend/                       # Java 17 + Spring Boot 3 + Spring Security + JWT
│   ├── pom.xml
│   └── src/main/java/com/krushibajarsamiti/
│       ├── KrushiBajarSamitiApplication.java
│       ├── config/                # SecurityConfig, JwtAuthFilter, WebMvcConfig
│       ├── controller/            # REST Controllers with @PreAuthorize
│       ├── dto/                   # Request/Response Data Transfer Objects
│       ├── entity/                # JPA Database Entities
│       ├── exception/             # Centralized GlobalExceptionHandler
│       ├── repository/            # Spring Data JPA Repositories
│       ├── security/              # JwtUtils, UserDetailsServiceImpl
│       └── service/               # Core business services & audit dispatcher
│
├── database/                      # MySQL Database Scripts
│   ├── schema.sql                 # DDL: 21 normalized relational tables, FKs, indexes
│   └── seed.sql                   # DML: Roles, initial APMCs, grains and benchmark rates
│
├── frontend/                      # Standalone Vanilla HTML5, CSS3, JavaScript (Fetch API)
│   ├── index.html
│   ├── login.html
│   ├── farmer-registration.html
│   ├── admin-registration.html
│   ├── css/                       # global, auth, dashboard, forms, tables, responsive
│   ├── js/                        # api.js, auth.js, camera.js, language.js, validation.js
│   ├── farmer/                    # 13 dedicated farmer views
│   ├── staff/                     # 11 dedicated staff & clerk views
│   ├── supervisor/                # 11 dedicated supervisor views
│   └── admin/                     # 13 dedicated administrative views
│
├── docs/                          # System Documentation
│   ├── api-documentation.md       # Complete REST API contracts
│   ├── database-design.md         # Schema ER diagram & normalization principles
│   ├── role-permissions.md        # Comprehensive RBAC access matrix
│   └── testing.md                 # End-to-end testing verification procedures
│
└── src/                           # Live Interactive Full-Stack Preview App
```

---

## 🚀 Default Demo Credentials

| Role | Username / Mobile | Password | Name | Mandi / Yard |
| :--- | :--- | :--- | :--- | :--- |
| **Farmer** | `9822000004` (or `farmer_ramesh`) | `Password@123` | Ramesh Baban Patil | Baramati / Pune Yard |
| **Staff** | `9822000003` (or `staff_sunil`) | `Password@123` | Sunil Vitthal Jadhav | Pune Main Yard (Gultekdi) |
| **Supervisor** | `9822000002` (or `supervisor_anil`)| `Password@123` | Anil Shinde | APMC Pune Approval Wing |
| **Admin** | `admin` (or `9822000001`) | `Password@123` | Pravin Deshmukh | State APMC Directorate |

---

## 🛠️ How to Run the Spring Boot + MySQL Stack

### 1. Database Setup
```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql
```

### 2. Configure Backend `application.yml`
Ensure database credentials match your local MySQL server:
```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/krushi_bajar_samiti?useSSL=false&serverTimezone=UTC
    username: root
    password: your_mysql_password
```

### 3. Build & Run Spring Boot
```bash
cd backend
mvn clean install
mvn spring-boot:run
```
The REST API backend runs on `http://localhost:8080`.

### 4. Serve Frontend
The vanilla frontend files inside `frontend/` can be served with any static web server (e.g. Nginx, Apache, or VS Code Live Server) or opened directly in a modern web browser.
