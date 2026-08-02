package com.example.airticketreservationsystem.features.user.dtos;

import com.example.airticketreservationsystem.features.user.models.Passenger;

public class PassengerResponseDTO {
    private Long id;
    private String name;
    private String email;
    private String contactNumber;
    private String country;
    private String gender;
    
    // Default constructor
    public PassengerResponseDTO() {
    }
    
    // Constructor from entity
    public PassengerResponseDTO(Passenger passenger) {
        this.id = passenger.getId();
        this.name = passenger.getName();
        this.email = passenger.getEmail();
        this.contactNumber = passenger.getContactNumber();
        this.country = passenger.getCountry();
        this.gender = passenger.getGender();
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getContactNumber() {
        return contactNumber;
    }

    public void setContactNumber(String contactNumber) {
        this.contactNumber = contactNumber;
    }

    public String getCountry() {
        return country;
    }

    public void setCountry(String country) {
        this.country = country;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }
}