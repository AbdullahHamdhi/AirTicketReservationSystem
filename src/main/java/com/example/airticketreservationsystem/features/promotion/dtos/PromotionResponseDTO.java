package com.example.airticketreservationsystem.features.promotion.dtos;

import com.example.airticketreservationsystem.features.promotion.models.Promotion;

import java.time.LocalDateTime;

public class PromotionResponseDTO {

    private Long id;
    private String couponCode;
    private String title;
    private String description;
    private Boolean isActive;
    private Double discountAmount;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    // Default constructor
    public PromotionResponseDTO() {
    }

    // Constructor from entity
    public PromotionResponseDTO(Promotion promotion) {
        this.id = promotion.getId();
        this.couponCode = promotion.getCouponCode();
        this.title = promotion.getTitle();
        this.description = promotion.getDescription();
        this.isActive = promotion.getIsActive();
        this.discountAmount = promotion.getDiscountAmount();
        this.createdAt = promotion.getCreatedAt();
        this.updatedAt = promotion.getUpdatedAt();
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCouponCode() {
        return couponCode;
    }

    public void setCouponCode(String couponCode) {
        this.couponCode = couponCode;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Boolean getIsActive() {
        return isActive;
    }

    public void setIsActive(Boolean isActive) {
        this.isActive = isActive;
    }

    public Double getDiscountAmount() {
        return discountAmount;
    }

    public void setDiscountAmount(Double discountAmount) {
        this.discountAmount = discountAmount;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}