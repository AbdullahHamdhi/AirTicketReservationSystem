package com.example.airticketreservationsystem.features.user.repos;

import com.example.airticketreservationsystem.features.user.models.Passenger;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PassengerRepository extends JpaRepository<Passenger, Long> {
    
    // Find all passengers that are not deleted
    List<Passenger> findByIsDeletedFalse();
    
    // Find passenger by email that is not deleted
    Optional<Passenger> findByEmailAndIsDeletedFalse(String email);
    
    // Find passenger by email and password that is not deleted (for login)
    Optional<Passenger> findByEmailAndPasswordAndIsDeletedFalse(String email, String password);
}