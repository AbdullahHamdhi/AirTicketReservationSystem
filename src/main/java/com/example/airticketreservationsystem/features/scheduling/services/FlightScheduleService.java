package com.example.airticketreservationsystem.features.scheduling.services;

import com.example.airticketreservationsystem.features.scheduling.dtos.FlightScheduleRequestDTO;
import com.example.airticketreservationsystem.features.scheduling.dtos.FlightScheduleResponseDTO;
import com.example.airticketreservationsystem.features.scheduling.models.FlightSchedule;
import com.example.airticketreservationsystem.features.scheduling.repos.FlightScheduleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class FlightScheduleService {

    private final FlightScheduleRepository flightScheduleRepository;

    @Autowired
    public FlightScheduleService(FlightScheduleRepository flightScheduleRepository) {
        this.flightScheduleRepository = flightScheduleRepository;
    }

    // Create a new flight schedule
    public FlightScheduleResponseDTO createFlightSchedule(FlightScheduleRequestDTO requestDTO) {
        FlightSchedule flightSchedule = new FlightSchedule(
                requestDTO.getPlaneType(),
                requestDTO.getDepartureDate(),
                requestDTO.getStartTime(),
                requestDTO.getEndTime(),
                requestDTO.getFromCountry(),
                requestDTO.getToCountry(),
                requestDTO.getClassASeatPrice(),
                requestDTO.getClassBSeatPrice(),
                requestDTO.getClassCSeatPrice()
        );
        
        FlightSchedule savedFlightSchedule = flightScheduleRepository.save(flightSchedule);
        return new FlightScheduleResponseDTO(savedFlightSchedule);
    }

    // Get all flight schedules (not deleted)
    public List<FlightScheduleResponseDTO> getAllFlightSchedules() {
        return flightScheduleRepository.findByIsDeletedFalse()
                .stream()
                .map(FlightScheduleResponseDTO::new)
                .collect(Collectors.toList());
    }

    // Get flight schedule by ID
    public FlightScheduleResponseDTO getFlightScheduleById(Long id) {
        FlightSchedule flightSchedule = flightScheduleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Flight schedule not found with id: " + id));
        
        if (flightSchedule.getIsDeleted()) {
            throw new RuntimeException("Flight schedule with id: " + id + " has been deleted");
        }
        
        return new FlightScheduleResponseDTO(flightSchedule);
    }

    // Update flight schedule
    public FlightScheduleResponseDTO updateFlightSchedule(Long id, FlightScheduleRequestDTO requestDTO) {
        FlightSchedule flightSchedule = flightScheduleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Flight schedule not found with id: " + id));
        
        if (flightSchedule.getIsDeleted()) {
            throw new RuntimeException("Flight schedule with id: " + id + " has been deleted");
        }
        
        // Update the fields
        flightSchedule.setPlaneType(requestDTO.getPlaneType());
        flightSchedule.setDepartureDate(requestDTO.getDepartureDate());
        flightSchedule.setStartTime(requestDTO.getStartTime());
        flightSchedule.setEndTime(requestDTO.getEndTime());
        flightSchedule.setFromCountry(requestDTO.getFromCountry());
        flightSchedule.setToCountry(requestDTO.getToCountry());
        flightSchedule.setClassASeatPrice(requestDTO.getClassASeatPrice());
        flightSchedule.setClassBSeatPrice(requestDTO.getClassBSeatPrice());
        flightSchedule.setClassCSeatPrice(requestDTO.getClassCSeatPrice());
        
        FlightSchedule updatedFlightSchedule = flightScheduleRepository.save(flightSchedule);
        return new FlightScheduleResponseDTO(updatedFlightSchedule);
    }

    // Soft delete flight schedule
    public void deleteFlightSchedule(Long id) {
        FlightSchedule flightSchedule = flightScheduleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Flight schedule not found with id: " + id));
        
        flightSchedule.setIsDeleted(true);
        flightScheduleRepository.save(flightSchedule);
    }

    // Search flight schedules by departure date
    public List<FlightScheduleResponseDTO> searchByDepartureDate(LocalDate departureDate) {
        return flightScheduleRepository.findByDepartureDateAndIsDeletedFalse(departureDate)
                .stream()
                .map(FlightScheduleResponseDTO::new)
                .collect(Collectors.toList());
    }

    // Search flight schedules by from and to countries
    public List<FlightScheduleResponseDTO> searchByFromAndToCountry(String fromCountry, String toCountry) {
        return flightScheduleRepository.findByFromCountryAndToCountryAndIsDeletedFalse(fromCountry, toCountry)
                .stream()
                .map(FlightScheduleResponseDTO::new)
                .collect(Collectors.toList());
    }

    // Search flight schedules by from and to countries and departure date
    public List<FlightScheduleResponseDTO> searchByFromAndToCountryAndDepartureDate(
            String fromCountry, String toCountry, LocalDate departureDate) {
        return flightScheduleRepository.findByFromCountryAndToCountryAndDepartureDateAndIsDeletedFalse(
                        fromCountry, toCountry, departureDate)
                .stream()
                .map(FlightScheduleResponseDTO::new)
                .collect(Collectors.toList());
    }
}