package com.krushibajarsamiti.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "lots")
public class Lot {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "lot_id")
    private Long lotId;

    @Column(name = "lot_number", nullable = false, unique = true)
    private String lotNumber;

    @Column(name = "request_id", nullable = false)
    private Long requestId;

    @Column(name = "token_id", nullable = false)
    private Long tokenId;

    @Column(name = "token_number", nullable = false)
    private String tokenNumber;

    @Column(name = "farmer_id", nullable = false)
    private Long farmerId;

    @Column(name = "farmer_name", nullable = false)
    private String farmerName;

    @Column(name = "farmer_mobile", nullable = false)
    private String farmerMobile;

    private String village;

    @Column(name = "grain_id", nullable = false)
    private Long grainId;

    @Column(name = "grain_name", nullable = false)
    private String grainName;

    @Column(name = "grain_name_mr", nullable = false)
    private String grainNameMr;

    @Column(name = "vehicle_number", nullable = false)
    private String vehicleNumber;

    @Column(name = "qr_code", nullable = false)
    private String qrCode;

    private String status = "CREATED"; // CREATED, WEIGHED, INSPECTED, OFFER_MADE, PURCHASED

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    public Lot() {}

    public Long getLotId() { return lotId; }
    public void setLotId(Long lotId) { this.lotId = lotId; }

    public String getLotNumber() { return lotNumber; }
    public void setLotNumber(String lotNumber) { this.lotNumber = lotNumber; }

    public Long getRequestId() { return requestId; }
    public void setRequestId(Long requestId) { this.requestId = requestId; }

    public Long getTokenId() { return tokenId; }
    public void setTokenId(Long tokenId) { this.tokenId = tokenId; }

    public String getTokenNumber() { return tokenNumber; }
    public void setTokenNumber(String tokenNumber) { this.tokenNumber = tokenNumber; }

    public Long getFarmerId() { return farmerId; }
    public void setFarmerId(Long farmerId) { this.farmerId = farmerId; }

    public String getFarmerName() { return farmerName; }
    public void setFarmerName(String farmerName) { this.farmerName = farmerName; }

    public String getFarmerMobile() { return farmerMobile; }
    public void setFarmerMobile(String farmerMobile) { this.farmerMobile = farmerMobile; }

    public String getVillage() { return village; }
    public void setVillage(String village) { this.village = village; }

    public Long getGrainId() { return grainId; }
    public void setGrainId(Long grainId) { this.grainId = grainId; }

    public String getGrainName() { return grainName; }
    public void setGrainName(String grainName) { this.grainName = grainName; }

    public String getGrainNameMr() { return grainNameMr; }
    public void setGrainNameMr(String grainNameMr) { this.grainNameMr = grainNameMr; }

    public String getVehicleNumber() { return vehicleNumber; }
    public void setVehicleNumber(String vehicleNumber) { this.vehicleNumber = vehicleNumber; }

    public String getQrCode() { return qrCode; }
    public void setQrCode(String qrCode) { this.qrCode = qrCode; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
