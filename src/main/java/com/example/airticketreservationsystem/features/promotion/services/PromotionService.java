package com.example.airticketreservationsystem.features.promotion.services;

import com.example.airticketreservationsystem.features.promotion.dtos.PromotionRequestDTO;
import com.example.airticketreservationsystem.features.promotion.dtos.PromotionResponseDTO;
import com.example.airticketreservationsystem.features.promotion.models.Promotion;
import com.example.airticketreservationsystem.features.promotion.repos.PromotionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class PromotionService {

    private final PromotionRepository promotionRepository;

    @Autowired
    public PromotionService(PromotionRepository promotionRepository) {
        this.promotionRepository = promotionRepository;
    }

    public PromotionResponseDTO createPromotion(PromotionRequestDTO promotionRequestDTO) {
        // Check if coupon code already exists
        if (promotionRepository.existsByCouponCodeAndIsDeletedFalse(promotionRequestDTO.getCouponCode())) {
            throw new RuntimeException("Coupon code already exists");
        }

        // Create promotion
        Promotion promotion = new Promotion();
        promotion.setCouponCode(promotionRequestDTO.getCouponCode());
        promotion.setTitle(promotionRequestDTO.getTitle());
        promotion.setDescription(promotionRequestDTO.getDescription());
        promotion.setIsActive(promotionRequestDTO.getIsActive());
        promotion.setDiscountAmount(promotionRequestDTO.getDiscountAmount());
        promotion.setIsDeleted(false);
        promotion.setCreatedAt(LocalDateTime.now());
        promotion.setUpdatedAt(LocalDateTime.now());

        // Save promotion
        Promotion savedPromotion = promotionRepository.save(promotion);

        // Create response
        return new PromotionResponseDTO(savedPromotion);
    }

    public List<PromotionResponseDTO> getAllPromotions() {
        List<Promotion> promotions = promotionRepository.findByIsDeletedFalse();
        return promotions.stream()
                .map(PromotionResponseDTO::new)
                .collect(Collectors.toList());
    }

    public PromotionResponseDTO getPromotionById(Long id) {
        Promotion promotion = promotionRepository.findByIdAndIsDeletedFalse(id);
        if (promotion == null) {
            throw new RuntimeException("Promotion not found");
        }
        return new PromotionResponseDTO(promotion);
    }

    public PromotionResponseDTO getPromotionByCouponCode(String couponCode) {
        Promotion promotion = promotionRepository.findByCouponCodeAndIsDeletedFalse(couponCode);
        if (promotion == null) {
            throw new RuntimeException("Promotion not found");
        }
        return new PromotionResponseDTO(promotion);
    }

    public List<PromotionResponseDTO> getActivePromotions() {
        List<Promotion> promotions = promotionRepository.findByIsActiveAndIsDeletedFalse(true);
        return promotions.stream()
                .map(PromotionResponseDTO::new)
                .collect(Collectors.toList());
    }

    public PromotionResponseDTO updatePromotion(Long id, PromotionRequestDTO promotionRequestDTO) {
        Promotion promotion = promotionRepository.findByIdAndIsDeletedFalse(id);
        if (promotion == null) {
            throw new RuntimeException("Promotion not found");
        }

        // Check if coupon code already exists and it's not the current promotion
        if (!promotion.getCouponCode().equals(promotionRequestDTO.getCouponCode()) && 
            promotionRepository.existsByCouponCodeAndIsDeletedFalse(promotionRequestDTO.getCouponCode())) {
            throw new RuntimeException("Coupon code already exists");
        }

        // Update promotion details
        promotion.setCouponCode(promotionRequestDTO.getCouponCode());
        promotion.setTitle(promotionRequestDTO.getTitle());
        promotion.setDescription(promotionRequestDTO.getDescription());
        promotion.setIsActive(promotionRequestDTO.getIsActive());
        promotion.setDiscountAmount(promotionRequestDTO.getDiscountAmount());
        promotion.setUpdatedAt(LocalDateTime.now());

        // Save updated promotion
        Promotion updatedPromotion = promotionRepository.save(promotion);

        // Create response
        return new PromotionResponseDTO(updatedPromotion);
    }

    public void deletePromotion(Long id) {
        Promotion promotion = promotionRepository.findByIdAndIsDeletedFalse(id);
        if (promotion == null) {
            throw new RuntimeException("Promotion not found");
        }

        // Soft delete
        promotion.setIsDeleted(true);
        promotion.setUpdatedAt(LocalDateTime.now());
        promotionRepository.save(promotion);
    }

    public PromotionResponseDTO togglePromotionStatus(Long id) {
        Promotion promotion = promotionRepository.findByIdAndIsDeletedFalse(id);
        if (promotion == null) {
            throw new RuntimeException("Promotion not found");
        }

        // Toggle active status
        promotion.setIsActive(!promotion.getIsActive());
        promotion.setUpdatedAt(LocalDateTime.now());
        
        // Save updated promotion
        Promotion updatedPromotion = promotionRepository.save(promotion);

        // Create response
        return new PromotionResponseDTO(updatedPromotion);
    }
}