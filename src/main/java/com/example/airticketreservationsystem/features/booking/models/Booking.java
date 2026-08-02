package com.example.airticketreservationsystem.features.booking.models;

import com.example.airticketreservationsystem.features.user.models.Passenger;
import com.example.airticketreservationsystem.features.scheduling.models.FlightSchedule;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "bookings")
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "passenger_id", nullable = false)
    private Passenger passenger;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "schedule_id", nullable = false)
    private FlightSchedule schedule;

    @Column(nullable = false)
    private Integer classATickets;

    @Column(nullable = false)
    private Integer classBTickets;

    @Column(nullable = false)
    private Integer classCTickets;

    @Column(nullable = false)
    private Double totalBill;

    @Column(nullable = false)
    private Boolean isDeleted;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    @Column
    private LocalDateTime updatedAt;

    // Default constructor
    public Booking() {
        this.classATickets = 0;
        this.classBTickets = 0;
        this.classCTickets = 0;
        this.totalBill = 0.0;
        this.isDeleted = false;
        this.createdAt = LocalDateTime.now();
    }

    // Parameterized constructor
    public Booking(Passenger passenger, FlightSchedule schedule, Integer classATickets, Integer classBTickets, Integer classCTickets) {
        this.passenger = passenger;
        this.schedule = schedule;
        this.classATickets = classATickets != null ? classATickets : 0;
        this.classBTickets = classBTickets != null ? classBTickets : 0;
        this.classCTickets = classCTickets != null ? classCTickets : 0;
        this.totalBill = calculateTotalBill(schedule, classATickets, classBTickets, classCTickets);
        this.isDeleted = false;
        this.createdAt = LocalDateTime.now();
    }

    // Calculate total bill based on ticket quantities and schedule prices
    private Double calculateTotalBill(FlightSchedule schedule, Integer classATickets, Integer classBTickets, Integer classCTickets) {
        double total = 0.0;
        if (classATickets != null && classATickets > 0) {
            total += schedule.getClassASeatPrice() * classATickets;
        }
        if (classBTickets != null && classBTickets > 0) {
            total += schedule.getClassBSeatPrice() * classBTickets;
        }
        if (classCTickets != null && classCTickets > 0) {
            total += schedule.getClassCSeatPrice() * classCTickets;
        }
        return total;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Passenger getPassenger() {
        return passenger;
    }

    public void setPassenger(Passenger passenger) {
        this.passenger = passenger;
    }

    public FlightSchedule getSchedule() {
        return schedule;
    }

    public void setSchedule(FlightSchedule schedule) {
        this.schedule = schedule;
    }

    public Integer getClassATickets() {
        return classATickets;
    }

    public void setClassATickets(Integer classATickets) {
        this.classATickets = classATickets;
        updateTotalBill();
    }

    public Integer getClassBTickets() {
        return classBTickets;
    }

    public void setClassBTickets(Integer classBTickets) {
        this.classBTickets = classBTickets;
        updateTotalBill();
    }

    public Integer getClassCTickets() {
        return classCTickets;
    }

    public void setClassCTickets(Integer classCTickets) {
        this.classCTickets = classCTickets;
        updateTotalBill();
    }

    public Double getTotalBill() {
        return totalBill;
    }

    public void setTotalBill(Double totalBill) {
        this.totalBill = totalBill;
    }

    public Boolean getIsDeleted() {
        return isDeleted;
    }

    public void setIsDeleted(Boolean isDeleted) {
        this.isDeleted = isDeleted;
        this.updatedAt = LocalDateTime.now();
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

    // Helper method to update total bill when ticket quantities change
    private void updateTotalBill() {
        if (this.schedule != null) {
            this.totalBill = calculateTotalBill(this.schedule, this.classATickets, this.classBTickets, this.classCTickets);
            this.updatedAt = LocalDateTime.now();
        }
    }

    @Override
    public String toString() {
        return "Booking{" +
                "id=" + id +
                ", passengerId=" + (passenger != null ? passenger.getId() : null) +
                ", scheduleId=" + (schedule != null ? schedule.getId() : null) +
                ", classATickets=" + classATickets +
                ", classBTickets=" + classBTickets +
                ", classCTickets=" + classCTickets +
                ", totalBill=" + totalBill +
                ", isDeleted=" + isDeleted +
                ", createdAt=" + createdAt +
                ", updatedAt=" + updatedAt +
                '}';
    }
}