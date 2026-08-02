package com.example.airticketreservationsystem.features.admin.dtos;

public class AdminLoginRequestDTO {

    private String username;
    private String password;

    // Default constructor
    public AdminLoginRequestDTO() {
    }

    // Parameterized constructor
    public AdminLoginRequestDTO(String username, String password) {
        this.username = username;
        this.password = password;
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
}