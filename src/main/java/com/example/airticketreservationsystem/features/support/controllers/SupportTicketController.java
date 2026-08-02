package com.example.airticketreservationsystem.features.support.controllers;

import com.example.airticketreservationsystem.features.support.dtos.SupportTicketRequestDTO;
import com.example.airticketreservationsystem.features.support.dtos.SupportTicketResponseDTO;
import com.example.airticketreservationsystem.features.support.services.SupportTicketService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/support-tickets")
public class SupportTicketController {

    private final SupportTicketService supportTicketService;

    @Autowired
    public SupportTicketController(SupportTicketService supportTicketService) {
        this.supportTicketService = supportTicketService;
    }

    // Create a new support ticket
    @PostMapping
    public ResponseEntity<SupportTicketResponseDTO> createSupportTicket(@RequestBody SupportTicketRequestDTO requestDTO) {
        SupportTicketResponseDTO responseDTO = supportTicketService.createSupportTicket(requestDTO);
        return new ResponseEntity<>(responseDTO, HttpStatus.CREATED);
    }

    // Get all support tickets
    @GetMapping
    public ResponseEntity<List<SupportTicketResponseDTO>> getAllSupportTickets() {
        List<SupportTicketResponseDTO> tickets = supportTicketService.getAllSupportTickets();
        return new ResponseEntity<>(tickets, HttpStatus.OK);
    }

    // Get support ticket by ID
    @GetMapping("/{id}")
    public ResponseEntity<SupportTicketResponseDTO> getSupportTicketById(@PathVariable Long id) {
        SupportTicketResponseDTO ticket = supportTicketService.getSupportTicketById(id);
        return new ResponseEntity<>(ticket, HttpStatus.OK);
    }

    // Get support tickets by passenger ID
    @GetMapping("/passenger/{passengerId}")
    public ResponseEntity<List<SupportTicketResponseDTO>> getSupportTicketsByPassengerId(@PathVariable Long passengerId) {
        List<SupportTicketResponseDTO> tickets = supportTicketService.getSupportTicketsByPassengerId(passengerId);
        return new ResponseEntity<>(tickets, HttpStatus.OK);
    }

    // Get support tickets by status
    @GetMapping("/status/{status}")
    public ResponseEntity<List<SupportTicketResponseDTO>> getSupportTicketsByStatus(@PathVariable String status) {
        List<SupportTicketResponseDTO> tickets = supportTicketService.getSupportTicketsByStatus(status);
        return new ResponseEntity<>(tickets, HttpStatus.OK);
    }

    // Get support tickets by passenger ID and status
    @GetMapping("/passenger/{passengerId}/status/{status}")
    public ResponseEntity<List<SupportTicketResponseDTO>> getSupportTicketsByPassengerIdAndStatus(
            @PathVariable Long passengerId, @PathVariable String status) {
        List<SupportTicketResponseDTO> tickets = supportTicketService.getSupportTicketsByPassengerIdAndStatus(passengerId, status);
        return new ResponseEntity<>(tickets, HttpStatus.OK);
    }

    // Update support ticket
    @PutMapping("/{id}")
    public ResponseEntity<SupportTicketResponseDTO> updateSupportTicket(
            @PathVariable Long id, @RequestBody SupportTicketRequestDTO requestDTO) {
        SupportTicketResponseDTO updatedTicket = supportTicketService.updateSupportTicket(id, requestDTO);
        return new ResponseEntity<>(updatedTicket, HttpStatus.OK);
    }

    // Delete support ticket (soft delete)
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSupportTicket(@PathVariable Long id) {
        supportTicketService.deleteSupportTicket(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}