package com.krushibajarsamiti.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "purchases")
public class Purchase {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "purchase_id")
    private Long purchaseId;

    @Column(name = "purchase_code", nullable = false, unique = true)
    private String purchaseCode;

    @Column(name = "lot_id", nullable = false, unique = true)
    private Long lotId;

    @Column(name = "farmer_id", nullable = false)
    private Long farmerId;

    @Column(name = "farmer_name", nullable = false)
    private String farmerName;

    @Column(name = "grain_name", nullable = false)
    private String grainName;

    @Column(name = "grain_name_mr", nullable = false)
    private String grainNameMr;

    @Column(name = "verified_quantity", nullable = false)
    private Double verifiedQuantity;

    @Column(name = "applicable_rate", nullable = false)
    private Double applicableRate;

    @Column(name = "gross_amount", nullable = false)
    private Double grossAmount;

    @Column(name = "deductions_mandi_cess", nullable = false)
    private Double deductionsMandiCess;

    @Column(name = "deductions_handling_unloading", nullable = false)
    private Double deductionsHandlingUnloading;

    @Column(name = "net_payable_amount", nullable = false)
    private Double netPayableAmount;

    @Column(name = "purchase_date")
    private LocalDateTime purchaseDate = LocalDateTime.now();

    private String status = "CONFIRMED";

    public Purchase() {}

    public Long getPurchaseId() { return purchaseId; }
    public void setPurchaseId(Long purchaseId) { this.purchaseId = purchaseId; }

    public String getPurchaseCode() { return purchaseCode; }
    public void setPurchaseCode(String purchaseCode) { this.purchaseCode = purchaseCode; }

    public Long getLotId() { return lotId; }
    public void setLotId(Long lotId) { this.lotId = lotId; }

    public Long getFarmerId() { return farmerId; }
    public void setFarmerId(Long farmerId) { this.farmerId = farmerId; }

    public String getFarmerName() { return farmerName; }
    public void setFarmerName(String farmerName) { this.farmerName = farmerName; }

    public String getGrainName() { return grainName; }
    public void setGrainName(String grainName) { this.grainName = grainName; }

    public String getGrainNameMr() { return grainNameMr; }
    public void setGrainNameMr(String grainNameMr) { this.grainNameMr = grainNameMr; }

    public Double getVerifiedQuantity() { return verifiedQuantity; }
    public void setVerifiedQuantity(Double verifiedQuantity) { this.verifiedQuantity = verifiedQuantity; }

    public Double getApplicableRate() { return applicableRate; }
    public void setApplicableRate(Double applicableRate) { this.applicableRate = applicableRate; }

    public Double getGrossAmount() { return grossAmount; }
    public void setGrossAmount(Double grossAmount) { this.grossAmount = grossAmount; }

    public Double getDeductionsMandiCess() { return deductionsMandiCess; }
    public void setDeductionsMandiCess(Double deductionsMandiCess) { this.deductionsMandiCess = deductionsMandiCess; }

    public Double getDeductionsHandlingUnloading() { return deductionsHandlingUnloading; }
    public void setDeductionsHandlingUnloading(Double deductionsHandlingUnloading) { this.deductionsHandlingUnloading = deductionsHandlingUnloading; }

    public Double getNetPayableAmount() { return netPayableAmount; }
    public void setNetPayableAmount(Double netPayableAmount) { this.netPayableAmount = netPayableAmount; }

    public LocalDateTime getPurchaseDate() { return purchaseDate; }
    public void setPurchaseDate(LocalDateTime purchaseDate) { this.purchaseDate = purchaseDate; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
