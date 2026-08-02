package com.example.airticketreservationsystem.features.promotion.controllers;

import com.example.airticketreservationsystem.features.promotion.dtos.PromotionRequestDTO;
import com.example.airticketreservationsystem.features.promotion.dtos.PromotionResponseDTO;
import com.example.airticketreservationsystem.features.promotion.services.PromotionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/promotions")
public class PromotionController {

    private final PromotionService promotionService;

    @Autowired
    public PromotionController(PromotionService promotionService) {
        this.promotionService = promotionService;
    }

    @PostMapping
    public ResponseEntity<PromotionResponseDTO> createPromotion(@RequestBody PromotionRequestDTO promotionRequestDTO) {
        try {
            PromotionResponseDTO createdPromotion = promotionService.createPromotion(promotionRequestDTO);
            return new ResponseEntity<>(createdPromotion, HttpStatus.CREATED);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping
    public ResponseEntity<List<PromotionResponseDTO>> getAllPromotions() {
        List<PromotionResponseDTO> promotions = promotionService.getAllPromotions();
        return new ResponseEntity<>(promotions, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<PromotionResponseDTO> getPromotionById(@PathVariable Long id) {
        try {
            PromotionResponseDTO promotion = promotionService.getPromotionById(id);
            return new ResponseEntity<>(promotion, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @GetMapping("/coupon/{couponCode}")
    public ResponseEntity<PromotionResponseDTO> getPromotionByCouponCode(@PathVariable String couponCode) {
        try {
            PromotionResponseDTO promotion = promotionService.getPromotionByCouponCode(couponCode);
            return new ResponseEntity<>(promotion, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @GetMapping("/active")
    public ResponseEntity<List<PromotionResponseDTO>> getActivePromotions() {
        List<PromotionResponseDTO> promotions = promotionService.getActivePromotions();
        return new ResponseEntity<>(promotions, HttpStatus.OK);
    }

    @PutMapping("/{id}")
    public ResponseEntity<PromotionResponseDTO> updatePromotion(
            @PathVariable Long id,
            @RequestBody PromotionRequestDTO promotionRequestDTO) {
        try {
            PromotionResponseDTO updatedPromotion = promotionService.updatePromotion(id, promotionRequestDTO);
            return new ResponseEntity<>(updatedPromotion, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePromotion(@PathVariable Long id) {
        try {
            promotionService.deletePromotion(id);
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @PatchMapping("/{id}/toggle-status")
    public ResponseEntity<PromotionResponseDTO> togglePromotionStatus(@PathVariable Long id) {
        try {
            PromotionResponseDTO updatedPromotion = promotionService.togglePromotionStatus(id);
            return new ResponseEntity<>(updatedPromotion, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }
}