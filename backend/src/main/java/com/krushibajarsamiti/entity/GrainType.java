package com.krushibajarsamiti.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "grain_types")
public class GrainType {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "grain_id")
    private Long grainId;

    @Column(name = "grain_code", nullable = false, unique = true, length = 30)
    private String grainCode;

    @Column(name = "grain_name", nullable = false, length = 100)
    private String grainName;

    @Column(name = "grain_name_mr", nullable = false, length = 120)
    private String grainNameMr;

    @Column(nullable = false, length = 50)
    private String category;

    @Column(name = "standard_unit", length = 20)
    private String standardUnit = "QUINTAL";

    @Column(name = "faq_moisture_limit_pct")
    private Double faqMoistureLimitPct;

    @Column(name = "faq_damaged_limit_pct")
    private Double faqDamagedLimitPct;

    @Column(name = "faq_foreign_matter_limit_pct")
    private Double faqForeignMatterLimitPct;

    public GrainType() {}

    public Long getGrainId() { return grainId; }
    public void setGrainId(Long grainId) { this.grainId = grainId; }

    public String getGrainCode() { return grainCode; }
    public void setGrainCode(String grainCode) { this.grainCode = grainCode; }

    public String getGrainName() { return grainName; }
    public void setGrainName(String grainName) { this.grainName = grainName; }

    public String getGrainNameMr() { return grainNameMr; }
    public void setGrainNameMr(String grainNameMr) { this.grainNameMr = grainNameMr; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getStandardUnit() { return standardUnit; }
    public void setStandardUnit(String standardUnit) { this.standardUnit = standardUnit; }

    public Double getFaqMoistureLimitPct() { return faqMoistureLimitPct; }
    public void setFaqMoistureLimitPct(Double faqMoistureLimitPct) { this.faqMoistureLimitPct = faqMoistureLimitPct; }

    public Double getFaqDamagedLimitPct() { return faqDamagedLimitPct; }
    public void setFaqDamagedLimitPct(Double faqDamagedLimitPct) { this.faqDamagedLimitPct = faqDamagedLimitPct; }

    public Double getFaqForeignMatterLimitPct() { return faqForeignMatterLimitPct; }
    public void setFaqForeignMatterLimitPct(Double faqForeignMatterLimitPct) { this.faqForeignMatterLimitPct = faqForeignMatterLimitPct; }
}
