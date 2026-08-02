package com.example.airticketreservationsystem.features.support.dtos;

public class SupportTicketRequestDTO {

    private String title;
    private String issue;
    private Long passengerId;
    private String status;

    // Default constructor
    public SupportTicketRequestDTO() {
    }

    // Parameterized constructor
    public SupportTicketRequestDTO(String title, String issue, Long passengerId, String status) {
        this.title = title;
        this.issue = issue;
        this.passengerId = passengerId;
        this.status = status;
    }

    // Getters and Setters
    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getIssue() {
        return issue;
    }

    public void setIssue(String issue) {
        this.issue = issue;
    }

    public Long getPassengerId() {
        return passengerId;
    }

    public void setPassengerId(Long passengerId) {
        this.passengerId = passengerId;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}