package com.example.airticketreservationsystem.features.scheduling.models;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "flight_schedules")
public class FlightSchedule {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String planeType;
    private LocalDate departureDate;
    private LocalTime startTime;
    private LocalTime endTime;
    private String fromCountry;
    private String toCountry;
    private Double classASeatPrice;
    private Double classBSeatPrice;
    private Double classCSeatPrice;
    private Boolean isDeleted = false;
    
    // Default constructor
    public FlightSchedule() {
    }
    
    // Parameterized constructor
    public FlightSchedule(String planeType, LocalDate departureDate, LocalTime startTime, 
                         LocalTime endTime, String fromCountry, String toCountry, 
                         Double classASeatPrice, Double classBSeatPrice, Double classCSeatPrice) {
        this.planeType = planeType;
        this.departureDate = departureDate;
        this.startTime = startTime;
        this.endTime = endTime;
        this.fromCountry = fromCountry;
        this.toCountry = toCountry;
        this.classASeatPrice = classASeatPrice;
        this.classBSeatPrice = classBSeatPrice;
        this.classCSeatPrice = classCSeatPrice;
        this.isDeleted = false;
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getPlaneType() {
        return planeType;
    }

    public void setPlaneType(String planeType) {
        this.planeType = planeType;
    }

    public LocalDate getDepartureDate() {
        return departureDate;
    }

    public void setDepartureDate(LocalDate departureDate) {
        this.departureDate = departureDate;
    }

    public LocalTime getStartTime() {
        return startTime;
    }

    public void setStartTime(LocalTime startTime) {
        this.startTime = startTime;
    }

    public LocalTime getEndTime() {
        return endTime;
    }

    public void setEndTime(LocalTime endTime) {
        this.endTime = endTime;
    }

    public String getFromCountry() {
        return fromCountry;
    }

    public void setFromCountry(String fromCountry) {
        this.fromCountry = fromCountry;
    }

    public String getToCountry() {
        return toCountry;
    }

    public void setToCountry(String toCountry) {
        this.toCountry = toCountry;
    }

    public Double getClassASeatPrice() {
        return classASeatPrice;
    }

    public void setClassASeatPrice(Double classASeatPrice) {
        this.classASeatPrice = classASeatPrice;
    }

    public Double getClassBSeatPrice() {
        return classBSeatPrice;
    }

    public void setClassBSeatPrice(Double classBSeatPrice) {
        this.classBSeatPrice = classBSeatPrice;
    }

    public Double getClassCSeatPrice() {
        return classCSeatPrice;
    }

    public void setClassCSeatPrice(Double classCSeatPrice) {
        this.classCSeatPrice = classCSeatPrice;
    }

    public Boolean getIsDeleted() {
        return isDeleted;
    }

    public void setIsDeleted(Boolean isDeleted) {
        this.isDeleted = isDeleted;
    }
    
    @Override
    public String toString() {
        return "FlightSchedule{" +
                "id=" + id +
                ", planeType='" + planeType + '\'' +
                ", departureDate=" + departureDate +
                ", startTime=" + startTime +
                ", endTime=" + endTime +
                ", fromCountry='" + fromCountry + '\'' +
                ", toCountry='" + toCountry + '\'' +
                ", classASeatPrice=" + classASeatPrice +
                ", classBSeatPrice=" + classBSeatPrice +
                ", classCSeatPrice=" + classCSeatPrice +
                ", isDeleted=" + isDeleted +
                '}';
    }
}
