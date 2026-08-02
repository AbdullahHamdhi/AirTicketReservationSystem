package com.example.airticketreservationsystem.features.scheduling.dtos;

import java.time.LocalDate;
import java.time.LocalTime;

public class FlightScheduleRequestDTO {
    private String planeType;
    private LocalDate departureDate;
    private LocalTime startTime;
    private LocalTime endTime;
    private String fromCountry;
    private String toCountry;
    private Double classASeatPrice;
    private Double classBSeatPrice;
    private Double classCSeatPrice;
    
    // Default constructor
    public FlightScheduleRequestDTO() {
    }
    
    // Getters and Setters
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
}