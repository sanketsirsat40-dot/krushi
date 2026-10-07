package com.krushibajarsamiti.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "sale_requests")
public class SaleRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "request_id")
    private Long requestId;

    @Column(name = "request_code", nullable = false, unique = true)
    private String requestCode;

    @Column(name = "farmer_id", nullable = false)
    private Long farmerId;

    @Column(name = "farmer_name", nullable = false)
    private String farmerName;

    @Column(name = "farmer_mobile", nullable = false)
    private String farmerMobile;

    @Column(name = "market_id", nullable = false)
    private Long marketId;

    @Column(name = "grain_id", nullable = false)
    private Long grainId;

    @Column(name = "grain_name", nullable = false)
    private String grainName;

    @Column(name = "grain_name_mr", nullable = false)
    private String grainNameMr;

    @Column(name = "approx_quantity", nullable = false)
    private Double approxQuantity;

    private String unit = "QUINTAL";

    @Column(name = "expected_price_per_unit")
    private Double expectedPricePerUnit;

    @Column(name = "crop_year")
    private String cropYear;

    @Column(name = "expected_selling_date")
    private String expectedSellingDate;

    @Column(name = "village_location")
    private String villageLocation;

    private String remarks;

    @Column(nullable = false)
    private String status = "PENDING"; // PENDING, SCHEDULED, APPROVED, REJECTED, COMPLETED

    @Column(name = "scheduled_date")
    private String scheduledDate;

    @Column(name = "time_slot")
    private String timeSlot;

    @Column(name = "collection_gate")
    private String collectionGate;

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    public SaleRequest() {}

    public Long getRequestId() { return requestId; }
    public void setRequestId(Long requestId) { this.requestId = requestId; }

    public String getRequestCode() { return requestCode; }
    public void setRequestCode(String requestCode) { this.requestCode = requestCode; }

    public Long getFarmerId() { return farmerId; }
    public void setFarmerId(Long farmerId) { this.farmerId = farmerId; }

    public String getFarmerName() { return farmerName; }
    public void setFarmerName(String farmerName) { this.farmerName = farmerName; }

    public String getFarmerMobile() { return farmerMobile; }
    public void setFarmerMobile(String farmerMobile) { this.farmerMobile = farmerMobile; }

    public Long getMarketId() { return marketId; }
    public void setMarketId(Long marketId) { this.marketId = marketId; }

    public Long getGrainId() { return grainId; }
    public void setGrainId(Long grainId) { this.grainId = grainId; }

    public String getGrainName() { return grainName; }
    public void setGrainName(String grainName) { this.grainName = grainName; }

    public String getGrainNameMr() { return grainNameMr; }
    public void setGrainNameMr(String grainNameMr) { this.grainNameMr = grainNameMr; }

    public Double getApproxQuantity() { return approxQuantity; }
    public void setApproxQuantity(Double approxQuantity) { this.approxQuantity = approxQuantity; }

    public String getUnit() { return unit; }
    public void setUnit(String unit) { this.unit = unit; }

    public Double getExpectedPricePerUnit() { return expectedPricePerUnit; }
    public void setExpectedPricePerUnit(Double expectedPricePerUnit) { this.expectedPricePerUnit = expectedPricePerUnit; }

    public String getCropYear() { return cropYear; }
    public void setCropYear(String cropYear) { this.cropYear = cropYear; }

    public String getExpectedSellingDate() { return expectedSellingDate; }
    public void setExpectedSellingDate(String expectedSellingDate) { this.expectedSellingDate = expectedSellingDate; }

    public String getVillageLocation() { return villageLocation; }
    public void setVillageLocation(String villageLocation) { this.villageLocation = villageLocation; }

    public String getRemarks() { return remarks; }
    public void setRemarks(String remarks) { this.remarks = remarks; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getScheduledDate() { return scheduledDate; }
    public void setScheduledDate(String scheduledDate) { this.scheduledDate = scheduledDate; }

    public String getTimeSlot() { return timeSlot; }
    public void setTimeSlot(String timeSlot) { this.timeSlot = timeSlot; }

    public String getCollectionGate() { return collectionGate; }
    public void setCollectionGate(String collectionGate) { this.collectionGate = collectionGate; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
