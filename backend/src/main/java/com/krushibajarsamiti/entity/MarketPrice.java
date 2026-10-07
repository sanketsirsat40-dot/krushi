package com.krushibajarsamiti.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "market_prices")
public class MarketPrice {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "price_id")
    private Long priceId;

    @Column(name = "market_id", nullable = false)
    private Long marketId;

    @Column(name = "grain_id", nullable = false)
    private Long grainId;

    @Column(name = "min_price", nullable = false)
    private Double minPrice;

    @Column(name = "modal_price", nullable = false)
    private Double modalPrice;

    @Column(name = "max_price", nullable = false)
    private Double maxPrice;

    @Column(name = "effective_date", nullable = false)
    private LocalDate effectiveDate = LocalDate.now();

    @Column(length = 20)
    private String trend = "stable"; // up, down, stable

    @Column(name = "is_published")
    private Boolean isPublished = true;

    public MarketPrice() {}

    public Long getPriceId() { return priceId; }
    public void setPriceId(Long priceId) { this.priceId = priceId; }

    public Long getMarketId() { return marketId; }
    public void setMarketId(Long marketId) { this.marketId = marketId; }

    public Long getGrainId() { return grainId; }
    public void setGrainId(Long grainId) { this.grainId = grainId; }

    public Double getMinPrice() { return minPrice; }
    public void setMinPrice(Double minPrice) { this.minPrice = minPrice; }

    public Double getModalPrice() { return modalPrice; }
    public void setModalPrice(Double modalPrice) { this.modalPrice = modalPrice; }

    public Double getMaxPrice() { return maxPrice; }
    public void setMaxPrice(Double maxPrice) { this.maxPrice = maxPrice; }

    public LocalDate getEffectiveDate() { return effectiveDate; }
    public void setEffectiveDate(LocalDate effectiveDate) { this.effectiveDate = effectiveDate; }

    public String getTrend() { return trend; }
    public void setTrend(String trend) { this.trend = trend; }

    public Boolean getIsPublished() { return isPublished; }
    public void setIsPublished(Boolean isPublished) { this.isPublished = isPublished; }
}
