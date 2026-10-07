package com.krushibajarsamiti.repository;

import com.krushibajarsamiti.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

public interface Repositories {
    // Aggregator container interface
}

@Repository
interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUsername(String username);
    Optional<User> findByMobileNumber(String mobileNumber);
    Optional<User> findByRegistrationNumber(String registrationNumber);
    boolean existsByUsername(String username);
}

@Repository
interface MarketRepository extends JpaRepository<Market, Long> {
    Optional<Market> findByMarketCode(String marketCode);
}

@Repository
interface GrainTypeRepository extends JpaRepository<GrainType, Long> {
    Optional<GrainType> findByGrainCode(String grainCode);
}

@Repository
interface MarketPriceRepository extends JpaRepository<MarketPrice, Long> {
    List<MarketPrice> findByMarketId(Long marketId);
}

@Repository
interface SaleRequestRepository extends JpaRepository<SaleRequest, Long> {
    List<SaleRequest> findByFarmerId(Long farmerId);
    List<SaleRequest> findByStatus(String status);
}

@Repository
interface QueueTokenRepository extends JpaRepository<QueueToken, Long> {
    Optional<QueueToken> findByTokenNumber(String tokenNumber);
}

@Repository
interface LotRepository extends JpaRepository<Lot, Long> {
    Optional<Lot> findByLotNumber(String lotNumber);
    List<Lot> findByFarmerId(Long farmerId);
}

@Repository
interface WeighmentRepository extends JpaRepository<Weighment, Long> {
    Optional<Weighment> findByLotId(Long lotId);
}

@Repository
interface QualityCheckRepository extends JpaRepository<QualityCheck, Long> {
    Optional<QualityCheck> findByLotId(Long lotId);
}

@Repository
interface PurchaseOfferRepository extends JpaRepository<PurchaseOffer, Long> {
    Optional<PurchaseOffer> findByLotId(Long lotId);
}

@Repository
interface PurchaseRepository extends JpaRepository<Purchase, Long> {
    List<Purchase> findByFarmerId(Long farmerId);
    Optional<Purchase> findByLotId(Long lotId);
}

@Repository
interface PaymentRepository extends JpaRepository<Payment, Long> {
    List<Payment> findByFarmerId(Long farmerId);
    Optional<Payment> findByPurchaseId(Long purchaseId);
}

@Repository
interface ComplaintRepository extends JpaRepository<Complaint, Long> {
    List<Complaint> findByFarmerId(Long farmerId);
}

@Repository
interface AuditLogRepository extends JpaRepository<AuditLog, Long> {
    List<AuditLog> findAllByOrderByTimestampDesc();
}
