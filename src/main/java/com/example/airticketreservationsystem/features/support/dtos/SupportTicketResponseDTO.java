package com.example.airticketreservationsystem.features.support.dtos;

import com.example.airticketreservationsystem.features.support.models.SupportTicket;
import com.example.airticketreservationsystem.features.user.dtos.PassengerResponseDTO;
import java.time.LocalDateTime;

public class SupportTicketResponseDTO {

    private Long id;
    private String title;
    private String issue;
    private String status;
    private PassengerResponseDTO passenger;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    // Default constructor
    public SupportTicketResponseDTO() {
    }

    // Constructor from entity
    public SupportTicketResponseDTO(SupportTicket supportTicket) {
        this.id = supportTicket.getId();
        this.title = supportTicket.getTitle();
        this.issue = supportTicket.getIssue();
        this.status = supportTicket.getStatus();
        if (supportTicket.getPassenger() != null) {
            this.passenger = new PassengerResponseDTO(supportTicket.getPassenger());
        }
        this.createdAt = supportTicket.getCreatedAt();
        this.updatedAt = supportTicket.getUpdatedAt();
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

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

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public PassengerResponseDTO getPassenger() {
        return passenger;
    }

    public void setPassenger(PassengerResponseDTO passenger) {
        this.passenger = passenger;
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