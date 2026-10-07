package com.krushibajarsamiti.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "markets")
public class Market {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "market_id")
    private Long marketId;

    @Column(name = "market_code", nullable = false, unique = true, length = 30)
    private String marketCode;

    @Column(name = "market_name", nullable = false, length = 120)
    private String marketName;

    @Column(name = "market_name_mr", nullable = false, length = 150)
    private String marketNameMr;

    @Column(nullable = false, length = 80)
    private String district;

    @Column(length = 80)
    private String state;

    @Column(nullable = false, length = 80)
    private String taluka;

    @Column(name = "location_address", nullable = false)
    private String locationAddress;

    @Column(name = "contact_phone", nullable = false, length = 20)
    private String contactPhone;

    @Column(name = "working_hours", nullable = false, length = 60)
    private String workingHours;

    public Market() {}

    public Long getMarketId() { return marketId; }
    public void setMarketId(Long marketId) { this.marketId = marketId; }

    public String getMarketCode() { return marketCode; }
    public void setMarketCode(String marketCode) { this.marketCode = marketCode; }

    public String getMarketName() { return marketName; }
    public void setMarketName(String marketName) { this.marketName = marketName; }

    public String getMarketNameMr() { return marketNameMr; }
    public void setMarketNameMr(String marketNameMr) { this.marketNameMr = marketNameMr; }

    public String getDistrict() { return district; }
    public void setDistrict(String district) { this.district = district; }

    public String getState() { return state; }
    public void setState(String state) { this.state = state; }

    public String getTaluka() { return taluka; }
    public void setTaluka(String taluka) { this.taluka = taluka; }

    public String getLocationAddress() { return locationAddress; }
    public void setLocationAddress(String locationAddress) { this.locationAddress = locationAddress; }

    public String getContactPhone() { return contactPhone; }
    public void setContactPhone(String contactPhone) { this.contactPhone = contactPhone; }

    public String getWorkingHours() { return workingHours; }
    public void setWorkingHours(String workingHours) { this.workingHours = workingHours; }
}
