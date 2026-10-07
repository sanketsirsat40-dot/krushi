# All India Krushi Bajar Samiti (APMC) - Developer Setup Guide
## अखिल भारतीय कृषी उत्पन्न बाजार समिती महा-पोर्टल

A complete, step-by-step developer guide for setting up the All India Krushi Bajar Samiti (APMC) management platform from database initialization to running the full-stack project on `http://localhost:8080`.

---

## 1. System Architecture & Tech Stack

| Component | Technology | Directory | Port / URL |
| :--- | :--- | :--- | :--- |
| **Backend** | Java 17, Spring Boot 3.2.0, Spring Data JPA, Spring Security, Maven | `/backend` | `http://localhost:8080/api` |
| **Frontend** | Pure HTML5, CSS3, Vanilla JavaScript (ES6) | `/frontend` | `http://localhost:8080` (or `index.html`) |
| **Database** | MySQL 8.0+ / MariaDB | `/database` | `localhost:3306` (`krushi_bajar_samiti`) |
| **National Scope** | All India Krushi Bajar Samiti Directory (Pune, Lasalgaon, Vashi, Nagpur, Kolhapur, Malvan, Azadpur Delhi, Unjha Gujarat, Indore MP, Khanna Punjab, Kota Rajasthan, Guntur AP, etc.) | All States & Districts | Built-in Samiti Chooser & Custom APMC Creator |

---

## 2. Key Features

1. **All India APMC Selection (कोणतीही बाजार समिती निवडा / बदला)**:
   - Built-in directory of major Indian Krushi Bajar Samitis across Maharashtra, Delhi, Gujarat, Madhya Pradesh, Punjab, Rajasthan, and Andhra Pradesh.
   - Interactive Samiti selector modal accessible from the top header of every page.
   - Option to enter and activate ANY custom Krushi Bajar Samiti name, state, and district with 1 click.
   - Dynamic real-time rebranding: headers, badges, helplines, addresses, market rates, and official Form-J receipts adapt instantly to the chosen APMC.
2. **Pure HTML, CSS, JavaScript Frontend**:
   - Zero React dependencies in the rendered frontend pages (`index.html`, `login.html`, `dashboard.html`).
   - Clean, high-performance, responsive styling in `css/style.css`.
   - Comprehensive APMC workflow logic in `js/app.js`.
3. **Java & Spring Boot Backend on Port 8080**:
   - REST API endpoints for markets, commodities, sale requests, lots, weighment, and cash vouchers.
   - Automatic static file serving for the HTML/CSS/JS frontend.

---

## 3. Step 1: Database Setup (MySQL / MariaDB)

### 3.1 Start MySQL Service
```bash
# On Linux (systemd)
sudo systemctl start mysql

# On macOS (Homebrew)
brew services start mysql

# On Windows
net start MySQL80
```

### 3.2 Create Database
Log in to your MySQL terminal:
```bash
mysql -u root -p
```

Run the following SQL commands:
```sql
CREATE DATABASE IF NOT EXISTS krushi_bajar_samiti
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE krushi_bajar_samiti;
```

### 3.3 Import Schema & Master Seed Data
Execute the provided SQL scripts from the `/database` folder:

```bash
# 1. Import Schema (Roles, Users, Markets, Commodities, Lots, Audit Logs)
mysql -u root -p krushi_bajar_samiti < database/schema.sql

# 2. Import Master Seed Data (All India Markets, Commodities, Initial Prices & Roles)
mysql -u root -p krushi_bajar_samiti < database/malvan_seed.sql
```

### 3.4 Verify Database Setup
Check that the tables and master data are populated:
```sql
USE krushi_bajar_samiti;
SHOW TABLES;
SELECT market_id, market_name_mr, state, district FROM markets;
SELECT grain_name_mr, standard_unit, category FROM grain_types;
SELECT * FROM market_prices;
```

---

## 4. Step 2: Backend Configuration & Running on Port 8080

### 4.1 Verify Backend Configuration
Open `backend/src/main/resources/application.properties` and verify your MySQL credentials:
```properties
server.port=8080
server.servlet.context-path=/

# MySQL Database Connection
spring.datasource.url=jdbc:mysql://localhost:3306/krushi_bajar_samiti?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=Asia/Kolkata&characterEncoding=UTF-8
spring.datasource.username=root
spring.datasource.password=root
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA / Hibernate
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect
```
> **Tip:** If your local MySQL root password is not `root`, update `spring.datasource.password` to match your local setup.

### 4.2 Build and Run Spring Boot
You can build and start the Spring Boot server directly using Maven from the project root or from `backend/`:

#### Option A: From Project Root
```bash
# Build the project
mvn clean install -DskipTests

# Run Spring Boot backend on port 8080
mvn spring-boot:run -pl backend
```

#### Option B: From `backend/` Directory
```bash
cd backend
mvn spring-boot:run
```

Once running, Spring Boot will output:
```
Tomcat started on port 8080 (http) with context path ''
Started KrushiBajarSamitiApplication in 3.42 seconds
```

---

## 5. Step 3: Accessing the Application

### 5.1 Open the Application in Browser
- **Home & Live Market Rates**: [http://localhost:8080/](http://localhost:8080/)
- **Login & Registration**: [http://localhost:8080/login.html](http://localhost:8080/login.html)
- **Role Dashboard**: [http://localhost:8080/dashboard.html](http://localhost:8080/dashboard.html)
- **REST API Endpoints**: [http://localhost:8080/api/markets](http://localhost:8080/api/markets)

### 5.2 Choosing Any Krushi Bajar Samiti (APMC)
- Click the **"🏛️ बाजार समिती निवडा / बदला (Choose Samiti)"** button in the header top bar or navbar.
- Select from prominent preloaded APMCs (Pune, Lasalgaon, Vashi, Nagpur, Kolhapur, Malvan, Azadpur Delhi, Unjha Gujarat, Indore MP, etc.).
- Or expand **"➕ आपल्या स्वतःच्या बाजार समितीचे नाव टाका"** and enter any local APMC name to activate it across the entire platform!

---

## 6. Default Test Accounts

| Role | Username / Mobile | Password | Name | Access Level |
| :--- | :--- | :--- | :--- | :--- |
| **Farmer (शेतकरी)** | `9822101010` (or `farmer_malvan`) | `farmer123` | बाबाजी सिताराम केरकर | Sale Request, Lot Tracking, Rate Approval, Receipts |
| **Staff (लिपिक)** | `clerk_malvan` | `clerk123` | सुरेश वसंत सामंत | Gate Entry, Weighbridge Slips, Quality Checks |
| **Supervisor (पर्यवेक्षक)** | `supervisor_malvan` | `super123` | दिनेश फ्रान्सिस फर्नांडिस | Slot Scheduling, Weighment Approval, Rate Quotes |
| **Admin (प्रशासक)** | `admin_malvan` | `admin123` | संजय गजानन देसाई | Price Publishing, Cash Counter Settlements, Audits |

---

## 7. File Structure Overview

```
├── backend/                                   # Java & Spring Boot Backend
│   ├── pom.xml                                # Maven build descriptor
│   └── src/main/
│       ├── java/com/krushibajarsamiti/
│       │   ├── KrushiBajarSamitiApplication.java
│       │   ├── config/WebMvcConfig.java       # Static resource routing
│       │   ├── config/SecurityConfig.java     # Security configuration
│       │   ├── controller/ApiController.java  # REST API endpoints
│       │   └── entity/Market.java             # Market entity
│       └── resources/
│           ├── application.properties         # Server & DB settings
│           └── static/                        # Served on localhost:8080
│               ├── index.html
│               ├── login.html
│               ├── dashboard.html
│               ├── css/style.css
│               └── js/app.js
│
├── frontend/                                  # Pure HTML, CSS, JS Frontend
│   ├── index.html                             # Landing page with market rates & APMC chooser
│   ├── login.html                             # Multi-role authentication & registration
│   ├── dashboard.html                         # Role-based operations & slips
│   ├── css/style.css                          # High-performance CSS styles
│   └── js/app.js                              # Complete vanilla JS business logic & state
│
├── database/                                  # Database Scripts
│   ├── schema.sql                             # Complete MySQL schema
│   └── malvan_seed.sql                        # All India master seed data
│
├── pom.xml                                    # Root Maven project descriptor
├── README.md                                  # Project overview
└── DEVELOPER_SETUP_GUIDE.md                   # This developer setup guide
```
