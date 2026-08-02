package com.example.airticketreservationsystem.features.booking.dtos;

public class BookingRequestDTO {

    private Long passengerId;
    private Long scheduleId;
    private Integer classATickets;
    private Integer classBTickets;
    private Integer classCTickets;

    // Default constructor
    public BookingRequestDTO() {
        this.classATickets = 0;
        this.classBTickets = 0;
        this.classCTickets = 0;
    }

    // Parameterized constructor
    public BookingRequestDTO(Long passengerId, Long scheduleId, Integer classATickets, Integer classBTickets, Integer classCTickets) {
        this.passengerId = passengerId;
        this.scheduleId = scheduleId;
        this.classATickets = classATickets != null ? classATickets : 0;
        this.classBTickets = classBTickets != null ? classBTickets : 0;
        this.classCTickets = classCTickets != null ? classCTickets : 0;
    }

    // Getters and Setters
    public Long getPassengerId() {
        return passengerId;
    }

    public void setPassengerId(Long passengerId) {
        this.passengerId = passengerId;
    }

    public Long getScheduleId() {
        return scheduleId;
    }

    public void setScheduleId(Long scheduleId) {
        this.scheduleId = scheduleId;
    }

    public Integer getClassATickets() {
        return classATickets;
    }

    public void setClassATickets(Integer classATickets) {
        this.classATickets = classATickets != null ? classATickets : 0;
    }

    public Integer getClassBTickets() {
        return classBTickets;
    }

    public void setClassBTickets(Integer classBTickets) {
        this.classBTickets = classBTickets != null ? classBTickets : 0;
    }

    public Integer getClassCTickets() {
        return classCTickets;
    }

    public void setClassCTickets(Integer classCTickets) {
        this.classCTickets = classCTickets != null ? classCTickets : 0;
    }
}