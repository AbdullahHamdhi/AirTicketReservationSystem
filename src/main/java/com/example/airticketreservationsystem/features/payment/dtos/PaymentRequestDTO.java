package com.example.airticketreservationsystem.features.payment.dtos;

import com.example.airticketreservationsystem.features.payment.models.PaymentType;

public class PaymentRequestDTO {

    private Long bookingId;
    private Double paidAmount;
    private String status;
    private PaymentType paymentType;
    private String additionalNotes;

    // Default constructor
    public PaymentRequestDTO() {
    }

    // Parameterized constructor
    public PaymentRequestDTO(Long bookingId, Double paidAmount, String status, PaymentType paymentType, String additionalNotes) {
        this.bookingId = bookingId;
        this.paidAmount = paidAmount;
        this.status = status;
        this.paymentType = paymentType;
        this.additionalNotes = additionalNotes;
    }

    // Getters and Setters
    public Long getBookingId() {
        return bookingId;
    }

    public void setBookingId(Long bookingId) {
        this.bookingId = bookingId;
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
}