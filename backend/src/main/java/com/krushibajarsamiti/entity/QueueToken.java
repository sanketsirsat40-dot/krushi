package com.krushibajarsamiti.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "queue_tokens")
public class QueueToken {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "token_id")
    private Long tokenId;

    @Column(name = "token_number", nullable = false, unique = true)
    private String tokenNumber;

    @Column(name = "request_id", nullable = false)
    private Long requestId;

    @Column(name = "farmer_name", nullable = false)
    private String farmerName;

    @Column(name = "vehicle_number", nullable = false)
    private String vehicleNumber;

    @Column(name = "arrival_gate", nullable = false)
    private String arrivalGate;

    private String status = "WAITING"; // WAITING, CALLED, WEIGHING, COMPLETED

    @Column(name = "arrival_time")
    private LocalDateTime arrivalTime = LocalDateTime.now();

    public QueueToken() {}

    public Long getTokenId() { return tokenId; }
    public void setTokenId(Long tokenId) { this.tokenId = tokenId; }

    public String getTokenNumber() { return tokenNumber; }
    public void setTokenNumber(String tokenNumber) { this.tokenNumber = tokenNumber; }

    public Long getRequestId() { return requestId; }
    public void setRequestId(Long requestId) { this.requestId = requestId; }

    public String getFarmerName() { return farmerName; }
    public void setFarmerName(String farmerName) { this.farmerName = farmerName; }

    public String getVehicleNumber() { return vehicleNumber; }
    public void setVehicleNumber(String vehicleNumber) { this.vehicleNumber = vehicleNumber; }

    public String getArrivalGate() { return arrivalGate; }
    public void setArrivalGate(String arrivalGate) { this.arrivalGate = arrivalGate; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public LocalDateTime getArrivalTime() { return arrivalTime; }
    public void setArrivalTime(LocalDateTime arrivalTime) { this.arrivalTime = arrivalTime; }
}
