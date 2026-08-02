package com.example.airticketreservationsystem.features.booking.repos;

import com.example.airticketreservationsystem.features.booking.models.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
    
    // Find all non-deleted bookings
    List<Booking> findByIsDeletedFalse();
    
    // Find booking by ID and not deleted
    Booking findByIdAndIsDeletedFalse(Long id);
    
    // Find bookings by passenger ID and not deleted
    List<Booking> findByPassengerIdAndIsDeletedFalse(Long passengerId);
    
    // Find bookings by schedule ID and not deleted
    List<Booking> findByScheduleIdAndIsDeletedFalse(Long scheduleId);
}