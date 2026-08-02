package com.example.airticketreservationsystem.features.booking.dtos;

import com.example.airticketreservationsystem.features.booking.models.Booking;
import com.example.airticketreservationsystem.features.payment.dtos.PaymentResponseDTO;
import com.example.airticketreservationsystem.features.scheduling.dtos.FlightScheduleResponseDTO;
import com.example.airticketreservationsystem.features.user.dtos.PassengerResponseDTO;

import java.time.LocalDateTime;

public class BookingResponseDTO {

    private Long id;
    private PassengerResponseDTO passenger;
    private FlightScheduleResponseDTO schedule;
    private Integer classATickets;
    private Integer classBTickets;
    private Integer classCTickets;
    private Double totalBill;
    private PaymentResponseDTO payment; // Optional, included when retrieving booking details
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    // Default constructor
    public BookingResponseDTO() {
    }

    // Constructor from entity (without payment)
    public BookingResponseDTO(Booking booking) {
        this.id = booking.getId();
        if (booking.getPassenger() != null) {
            this.passenger = new PassengerResponseDTO(booking.getPassenger());
        }
        if (booking.getSchedule() != null) {
            this.schedule = new FlightScheduleResponseDTO(booking.getSchedule());
        }
        this.classATickets = booking.getClassATickets();
        this.classBTickets = booking.getClassBTickets();
        this.classCTickets = booking.getClassCTickets();
        this.totalBill = booking.getTotalBill();
        this.createdAt = booking.getCreatedAt();
        this.updatedAt = booking.getUpdatedAt();
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public PassengerResponseDTO getPassenger() {
        return passenger;
    }

    public void setPassenger(PassengerResponseDTO passenger) {
        this.passenger = passenger;
    }

    public FlightScheduleResponseDTO getSchedule() {
        return schedule;
    }

    public void setSchedule(FlightScheduleResponseDTO schedule) {
        this.schedule = schedule;
    }

    public Integer getClassATickets() {
        return classATickets;
    }

    public void setClassATickets(Integer classATickets) {
        this.classATickets = classATickets;
    }

    public Integer getClassBTickets() {
        return classBTickets;
    }

    public void setClassBTickets(Integer classBTickets) {
        this.classBTickets = classBTickets;
    }

    public Integer getClassCTickets() {
        return classCTickets;
    }

    public void setClassCTickets(Integer classCTickets) {
        this.classCTickets = classCTickets;
    }

    public Double getTotalBill() {
        return totalBill;
    }

    public void setTotalBill(Double totalBill) {
        this.totalBill = totalBill;
    }

    public PaymentResponseDTO getPayment() {
        return payment;
    }

    public void setPayment(PaymentResponseDTO payment) {
        this.payment = payment;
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