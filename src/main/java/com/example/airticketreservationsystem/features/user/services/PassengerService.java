package com.example.airticketreservationsystem.features.user.services;

import com.example.airticketreservationsystem.features.user.dtos.LoginRequestDTO;
import com.example.airticketreservationsystem.features.user.dtos.PassengerRequestDTO;
import com.example.airticketreservationsystem.features.user.dtos.PassengerResponseDTO;
import com.example.airticketreservationsystem.features.user.models.Passenger;
import com.example.airticketreservationsystem.features.user.repos.PassengerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class PassengerService {

    private final PassengerRepository passengerRepository;

    @Autowired
    public PassengerService(PassengerRepository passengerRepository) {
        this.passengerRepository = passengerRepository;
    }

    // Create a new passenger
    public PassengerResponseDTO createPassenger(PassengerRequestDTO requestDTO) {
        Passenger passenger = new Passenger(
                requestDTO.getName(),
                requestDTO.getEmail(),
                requestDTO.getPassword(),
                requestDTO.getContactNumber(),
                requestDTO.getCountry(),
                requestDTO.getGender()
        );
        
        Passenger savedPassenger = passengerRepository.save(passenger);
        return new PassengerResponseDTO(savedPassenger);
    }

    // Get all passengers (not deleted)
    public List<PassengerResponseDTO> getAllPassengers() {
        return passengerRepository.findByIsDeletedFalse()
                .stream()
                .map(PassengerResponseDTO::new)
                .collect(Collectors.toList());
    }

    // Get passenger by ID
    public PassengerResponseDTO getPassengerById(Long id) {
        Passenger passenger = passengerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Passenger not found with id: " + id));
        
        if (passenger.getIsDeleted()) {
            throw new RuntimeException("Passenger with id: " + id + " has been deleted");
        }
        
        return new PassengerResponseDTO(passenger);
    }

    // Update passenger
    public PassengerResponseDTO updatePassenger(Long id, PassengerRequestDTO requestDTO) {
        Passenger passenger = passengerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Passenger not found with id: " + id));
        
        if (passenger.getIsDeleted()) {
            throw new RuntimeException("Passenger with id: " + id + " has been deleted");
        }
        
        // Update the fields
        passenger.setName(requestDTO.getName());
        passenger.setEmail(requestDTO.getEmail());
        passenger.setPassword(requestDTO.getPassword());
        passenger.setContactNumber(requestDTO.getContactNumber());
        passenger.setCountry(requestDTO.getCountry());
        passenger.setGender(requestDTO.getGender());
        
        Passenger updatedPassenger = passengerRepository.save(passenger);
        return new PassengerResponseDTO(updatedPassenger);
    }

    // Soft delete passenger
    public void deletePassenger(Long id) {
        Passenger passenger = passengerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Passenger not found with id: " + id));
        
        passenger.setIsDeleted(true);
        passengerRepository.save(passenger);
    }

    // Login method
    public PassengerResponseDTO login(LoginRequestDTO loginRequestDTO) {
        Optional<Passenger> passengerOptional = passengerRepository.findByEmailAndPasswordAndIsDeletedFalse(
                loginRequestDTO.getEmail(), loginRequestDTO.getPassword());
        
        if (passengerOptional.isPresent()) {
            return new PassengerResponseDTO(passengerOptional.get());
        } else {
            throw new RuntimeException("Invalid email or password");
        }
    }
}