package com.example.airticketreservationsystem.features.user.controllers;

import com.example.airticketreservationsystem.features.user.dtos.LoginRequestDTO;
import com.example.airticketreservationsystem.features.user.dtos.PassengerRequestDTO;
import com.example.airticketreservationsystem.features.user.dtos.PassengerResponseDTO;
import com.example.airticketreservationsystem.features.user.services.PassengerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/passengers")
public class PassengerController {

    private final PassengerService passengerService;

    @Autowired
    public PassengerController(PassengerService passengerService) {
        this.passengerService = passengerService;
    }

    // Create a new passenger
    @PostMapping
    public ResponseEntity<PassengerResponseDTO> createPassenger(@RequestBody PassengerRequestDTO requestDTO) {
        PassengerResponseDTO responseDTO = passengerService.createPassenger(requestDTO);
        return new ResponseEntity<>(responseDTO, HttpStatus.CREATED);
    }

    // Get all passengers
    @GetMapping
    public ResponseEntity<List<PassengerResponseDTO>> getAllPassengers() {
        List<PassengerResponseDTO> passengers = passengerService.getAllPassengers();
        return ResponseEntity.ok(passengers);
    }

    // Get passenger by ID
    @GetMapping("/{id}")
    public ResponseEntity<PassengerResponseDTO> getPassengerById(@PathVariable Long id) {
        try {
            PassengerResponseDTO responseDTO = passengerService.getPassengerById(id);
            return ResponseEntity.ok(responseDTO);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Update passenger
    @PutMapping("/{id}")
    public ResponseEntity<PassengerResponseDTO> updatePassenger(
            @PathVariable Long id, @RequestBody PassengerRequestDTO requestDTO) {
        try {
            PassengerResponseDTO responseDTO = passengerService.updatePassenger(id, requestDTO);
            return ResponseEntity.ok(responseDTO);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Delete passenger
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePassenger(@PathVariable Long id) {
        try {
            passengerService.deletePassenger(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Login endpoint
    @PostMapping("/login")
    public ResponseEntity<PassengerResponseDTO> login(@RequestBody LoginRequestDTO loginRequestDTO) {
        try {
            PassengerResponseDTO responseDTO = passengerService.login(loginRequestDTO);
            return ResponseEntity.ok(responseDTO);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
    }
}