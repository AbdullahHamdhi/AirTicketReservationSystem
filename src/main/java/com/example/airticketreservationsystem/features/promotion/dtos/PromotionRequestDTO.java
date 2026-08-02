package com.example.airticketreservationsystem.features.promotion.dtos;

public class PromotionRequestDTO {

    private String couponCode;
    private String title;
    private String description;
    private Boolean isActive;
    private Double discountAmount;

    // Default constructor
    public PromotionRequestDTO() {
        this.isActive = true;
    }

    // Parameterized constructor
    public PromotionRequestDTO(String couponCode, String title, String description, Boolean isActive, Double discountAmount) {
        this.couponCode = couponCode;
        this.title = title;
        this.description = description;
        this.isActive = isActive != null ? isActive : true;
        this.discountAmount = discountAmount;
    }

    // Getters and Setters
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
        this.isActive = isActive != null ? isActive : true;
    }

    public Double getDiscountAmount() {
        return discountAmount;
    }

    public void setDiscountAmount(Double discountAmount) {
        this.discountAmount = discountAmount;
    }
}