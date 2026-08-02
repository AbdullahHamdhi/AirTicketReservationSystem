package com.example.airticketreservationsystem.features.admin.controllers;

import com.example.airticketreservationsystem.features.admin.dtos.AdminLoginRequestDTO;
import com.example.airticketreservationsystem.features.admin.dtos.AdminRequestDTO;
import com.example.airticketreservationsystem.features.admin.dtos.AdminResponseDTO;
import com.example.airticketreservationsystem.features.admin.services.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admins")
public class AdminController {

    private final AdminService adminService;

    @Autowired
    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    // Create a new admin
    @PostMapping
    public ResponseEntity<AdminResponseDTO> createAdmin(@RequestBody AdminRequestDTO requestDTO) {
        AdminResponseDTO responseDTO = adminService.createAdmin(requestDTO);
        return new ResponseEntity<>(responseDTO, HttpStatus.CREATED);
    }

    // Get all admins
    @GetMapping
    public ResponseEntity<List<AdminResponseDTO>> getAllAdmins() {
        List<AdminResponseDTO> admins = adminService.getAllAdmins();
        return ResponseEntity.ok(admins);
    }

    // Get admin by ID
    @GetMapping("/{id}")
    public ResponseEntity<AdminResponseDTO> getAdminById(@PathVariable Long id) {
        try {
            AdminResponseDTO responseDTO = adminService.getAdminById(id);
            return ResponseEntity.ok(responseDTO);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Update admin (full update)
    @PutMapping("/{id}")
    public ResponseEntity<AdminResponseDTO> updateAdmin(
            @PathVariable Long id, @RequestBody AdminRequestDTO requestDTO) {
        try {
            AdminResponseDTO responseDTO = adminService.updateAdmin(id, requestDTO);
            return ResponseEntity.ok(responseDTO);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
    
    // Update admin by ID (partial update - only updates fields provided in JSON payload)
    @PatchMapping("/{id}")
    public ResponseEntity<AdminResponseDTO> updateAdminById(
            @PathVariable Long id, @RequestBody AdminRequestDTO requestDTO) {
        try {
            AdminResponseDTO responseDTO = adminService.updateAdminById(id, requestDTO);
            return ResponseEntity.ok(responseDTO);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Delete admin
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAdmin(@PathVariable Long id) {
        try {
            adminService.deleteAdmin(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Login endpoint
    @PostMapping("/login")
    public ResponseEntity<AdminResponseDTO> login(@RequestBody AdminLoginRequestDTO loginRequestDTO) {
        try {
            AdminResponseDTO responseDTO = adminService.login(loginRequestDTO);
            return ResponseEntity.ok(responseDTO);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
    }
    
    // Get admins by active status
    @GetMapping("/status/{activeStatus}")
    public ResponseEntity<List<AdminResponseDTO>> getAdminsByActiveStatus(@PathVariable Boolean activeStatus) {
        List<AdminResponseDTO> admins = adminService.getAdminsByActiveStatus(activeStatus);
        return ResponseEntity.ok(admins);
    }
}