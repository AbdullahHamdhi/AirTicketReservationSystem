package com.example.airticketreservationsystem.features.admin.dtos;

import com.example.airticketreservationsystem.features.admin.models.Admin;

public class AdminResponseDTO {

    private Long id;
    private String username;
    private Boolean activeStatus;

    // Default constructor
    public AdminResponseDTO() {
    }

    // Constructor from Admin entity (excludes password)
    public AdminResponseDTO(Admin admin) {
        this.id = admin.getId();
        this.username = admin.getUsername();
        this.activeStatus = admin.getActiveStatus();
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public Boolean getActiveStatus() {
        return activeStatus;
    }

    public void setActiveStatus(Boolean activeStatus) {
        this.activeStatus = activeStatus;
    }
}