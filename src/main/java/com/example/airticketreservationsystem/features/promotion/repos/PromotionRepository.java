package com.example.airticketreservationsystem.features.promotion.repos;

import com.example.airticketreservationsystem.features.promotion.models.Promotion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PromotionRepository extends JpaRepository<Promotion, Long> {
    
    // Find all non-deleted promotions
    List<Promotion> findByIsDeletedFalse();
    
    // Find promotion by ID and not deleted
    Promotion findByIdAndIsDeletedFalse(Long id);
    
    // Find promotion by coupon code and not deleted
    Promotion findByCouponCodeAndIsDeletedFalse(String couponCode);
    
    // Find active and non-deleted promotions
    List<Promotion> findByIsActiveAndIsDeletedFalse(Boolean isActive);
    
    // Check if coupon code exists and not deleted
    boolean existsByCouponCodeAndIsDeletedFalse(String couponCode);
}