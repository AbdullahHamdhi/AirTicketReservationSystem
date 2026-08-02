package com.example.airticketreservationsystem.features.scheduling.dtos;

import com.example.airticketreservationsystem.features.scheduling.models.FlightSchedule;

import java.time.LocalDate;
import java.time.LocalTime;

public class FlightScheduleResponseDTO {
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
    
    // Default constructor
    public FlightScheduleResponseDTO() {
    }
    
    // Constructor from entity
    public FlightScheduleResponseDTO(FlightSchedule flightSchedule) {
        this.id = flightSchedule.getId();
        this.planeType = flightSchedule.getPlaneType();
        this.departureDate = flightSchedule.getDepartureDate();
        this.startTime = flightSchedule.getStartTime();
        this.endTime = flightSchedule.getEndTime();
        this.fromCountry = flightSchedule.getFromCountry();
        this.toCountry = flightSchedule.getToCountry();
        this.classASeatPrice = flightSchedule.getClassASeatPrice();
        this.classBSeatPrice = flightSchedule.getClassBSeatPrice();
        this.classCSeatPrice = flightSchedule.getClassCSeatPrice();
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
}