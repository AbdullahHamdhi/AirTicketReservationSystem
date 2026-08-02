package com.example.airticketreservationsystem.features.payment.repos;

import com.example.airticketreservationsystem.features.payment.models.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {
    
    // Find all non-deleted payments
    List<Payment> findByIsDeletedFalse();
    
    // Find payment by ID and not deleted
    Payment findByIdAndIsDeletedFalse(Long id);
    
    // Find payment by booking ID and not deleted
    Payment findByBookingIdAndIsDeletedFalse(Long bookingId);
    
    // Find payments by status and not deleted
    List<Payment> findByStatusAndIsDeletedFalse(String status);
}