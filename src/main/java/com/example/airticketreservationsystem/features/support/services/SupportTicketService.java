package com.example.airticketreservationsystem.features.support.services;

import com.example.airticketreservationsystem.features.support.dtos.SupportTicketRequestDTO;
import com.example.airticketreservationsystem.features.support.dtos.SupportTicketResponseDTO;
import com.example.airticketreservationsystem.features.support.models.SupportTicket;
import com.example.airticketreservationsystem.features.support.repos.SupportTicketRepository;
import com.example.airticketreservationsystem.features.user.models.Passenger;
import com.example.airticketreservationsystem.features.user.repos.PassengerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class SupportTicketService {

    private final SupportTicketRepository supportTicketRepository;
    private final PassengerRepository passengerRepository;

    @Autowired
    public SupportTicketService(SupportTicketRepository supportTicketRepository, PassengerRepository passengerRepository) {
        this.supportTicketRepository = supportTicketRepository;
        this.passengerRepository = passengerRepository;
    }

    // Create a new support ticket
    public SupportTicketResponseDTO createSupportTicket(SupportTicketRequestDTO requestDTO) {
        // Find the passenger
        Passenger passenger = passengerRepository.findById(requestDTO.getPassengerId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Passenger not found"));

        // Create new ticket
        SupportTicket supportTicket = new SupportTicket();
        supportTicket.setTitle(requestDTO.getTitle());
        supportTicket.setIssue(requestDTO.getIssue());
        supportTicket.setPassenger(passenger);
        
        // Set status if provided, otherwise use default
        if (requestDTO.getStatus() != null && !requestDTO.getStatus().isEmpty()) {
            supportTicket.setStatus(requestDTO.getStatus());
        }

        // Save and return
        SupportTicket savedTicket = supportTicketRepository.save(supportTicket);
        return new SupportTicketResponseDTO(savedTicket);
    }

    // Get all support tickets (not deleted)
    public List<SupportTicketResponseDTO> getAllSupportTickets() {
        return supportTicketRepository.findByIsDeletedFalse().stream()
                .map(SupportTicketResponseDTO::new)
                .collect(Collectors.toList());
    }

    // Get support ticket by ID
    public SupportTicketResponseDTO getSupportTicketById(Long id) {
        SupportTicket supportTicket = supportTicketRepository.findByIdAndIsDeletedFalse(id);
        if (supportTicket == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Support ticket not found");
        }
        return new SupportTicketResponseDTO(supportTicket);
    }

    // Get support tickets by passenger ID
    public List<SupportTicketResponseDTO> getSupportTicketsByPassengerId(Long passengerId) {
        return supportTicketRepository.findByPassengerIdAndIsDeletedFalse(passengerId).stream()
                .map(SupportTicketResponseDTO::new)
                .collect(Collectors.toList());
    }

    // Get support tickets by status
    public List<SupportTicketResponseDTO> getSupportTicketsByStatus(String status) {
        return supportTicketRepository.findByStatusAndIsDeletedFalse(status).stream()
                .map(SupportTicketResponseDTO::new)
                .collect(Collectors.toList());
    }

    // Get support tickets by passenger ID and status
    public List<SupportTicketResponseDTO> getSupportTicketsByPassengerIdAndStatus(Long passengerId, String status) {
        return supportTicketRepository.findByPassengerIdAndStatusAndIsDeletedFalse(passengerId, status).stream()
                .map(SupportTicketResponseDTO::new)
                .collect(Collectors.toList());
    }

    // Update support ticket
    public SupportTicketResponseDTO updateSupportTicket(Long id, SupportTicketRequestDTO requestDTO) {
        SupportTicket supportTicket = supportTicketRepository.findByIdAndIsDeletedFalse(id);
        if (supportTicket == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Support ticket not found");
        }

        // Update fields if provided
        if (requestDTO.getTitle() != null) {
            supportTicket.setTitle(requestDTO.getTitle());
        }
        if (requestDTO.getIssue() != null) {
            supportTicket.setIssue(requestDTO.getIssue());
        }
        if (requestDTO.getStatus() != null) {
            supportTicket.setStatus(requestDTO.getStatus());
        }
        
        // Update passenger if ID provided and different
        if (requestDTO.getPassengerId() != null && 
            !requestDTO.getPassengerId().equals(supportTicket.getPassenger().getId())) {
            Passenger passenger = passengerRepository.findById(requestDTO.getPassengerId())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Passenger not found"));
            supportTicket.setPassenger(passenger);
        }

        supportTicket.setUpdatedAt(LocalDateTime.now());
        SupportTicket updatedTicket = supportTicketRepository.save(supportTicket);
        return new SupportTicketResponseDTO(updatedTicket);
    }

    // Soft delete support ticket
    public void deleteSupportTicket(Long id) {
        SupportTicket supportTicket = supportTicketRepository.findByIdAndIsDeletedFalse(id);
        if (supportTicket == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Support ticket not found");
        }
        supportTicket.setIsDeleted(true);
        supportTicket.setUpdatedAt(LocalDateTime.now());
        supportTicketRepository.save(supportTicket);
    }
}