package com.krushibajarsamiti.controller;

import com.krushibajarsamiti.entity.*;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class ApiController {

    // In-memory backing stores with Malvan seed data
    private final List<User> users = new ArrayList<>();
    private final List<Market> markets = new ArrayList<>();
    private final List<GrainType> grains = new ArrayList<>();
    private final List<MarketPrice> prices = new ArrayList<>();
    private final List<SaleRequest> requests = new ArrayList<>();
    private final List<QueueToken> tokens = new ArrayList<>();
    private final List<Lot> lots = new ArrayList<>();
    private final List<Weighment> weighments = new ArrayList<>();
    private final List<QualityCheck> qualities = new ArrayList<>();
    private final List<PurchaseOffer> offers = new ArrayList<>();
    private final List<Purchase> purchases = new ArrayList<>();
    private final List<Payment> payments = new ArrayList<>();
    private final List<Complaint> complaints = new ArrayList<>();
    private final List<AuditLog> auditLogs = new ArrayList<>();

    public ApiController() {
        initMalvanMasterData();
    }

    private void initMalvanMasterData() {
        // 1. Malvan Markets
        Market m1 = new Market();
        m1.setMarketId(1L);
        m1.setMarketCode("APMC-MLV-01");
        m1.setMarketName("Malvan Main Market Yard (Dhuriwada)");
        m1.setMarketNameMr("मालवण मुख्य कृषी बाजार यार्ड (धुरीवाडा/कुंभारमाठ)");
        m1.setDistrict("Sindhudurg");
        m1.setTaluka("Malvan");
        m1.setLocationAddress("Near ST Stand, Dhuriwada-Kumbharmath Road, Malvan, Sindhudurg 416606");
        m1.setContactPhone("02365-252040");
        m1.setWorkingHours("07:30 AM - 06:30 PM");
        markets.add(m1);

        Market m2 = new Market();
        m2.setMarketId(2L);
        m2.setMarketCode("APMC-KNK-02");
        m2.setMarketName("Kankavli Sub-Market Yard");
        m2.setMarketNameMr("कणकवली उप-बाजार यार्ड");
        m2.setDistrict("Sindhudurg");
        m2.setTaluka("Kankavli");
        m2.setLocationAddress("NH-66 Junction, Near APMC Complex, Kankavli 416602");
        m2.setContactPhone("02367-232180");
        m2.setWorkingHours("08:00 AM - 06:00 PM");
        markets.add(m2);

        Market m3 = new Market();
        m3.setMarketId(3L);
        m3.setMarketCode("APMC-KDL-03");
        m3.setMarketName("Kudal Sub-Market Yard");
        m3.setMarketNameMr("कुडाळ उप-बाजार यार्ड");
        m3.setDistrict("Sindhudurg");
        m3.setTaluka("Kudal");
        m3.setLocationAddress("MIDC Phase-1, Near Goods Shed, Kudal 416528");
        m3.setContactPhone("02362-222340");
        m3.setWorkingHours("08:00 AM - 06:00 PM");
        markets.add(m3);

        // 2. Malvan / Konkan Commodities
        addGrain(1L, "GRN-CSH", "Raw Cashew Nuts", "काजू बिया (सुके/ओले)", "Cash Crop", "QUINTAL", 9.0, 2.5, 1.5);
        addGrain(2L, "GRN-MNG", "Alphonso Mango (Devgad/Malvan)", "हापूस आंबा (मालवण/देवगड)", "Fruit", "CRATE", 12.0, 3.0, 1.0);
        addGrain(3L, "GRN-COC", "Mature Coconut (Dry/Copra)", "नारळ (सुके खोबरे / ओला)", "Plantation", "THOUSAND_PCS", 10.0, 3.0, 1.5);
        addGrain(4L, "GRN-RCE", "Konkan Paddy / Rice (Wada Kolam)", "भात / तांदूळ (वाडा कोलम)", "Cereal", "QUINTAL", 12.0, 2.5, 1.5);
        addGrain(5L, "GRN-KKM", "Dry Kokum / Aamsul", "कोकम (आमसूल)", "Spice", "QUINTAL", 14.0, 3.0, 2.0);
        addGrain(6L, "GRN-BTL", "Betel Nut / Arecanut (Supari)", "सुपारी", "Spice", "QUINTAL", 10.0, 2.0, 1.0);

        // 3. Daily Benchmark Prices (APMC Malvan)
        addPrice(1L, 1L, 1L, 11800.0, 12600.0, 13400.0, "up");
        addPrice(2L, 1L, 2L, 4200.0, 4800.0, 5600.0, "up");
        addPrice(3L, 1L, 3L, 2100.0, 2350.0, 2600.0, "stable");
        addPrice(4L, 1L, 4L, 2800.0, 3050.0, 3350.0, "stable");
        addPrice(5L, 1L, 5L, 8400.0, 8900.0, 9500.0, "up");
        addPrice(6L, 1L, 6L, 36000.0, 38500.0, 41000.0, "stable");

        // Initial Malvan Audit Log
        auditLogs.add(new AuditLog("SYSTEM_BOOT", "CORE", "APMC-MLV", "SYSTEM", "ROLE_ADMIN", "APMC Malvan Spring Boot Service initialized"));
    }

    private void addGrain(Long id, String code, String name, String nameMr, String cat, String unit, Double moist, Double dam, Double forn) {
        GrainType g = new GrainType();
        g.setGrainId(id);
        g.setGrainCode(code);
        g.setGrainName(name);
        g.setGrainNameMr(nameMr);
        g.setCategory(cat);
        g.setStandardUnit(unit);
        g.setFaqMoistureLimitPct(moist);
        g.setFaqDamagedLimitPct(dam);
        g.setFaqForeignMatterLimitPct(forn);
        grains.add(g);
    }

    private void addPrice(Long id, Long marketId, Long grainId, Double min, Double modal, Double max, String trend) {
        MarketPrice p = new MarketPrice();
        p.setPriceId(id);
        p.setMarketId(marketId);
        p.setGrainId(grainId);
        p.setMinPrice(min);
        p.setModalPrice(modal);
        p.setMaxPrice(max);
        p.setTrend(trend);
        prices.add(p);
    }

    // --- AUTHENTICATION ENDPOINTS ---
    @PostMapping("/auth/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String identifier = credentials.getOrDefault("identifier", "").trim().toLowerCase();
        String password = credentials.getOrDefault("password", "");

        for (User u : users) {
            boolean match = u.getUsername().equalsIgnoreCase(identifier)
                    || u.getMobileNumber().equalsIgnoreCase(identifier)
                    || (u.getRegistrationNumber() != null && u.getRegistrationNumber().equalsIgnoreCase(identifier));

            if (match && u.getPassword().equals(password)) {
                return ResponseEntity.ok(u);
            }
        }
        return ResponseEntity.status(401).body(Map.of("error", "Invalid credentials. Please register or verify details."));
    }

    @PostMapping("/auth/register-farmer")
    public ResponseEntity<?> registerFarmer(@RequestBody User newFarmer) {
        if (users.stream().anyMatch(u -> u.getUsername().equalsIgnoreCase(newFarmer.getUsername()))) {
            return ResponseEntity.badRequest().body(Map.of("error", "Username is already taken."));
        }
        long nextId = users.size() + 1;
        newFarmer.setUserId(nextId);
        newFarmer.setRole("ROLE_FARMER");
        newFarmer.setRegistrationNumber("MH-MLV-FMR-" + (1000 + nextId));
        if (newFarmer.getTaluka() == null) newFarmer.setTaluka("Malvan");
        if (newFarmer.getDistrict() == null) newFarmer.setDistrict("Sindhudurg");
        users.add(newFarmer);

        auditLogs.add(new AuditLog("FARMER_REGISTERED", "AUTH", newFarmer.getRegistrationNumber(), newFarmer.getUsername(), "ROLE_FARMER", "Self-registered at Malvan APMC"));
        return ResponseEntity.ok(newFarmer);
    }

    @PostMapping("/auth/register-admin")
    public ResponseEntity<?> registerAdmin(@RequestBody Map<String, Object> adminData) {
        String secKey = (String) adminData.getOrDefault("securityKey", "");
        if (!"APMC@MALVAN".equalsIgnoreCase(secKey) && !"ADMIN2026".equalsIgnoreCase(secKey)) {
            return ResponseEntity.badRequest().body(Map.of("error", "Invalid Directorate Security Key. Use APMC@MALVAN or ADMIN2026."));
        }

        User admin = new User();
        admin.setUserId((long) (users.size() + 1));
        admin.setUsername((String) adminData.get("username"));
        admin.setPassword((String) adminData.get("password"));
        admin.setFullName((String) adminData.get("fullName"));
        admin.setFullNameMr((String) adminData.getOrDefault("fullNameMr", adminData.get("fullName")));
        admin.setMobileNumber((String) adminData.get("mobileNumber"));
        admin.setRole("ROLE_ADMIN");
        admin.setVillage("Malvan Directorate Wing");
        admin.setTaluka("Malvan");
        admin.setDistrict("Sindhudurg");
        admin.setRegistrationNumber("MH-MLV-ADM-" + (1000 + admin.getUserId()));
        users.add(admin);

        auditLogs.add(new AuditLog("ADMIN_REGISTERED", "AUTH", admin.getRegistrationNumber(), admin.getUsername(), "ROLE_ADMIN", "Admin clearance approved"));
        return ResponseEntity.ok(admin);
    }

    // --- COMMODITIES & PRICES ---
    @GetMapping("/markets")
    public List<Market> getMarkets() { return markets; }

    @GetMapping("/grains")
    public List<GrainType> getGrains() { return grains; }

    @GetMapping("/prices")
    public List<MarketPrice> getPrices() { return prices; }

    @PutMapping("/prices/{priceId}")
    public ResponseEntity<?> updatePrice(@PathVariable Long priceId, @RequestBody MarketPrice updated) {
        for (MarketPrice p : prices) {
            if (p.getPriceId().equals(priceId)) {
                p.setMinPrice(updated.getMinPrice());
                p.setModalPrice(updated.getModalPrice());
                p.setMaxPrice(updated.getMaxPrice());
                p.setTrend(updated.getTrend());
                auditLogs.add(new AuditLog("PRICE_UPDATED", "MARKET", "PRC-" + priceId, "ADMIN", "ROLE_ADMIN", "Daily price revised"));
                return ResponseEntity.ok(p);
            }
        }
        return ResponseEntity.notFound().build();
    }

    // --- SALE REQUESTS ---
    @GetMapping("/requests")
    public List<SaleRequest> getRequests() { return requests; }

    @PostMapping("/requests")
    public ResponseEntity<SaleRequest> createRequest(@RequestBody SaleRequest req) {
        req.setRequestId((long) (requests.size() + 1));
        req.setRequestCode("REQ-MLV-" + String.format("%04d", req.getRequestId()));
        req.setStatus("PENDING");
        requests.add(0, req);
        auditLogs.add(new AuditLog("REQUEST_CREATED", "FARMER", req.getRequestCode(), req.getFarmerName(), "ROLE_FARMER", "Produce sale request logged"));
        return ResponseEntity.ok(req);
    }

    @PatchMapping("/requests/{id}/approve")
    public ResponseEntity<?> approveRequest(@PathVariable Long id, @RequestBody Map<String, String> schedule) {
        for (SaleRequest r : requests) {
            if (r.getRequestId().equals(id)) {
                r.setStatus("SCHEDULED");
                r.setScheduledDate(schedule.getOrDefault("scheduledDate", ""));
                r.setTimeSlot(schedule.getOrDefault("timeSlot", "09:00 AM - 11:00 AM"));
                r.setCollectionGate(schedule.getOrDefault("collectionGate", "Gate No. 1 (Malvan Main)"));
                auditLogs.add(new AuditLog("REQUEST_SCHEDULED", "SUPERVISOR", r.getRequestCode(), "SUPERVISOR", "ROLE_SUPERVISOR", "Arrival scheduled"));
                return ResponseEntity.ok(r);
            }
        }
        return ResponseEntity.notFound().build();
    }

    // --- GATE ARRIVALS & LOTS ---
    @PostMapping("/tokens")
    public ResponseEntity<QueueToken> createToken(@RequestBody Map<String, Object> data) {
        Long reqId = Long.valueOf(data.get("requestId").toString());
        String vehicle = data.getOrDefault("vehicleNumber", "MH-07-ML-1234").toString();

        SaleRequest req = requests.stream().filter(r -> r.getRequestId().equals(reqId)).findFirst().orElse(null);
        if (req == null) return ResponseEntity.badRequest().build();

        req.setStatus("ARRIVED");
        QueueToken t = new QueueToken();
        t.setTokenId((long) (tokens.size() + 1));
        t.setTokenNumber("TKN-MLV-" + String.format("%03d", t.getTokenId()));
        t.setRequestId(reqId);
        t.setFarmerName(req.getFarmerName());
        t.setVehicleNumber(vehicle);
        t.setArrivalGate("Malvan Heavy Scale Gate #01");
        t.setStatus("WAITING");
        tokens.add(0, t);

        // Auto create Central Lot
        Lot lot = new Lot();
        lot.setLotId((long) (lots.size() + 1));
        lot.setLotNumber("LOT-MLV-2026-" + String.format("%04d", lot.getLotId()));
        lot.setRequestId(reqId);
        lot.setTokenId(t.getTokenId());
        lot.setTokenNumber(t.getTokenNumber());
        lot.setFarmerId(req.getFarmerId());
        lot.setFarmerName(req.getFarmerName());
        lot.setFarmerMobile(req.getFarmerMobile());
        lot.setVillage(req.getVillageLocation());
        lot.setGrainId(req.getGrainId());
        lot.setGrainName(req.getGrainName());
        lot.setGrainNameMr(req.getGrainNameMr());
        lot.setVehicleNumber(vehicle);
        lot.setQrCode("QR-APMC-MLV-" + lot.getLotNumber());
        lot.setStatus("CREATED");
        lots.add(0, lot);

        auditLogs.add(new AuditLog("LOT_CREATED", "GATE", lot.getLotNumber(), "CLERK", "ROLE_STAFF", "Gate check-in complete"));
        return ResponseEntity.ok(t);
    }

    @GetMapping("/lots")
    public List<Lot> getLots() { return lots; }

    // --- WEIGHMENT & QUALITY ---
    @PostMapping("/weighments")
    public ResponseEntity<Weighment> recordWeighment(@RequestBody Map<String, Object> wData) {
        Long lotId = Long.valueOf(wData.get("lotId").toString());
        Double gross = Double.valueOf(wData.get("gross").toString());
        Double tare = Double.valueOf(wData.get("tare").toString());
        Double declared = Double.valueOf(wData.getOrDefault("declared", gross - tare).toString());

        Weighment w = new Weighment();
        w.setWeighmentId((long) (weighments.size() + 1));
        w.setLotId(lotId);
        w.setDeclaredQuantity(declared);
        w.setGrossWeight(gross);
        w.setTareWeight(tare);
        w.setNetActualWeight(gross - tare);
        w.setScaleIdentifier("Malvan Electronic Weighbridge #01");
        w.setWeighedByClerk("Clerk (Malvan APMC)");
        weighments.add(0, w);

        lots.stream().filter(l -> l.getLotId().equals(lotId)).findFirst().ifPresent(l -> l.setStatus("WEIGHED"));
        auditLogs.add(new AuditLog("WEIGHMENT_LOCKED", "SCALE", "WGH-" + w.getWeighmentId(), "CLERK", "ROLE_STAFF", "Certified net weight recorded"));
        return ResponseEntity.ok(w);
    }

    @PostMapping("/quality")
    public ResponseEntity<QualityCheck> recordQuality(@RequestBody Map<String, Object> qData) {
        Long lotId = Long.valueOf(qData.get("lotId").toString());
        QualityCheck q = new QualityCheck();
        q.setCheckId((long) (qualities.size() + 1));
        q.setLotId(lotId);
        q.setMoisturePercentage(Double.valueOf(qData.getOrDefault("moisture", 10.5).toString()));
        q.setDamagedPercentage(Double.valueOf(qData.getOrDefault("damaged", 2.0).toString()));
        q.setForeignMaterialPercentage(Double.valueOf(qData.getOrDefault("foreign", 1.0).toString()));
        q.setVisualAssessment(qData.getOrDefault("visual", "Clean Malvan authentic produce").toString());
        q.setAssignedGrade(qData.getOrDefault("grade", "GRADE_A").toString());
        q.setInspectionResult(qData.getOrDefault("result", "ACCEPTED").toString());
        q.setInspectorName("Inspector (APMC Malvan)");
        q.setInspectorRemarks(qData.getOrDefault("remarks", "FAQ standards certified").toString());
        qualities.add(0, q);

        lots.stream().filter(l -> l.getLotId().equals(lotId)).findFirst().ifPresent(l -> l.setStatus("INSPECTED"));
        auditLogs.add(new AuditLog("QUALITY_INSPECTED", "LAB", "QC-" + q.getCheckId(), "INSPECTOR", "ROLE_STAFF", "FAQ grading certified"));
        return ResponseEntity.ok(q);
    }

    // --- PURCHASE OFFERS & FORM-J ---
    @PostMapping("/offers")
    public ResponseEntity<PurchaseOffer> createOffer(@RequestBody Map<String, Object> oData) {
        Long lotId = Long.valueOf(oData.get("lotId").toString());
        Double rate = Double.valueOf(oData.get("rate").toString());

        Weighment w = weighments.stream().filter(wm -> wm.getLotId().equals(lotId)).findFirst().orElse(null);
        double netWeight = w != null ? w.getNetActualWeight() : 25.0;

        PurchaseOffer o = new PurchaseOffer();
        o.setOfferId((long) (offers.size() + 1));
        o.setOfferCode("OFR-MLV-" + String.format("%04d", o.getOfferId()));
        o.setLotId(lotId);
        o.setOfferedRatePerUnit(rate);
        o.setTotalOfferAmount(rate * netWeight);
        o.setCreatedBySupervisor("Supervisor (APMC Malvan)");
        o.setStatus("PENDING_FARMER_ACCEPTANCE");
        offers.add(0, o);

        lots.stream().filter(l -> l.getLotId().equals(lotId)).findFirst().ifPresent(l -> l.setStatus("OFFER_MADE"));
        auditLogs.add(new AuditLog("OFFER_SANCTIONED", "SUPERVISOR", o.getOfferCode(), "SUPERVISOR", "ROLE_SUPERVISOR", "Official procurement rate offered"));
        return ResponseEntity.ok(o);
    }

    @PostMapping("/offers/{id}/respond")
    public ResponseEntity<?> respondOffer(@PathVariable Long id, @RequestBody Map<String, Boolean> action) {
        boolean accept = action.getOrDefault("accept", true);
        PurchaseOffer o = offers.stream().filter(of -> of.getOfferId().equals(id)).findFirst().orElse(null);
        if (o == null) return ResponseEntity.notFound().build();

        if (accept) {
            o.setStatus("ACCEPTED_BY_FARMER");
            Lot lot = lots.stream().filter(l -> l.getLotId().equals(o.getLotId())).findFirst().orElse(null);
            Weighment w = weighments.stream().filter(wm -> wm.getLotId().equals(o.getLotId())).findFirst().orElse(null);

            double weight = w != null ? w.getNetActualWeight() : 25.0;
            double gross = o.getOfferedRatePerUnit() * weight;
            double cess = Math.round(gross * 0.0105);
            double handling = Math.round(weight * 14.5);
            double net = gross - cess - handling;

            // Generate Form-J Purchase Voucher
            Purchase p = new Purchase();
            p.setPurchaseId((long) (purchases.size() + 1));
            p.setPurchaseCode("FORM-J-MLV-2026-" + String.format("%04d", p.getPurchaseId()));
            p.setLotId(o.getLotId());
            p.setFarmerId(lot != null ? lot.getFarmerId() : 1L);
            p.setFarmerName(lot != null ? lot.getFarmerName() : "Farmer");
            p.setGrainName(lot != null ? lot.getGrainName() : "Produce");
            p.setGrainNameMr(lot != null ? lot.getGrainNameMr() : "शेतमाल");
            p.setVerifiedQuantity(weight);
            p.setApplicableRate(o.getOfferedRatePerUnit());
            p.setGrossAmount(gross);
            p.setDeductionsMandiCess(cess);
            p.setDeductionsHandlingUnloading(handling);
            p.setNetPayableAmount(net);
            purchases.add(0, p);

            // Generate APMC Mandi Cash Counter Payment Entry
            Payment pay = new Payment();
            pay.setPaymentId((long) (payments.size() + 1));
            pay.setPaymentReference("PAY-MLV-" + String.format("%04d", pay.getPaymentId()));
            pay.setPurchaseId(p.getPurchaseId());
            pay.setPurchaseCode(p.getPurchaseCode());
            pay.setFarmerId(p.getFarmerId());
            pay.setFarmerName(p.getFarmerName());
            pay.setGrossAmount(gross);
            pay.setTotalDeductions(cess + handling);
            pay.setNetAmount(net);
            pay.setPaymentMode("Mandi Cash Counter (रोख काऊंटर)");
            pay.setPaymentStatus("PENDING");
            payments.add(0, pay);

            if (lot != null) lot.setStatus("PURCHASED");
            auditLogs.add(new AuditLog("PURCHASE_CONFIRMED", "VOUCHER", p.getPurchaseCode(), o.getCreatedBySupervisor(), "ROLE_SUPERVISOR", "Form-J voucher issued"));
        } else {
            o.setStatus("REJECTED_BY_FARMER");
        }
        return ResponseEntity.ok(o);
    }

    // --- APMC CASH COUNTER PAYMENTS ---
    @GetMapping("/payments")
    public List<Payment> getPayments() { return payments; }

    @PostMapping("/payments/{id}/disburse-cash")
    public ResponseEntity<?> disburseCash(@PathVariable Long id) {
        for (Payment p : payments) {
            if (p.getPaymentId().equals(id)) {
                p.setPaymentStatus("PAID");
                p.setPaymentDate(LocalDateTime.now());
                p.setDisbursementReference("MLV-CASH-VCHR-" + (100000 + id));
                auditLogs.add(new AuditLog("PAYMENT_CASH_DISBURSED", "CASHIER", p.getDisbursementReference(), "ADMIN", "ROLE_ADMIN", "Cash settled at APMC Malvan counter"));
                return ResponseEntity.ok(p);
            }
        }
        return ResponseEntity.notFound().build();
    }

    // --- AUDIT TRAIL ---
    @GetMapping("/audit-logs")
    public List<AuditLog> getAuditLogs() { return auditLogs; }
}
