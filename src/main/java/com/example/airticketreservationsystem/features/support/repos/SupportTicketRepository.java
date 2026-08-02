package com.example.airticketreservationsystem.features.support.repos;

import com.example.airticketreservationsystem.features.support.models.SupportTicket;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SupportTicketRepository extends JpaRepository<SupportTicket, Long> {
    
    // Find all tickets that are not deleted
    List<SupportTicket> findByIsDeletedFalse();
    
    // Find all tickets by passenger ID that are not deleted
    List<SupportTicket> findByPassengerIdAndIsDeletedFalse(Long passengerId);
    
    // Find all tickets by status that are not deleted
    List<SupportTicket> findByStatusAndIsDeletedFalse(String status);
    
    // Find all tickets by passenger ID and status that are not deleted
    List<SupportTicket> findByPassengerIdAndStatusAndIsDeletedFalse(Long passengerId, String status);
    
    // Find a specific ticket by ID that is not deleted
    SupportTicket findByIdAndIsDeletedFalse(Long id);
}