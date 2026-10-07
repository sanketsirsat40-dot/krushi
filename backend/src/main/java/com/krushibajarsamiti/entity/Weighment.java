package com.krushibajarsamiti.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "weighments")
public class Weighment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "weighment_id")
    private Long weighmentId;

    @Column(name = "lot_id", nullable = false, unique = true)
    private Long lotId;

    @Column(name = "declared_quantity", nullable = false)
    private Double declaredQuantity;

    @Column(name = "gross_weight", nullable = false)
    private Double grossWeight;

    @Column(name = "tare_weight", nullable = false)
    private Double tareWeight;

    @Column(name = "net_actual_weight", nullable = false)
    private Double netActualWeight;

    @Column(name = "scale_identifier", nullable = false)
    private String scaleIdentifier;

    @Column(name = "weighed_by_clerk", nullable = false)
    private String weighedByClerk;

    @Column(name = "weighed_at")
    private LocalDateTime weighedAt = LocalDateTime.now();

    @Column(name = "is_locked")
    private Boolean isLocked = true;

    @Column(name = "correction_pending")
    private Boolean correctionPending = false;

    @Column(name = "proposed_correction_weight")
    private Double proposedCorrectionWeight;

    @Column(name = "correction_reason")
    private String correctionReason;

    public Weighment() {}

    public Long getWeighmentId() { return weighmentId; }
    public void setWeighmentId(Long weighmentId) { this.weighmentId = weighmentId; }

    public Long getLotId() { return lotId; }
    public void setLotId(Long lotId) { this.lotId = lotId; }

    public Double getDeclaredQuantity() { return declaredQuantity; }
    public void setDeclaredQuantity(Double declaredQuantity) { this.declaredQuantity = declaredQuantity; }

    public Double getGrossWeight() { return grossWeight; }
    public void setGrossWeight(Double grossWeight) { this.grossWeight = grossWeight; }

    public Double getTareWeight() { return tareWeight; }
    public void setTareWeight(Double tareWeight) { this.tareWeight = tareWeight; }

    public Double getNetActualWeight() { return netActualWeight; }
    public void setNetActualWeight(Double netActualWeight) { this.netActualWeight = netActualWeight; }

    public String getScaleIdentifier() { return scaleIdentifier; }
    public void setScaleIdentifier(String scaleIdentifier) { this.scaleIdentifier = scaleIdentifier; }

    public String getWeighedByClerk() { return weighedByClerk; }
    public void setWeighedByClerk(String weighedByClerk) { this.weighedByClerk = weighedByClerk; }

    public LocalDateTime getWeighedAt() { return weighedAt; }
    public void setWeighedAt(LocalDateTime weighedAt) { this.weighedAt = weighedAt; }

    public Boolean getIsLocked() { return isLocked; }
    public void setIsLocked(Boolean isLocked) { this.isLocked = isLocked; }

    public Boolean getCorrectionPending() { return correctionPending; }
    public void setCorrectionPending(Boolean correctionPending) { this.correctionPending = correctionPending; }

    public Double getProposedCorrectionWeight() { return proposedCorrectionWeight; }
    public void setProposedCorrectionWeight(Double proposedCorrectionWeight) { this.proposedCorrectionWeight = proposedCorrectionWeight; }

    public String getCorrectionReason() { return correctionReason; }
    public void setCorrectionReason(String correctionReason) { this.correctionReason = correctionReason; }
}
