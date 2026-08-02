package com.example.airticketreservationsystem.features.admin.repos;

import com.example.airticketreservationsystem.features.admin.models.Admin;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AdminRepository extends JpaRepository<Admin, Long> {

    // Find admin by username and not deleted
    Optional<Admin> findByUsernameAndIsDeletedFalse(String username);
    
    // Find admin by username and password and not deleted
    Optional<Admin> findByUsernameAndPasswordAndIsDeletedFalse(String username, String password);
    
    // Find admin by username and password and active status and not deleted
    Optional<Admin> findByUsernameAndPasswordAndActiveStatusAndIsDeletedFalse(String username, String password, Boolean activeStatus);
    
    // Find all admins that are not deleted
    List<Admin> findByIsDeletedFalse();
    
    // Find all admins by active status and not deleted
    List<Admin> findByActiveStatusAndIsDeletedFalse(Boolean activeStatus);
}