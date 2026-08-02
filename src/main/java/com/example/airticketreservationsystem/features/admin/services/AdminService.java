package com.example.airticketreservationsystem.features.admin.services;

import com.example.airticketreservationsystem.features.admin.dtos.AdminLoginRequestDTO;
import com.example.airticketreservationsystem.features.admin.dtos.AdminRequestDTO;
import com.example.airticketreservationsystem.features.admin.dtos.AdminResponseDTO;
import com.example.airticketreservationsystem.features.admin.models.Admin;
import com.example.airticketreservationsystem.features.admin.repos.AdminRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class AdminService {

    private final AdminRepository adminRepository;

    @Autowired
    public AdminService(AdminRepository adminRepository) {
        this.adminRepository = adminRepository;
    }

    // Create a new admin
    public AdminResponseDTO createAdmin(AdminRequestDTO requestDTO) {
        Admin admin = new Admin(
                requestDTO.getUsername(),
                requestDTO.getPassword()
        );
        
        if (requestDTO.getActiveStatus() != null) {
            admin.setActiveStatus(requestDTO.getActiveStatus());
        }
        
        Admin savedAdmin = adminRepository.save(admin);
        return new AdminResponseDTO(savedAdmin);
    }

    // Get all admins (not deleted)
    public List<AdminResponseDTO> getAllAdmins() {
        return adminRepository.findByIsDeletedFalse()
                .stream()
                .map(AdminResponseDTO::new)
                .collect(Collectors.toList());
    }

    // Get admin by ID
    public AdminResponseDTO getAdminById(Long id) {
        Admin admin = adminRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Admin not found with id: " + id));
        
        if (admin.getIsDeleted()) {
            throw new RuntimeException("Admin with id: " + id + " has been deleted");
        }
        
        return new AdminResponseDTO(admin);
    }

    // Update admin (full update)
    public AdminResponseDTO updateAdmin(Long id, AdminRequestDTO requestDTO) {
        Admin admin = adminRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Admin not found with id: " + id));
        
        if (admin.getIsDeleted()) {
            throw new RuntimeException("Admin with id: " + id + " has been deleted");
        }
        
        // Update the fields
        admin.setUsername(requestDTO.getUsername());
        admin.setPassword(requestDTO.getPassword());
        
        if (requestDTO.getActiveStatus() != null) {
            admin.setActiveStatus(requestDTO.getActiveStatus());
        }
        
        Admin updatedAdmin = adminRepository.save(admin);
        return new AdminResponseDTO(updatedAdmin);
    }
    
    // Update admin by ID (partial update - only updates fields provided in JSON payload)
    public AdminResponseDTO updateAdminById(Long id, AdminRequestDTO requestDTO) {
        Admin admin = adminRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Admin not found with id: " + id));
        
        if (admin.getIsDeleted()) {
            throw new RuntimeException("Admin with id: " + id + " has been deleted");
        }
        
        // Only update fields that are provided in the request
        if (requestDTO.getUsername() != null) {
            admin.setUsername(requestDTO.getUsername());
        }
        
        if (requestDTO.getPassword() != null) {
            admin.setPassword(requestDTO.getPassword());
        }
        
        if (requestDTO.getActiveStatus() != null) {
            admin.setActiveStatus(requestDTO.getActiveStatus());
        }
        
        Admin updatedAdmin = adminRepository.save(admin);
        return new AdminResponseDTO(updatedAdmin);
    }

    // Soft delete admin
    public void deleteAdmin(Long id) {
        Admin admin = adminRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Admin not found with id: " + id));
        
        admin.setIsDeleted(true);
        adminRepository.save(admin);
    }

    // Login method
    public AdminResponseDTO login(AdminLoginRequestDTO loginRequestDTO) {
        Optional<Admin> adminOptional = adminRepository.findByUsernameAndPasswordAndIsDeletedFalse(
                loginRequestDTO.getUsername(), loginRequestDTO.getPassword());
        
        if (adminOptional.isPresent()) {
            Admin admin = adminOptional.get();
            
            // Check if admin is active
            if (!admin.getActiveStatus()) {
                throw new RuntimeException("Admin account is inactive");
            }
            
            return new AdminResponseDTO(admin);
        } else {
            throw new RuntimeException("Invalid username or password");
        }
    }
    
    // Get admins by active status
    public List<AdminResponseDTO> getAdminsByActiveStatus(Boolean activeStatus) {
        return adminRepository.findByActiveStatusAndIsDeletedFalse(activeStatus)
                .stream()
                .map(AdminResponseDTO::new)
                .collect(Collectors.toList());
    }
}