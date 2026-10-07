package com.krushibajarsamiti.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "purchase_offers")
public class PurchaseOffer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "offer_id")
    private Long offerId;

    @Column(name = "offer_code", nullable = false, unique = true)
    private String offerCode;

    @Column(name = "lot_id", nullable = false, unique = true)
    private Long lotId;

    @Column(name = "offered_rate_per_unit", nullable = false)
    private Double offeredRatePerUnit;

    @Column(name = "total_offer_amount", nullable = false)
    private Double totalOfferAmount;

    @Column(name = "offer_type")
    private String offerType = "FIXED_COMMITTEE_PRICE";

    private String status = "PENDING_FARMER_ACCEPTANCE"; // PENDING_FARMER_ACCEPTANCE, ACCEPTED_BY_FARMER, REJECTED_BY_FARMER

    @Column(name = "created_by_supervisor", nullable = false)
    private String createdBySupervisor;

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    public PurchaseOffer() {}

    public Long getOfferId() { return offerId; }
    public void setOfferId(Long offerId) { this.offerId = offerId; }

    public String getOfferCode() { return offerCode; }
    public void setOfferCode(String offerCode) { this.offerCode = offerCode; }

    public Long getLotId() { return lotId; }
    public void setLotId(Long lotId) { this.lotId = lotId; }

    public Double getOfferedRatePerUnit() { return offeredRatePerUnit; }
    public void setOfferedRatePerUnit(Double offeredRatePerUnit) { this.offeredRatePerUnit = offeredRatePerUnit; }

    public Double getTotalOfferAmount() { return totalOfferAmount; }
    public void setTotalOfferAmount(Double totalOfferAmount) { this.totalOfferAmount = totalOfferAmount; }

    public String getOfferType() { return offerType; }
    public void setOfferType(String offerType) { this.offerType = offerType; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getCreatedBySupervisor() { return createdBySupervisor; }
    public void setCreatedBySupervisor(String createdBySupervisor) { this.createdBySupervisor = createdBySupervisor; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
