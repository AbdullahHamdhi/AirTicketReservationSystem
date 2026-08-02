package com.example.airticketreservationsystem.features.scheduling.controllers;

import com.example.airticketreservationsystem.features.scheduling.dtos.FlightScheduleRequestDTO;
import com.example.airticketreservationsystem.features.scheduling.dtos.FlightScheduleResponseDTO;
import com.example.airticketreservationsystem.features.scheduling.services.FlightScheduleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/flight-schedules")
public class FlightScheduleController {

    private final FlightScheduleService flightScheduleService;

    @Autowired
    public FlightScheduleController(FlightScheduleService flightScheduleService) {
        this.flightScheduleService = flightScheduleService;
    }

    // Create a new flight schedule
    @PostMapping
    public ResponseEntity<FlightScheduleResponseDTO> createFlightSchedule(@RequestBody FlightScheduleRequestDTO requestDTO) {
        FlightScheduleResponseDTO responseDTO = flightScheduleService.createFlightSchedule(requestDTO);
        return new ResponseEntity<>(responseDTO, HttpStatus.CREATED);
    }

    // Get all flight schedules
    @GetMapping
    public ResponseEntity<List<FlightScheduleResponseDTO>> getAllFlightSchedules() {
        List<FlightScheduleResponseDTO> flightSchedules = flightScheduleService.getAllFlightSchedules();
        return ResponseEntity.ok(flightSchedules);
    }

    // Get flight schedule by ID
    @GetMapping("/{id}")
    public ResponseEntity<FlightScheduleResponseDTO> getFlightScheduleById(@PathVariable Long id) {
        try {
            FlightScheduleResponseDTO responseDTO = flightScheduleService.getFlightScheduleById(id);
            return ResponseEntity.ok(responseDTO);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Update flight schedule
    @PutMapping("/{id}")
    public ResponseEntity<FlightScheduleResponseDTO> updateFlightSchedule(
            @PathVariable Long id, @RequestBody FlightScheduleRequestDTO requestDTO) {
        try {
            FlightScheduleResponseDTO responseDTO = flightScheduleService.updateFlightSchedule(id, requestDTO);
            return ResponseEntity.ok(responseDTO);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Delete flight schedule
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteFlightSchedule(@PathVariable Long id) {
        try {
            flightScheduleService.deleteFlightSchedule(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Search flight schedules by departure date
    @GetMapping("/search/by-date")
    public ResponseEntity<List<FlightScheduleResponseDTO>> searchByDepartureDate(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate departureDate) {
        List<FlightScheduleResponseDTO> flightSchedules = flightScheduleService.searchByDepartureDate(departureDate);
        return ResponseEntity.ok(flightSchedules);
    }

    // Search flight schedules by from and to countries
    @GetMapping("/search/by-countries")
    public ResponseEntity<List<FlightScheduleResponseDTO>> searchByFromAndToCountry(
            @RequestParam String fromCountry, @RequestParam String toCountry) {
        List<FlightScheduleResponseDTO> flightSchedules = 
                flightScheduleService.searchByFromAndToCountry(fromCountry, toCountry);
        return ResponseEntity.ok(flightSchedules);
    }

    // Search flight schedules by from and to countries and departure date
    @GetMapping("/search/by-countries-and-date")
    public ResponseEntity<List<FlightScheduleResponseDTO>> searchByFromAndToCountryAndDepartureDate(
            @RequestParam String fromCountry, 
            @RequestParam String toCountry,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate departureDate) {
        List<FlightScheduleResponseDTO> flightSchedules = 
                flightScheduleService.searchByFromAndToCountryAndDepartureDate(fromCountry, toCountry, departureDate);
        return ResponseEntity.ok(flightSchedules);
    }
}