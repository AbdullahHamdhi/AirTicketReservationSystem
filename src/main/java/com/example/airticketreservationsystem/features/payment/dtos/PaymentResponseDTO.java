package com.example.airticketreservationsystem.features.payment.dtos;

import com.example.airticketreservationsystem.features.payment.models.Payment;
import com.example.airticketreservationsystem.features.payment.models.PaymentType;

import java.time.LocalDateTime;

public class PaymentResponseDTO {

    private Long id;
    private Double paidAmount;
    private String status;
    private PaymentType paymentType;
    private String additionalNotes;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    // Default constructor
    public PaymentResponseDTO() {
    }

    // Constructor from entity
    public PaymentResponseDTO(Payment payment) {
        this.id = payment.getId();
        this.paidAmount = payment.getPaidAmount();
        this.status = payment.getStatus();
        this.paymentType = payment.getPaymentType();
        this.additionalNotes = payment.getAdditionalNotes();
        this.createdAt = payment.getCreatedAt();
        this.updatedAt = payment.getUpdatedAt();
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Double getPaidAmount() {
        return paidAmount;
    }

    public void setPaidAmount(Double paidAmount) {
        this.paidAmount = paidAmount;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public PaymentType getPaymentType() {
        return paymentType;
    }

    public void setPaymentType(PaymentType paymentType) {
        this.paymentType = paymentType;
    }

    public String getAdditionalNotes() {
        return additionalNotes;
    }

    public void setAdditionalNotes(String additionalNotes) {
        this.additionalNotes = additionalNotes;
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