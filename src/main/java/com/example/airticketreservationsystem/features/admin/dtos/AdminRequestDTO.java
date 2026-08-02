package com.example.airticketreservationsystem.features.admin.dtos;

public class AdminRequestDTO {

    private String username;
    private String password;
    private Boolean activeStatus;

    // Default constructor
    public AdminRequestDTO() {
        this.activeStatus = true;
    }

    // Parameterized constructor
    public AdminRequestDTO(String username, String password, Boolean activeStatus) {
        this.username = username;
        this.password = password;
        this.activeStatus = activeStatus != null ? activeStatus : true;
    }

    // Getters and Setters
    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public Boolean getActiveStatus() {
        return activeStatus;
    }

    public void setActiveStatus(Boolean activeStatus) {
        this.activeStatus = activeStatus;
    }
}