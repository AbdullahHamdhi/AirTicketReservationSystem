package com.example.airticketreservationsystem.features.scheduling.repos;

import com.example.airticketreservationsystem.features.scheduling.models.FlightSchedule;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface FlightScheduleRepository extends JpaRepository<FlightSchedule, Long> {
    
    // Find all flight schedules that are not deleted
    List<FlightSchedule> findByIsDeletedFalse();
    
    // Find flight schedules by departure date that are not deleted
    List<FlightSchedule> findByDepartureDateAndIsDeletedFalse(LocalDate departureDate);
    
    // Find flight schedules by from and to countries that are not deleted
    List<FlightSchedule> findByFromCountryAndToCountryAndIsDeletedFalse(String fromCountry, String toCountry);
    
    // Find flight schedules by from and to countries and departure date that are not deleted
    List<FlightSchedule> findByFromCountryAndToCountryAndDepartureDateAndIsDeletedFalse(
            String fromCountry, String toCountry, LocalDate departureDate);
}