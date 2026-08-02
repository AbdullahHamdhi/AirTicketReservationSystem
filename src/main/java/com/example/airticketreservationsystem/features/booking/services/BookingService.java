package com.example.airticketreservationsystem.features.booking.services;

import com.example.airticketreservationsystem.features.booking.dtos.BookingRequestDTO;
import com.example.airticketreservationsystem.features.booking.dtos.BookingResponseDTO;
import com.example.airticketreservationsystem.features.booking.models.Booking;
import com.example.airticketreservationsystem.features.booking.repos.BookingRepository;
import com.example.airticketreservationsystem.features.payment.dtos.PaymentResponseDTO;
import com.example.airticketreservationsystem.features.payment.models.Payment;
import com.example.airticketreservationsystem.features.payment.repos.PaymentRepository;
import com.example.airticketreservationsystem.features.scheduling.models.FlightSchedule;
import com.example.airticketreservationsystem.features.scheduling.repos.FlightScheduleRepository;
import com.example.airticketreservationsystem.features.user.models.Passenger;
import com.example.airticketreservationsystem.features.user.repos.PassengerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final PassengerRepository passengerRepository;
    private final FlightScheduleRepository flightScheduleRepository;
    private final PaymentRepository paymentRepository;

    @Autowired
    public BookingService(BookingRepository bookingRepository, 
                         PassengerRepository passengerRepository,
                         FlightScheduleRepository flightScheduleRepository,
                         PaymentRepository paymentRepository) {
        this.bookingRepository = bookingRepository;
        this.passengerRepository = passengerRepository;
        this.flightScheduleRepository = flightScheduleRepository;
        this.paymentRepository = paymentRepository;
    }

    public BookingResponseDTO createBooking(BookingRequestDTO bookingRequestDTO) {
        // Find passenger
        Passenger passenger = passengerRepository.findById(bookingRequestDTO.getPassengerId())
                .orElseThrow(() -> new RuntimeException("Passenger not found"));

        // Find schedule
        FlightSchedule schedule = flightScheduleRepository.findById(bookingRequestDTO.getScheduleId())
                .orElseThrow(() -> new RuntimeException("Flight schedule not found"));

        // Create booking
        Booking booking = new Booking();
        booking.setPassenger(passenger);
        booking.setSchedule(schedule);
        booking.setClassATickets(bookingRequestDTO.getClassATickets());
        booking.setClassBTickets(bookingRequestDTO.getClassBTickets());
        booking.setClassCTickets(bookingRequestDTO.getClassCTickets());
        booking.setIsDeleted(false);
        booking.setCreatedAt(LocalDateTime.now());
        booking.setUpdatedAt(LocalDateTime.now());

        // Calculate total bill
        double totalBill = calculateTotalBill(booking, schedule);
        booking.setTotalBill(totalBill);

        // Save booking
        Booking savedBooking = bookingRepository.save(booking);

        // Create response
        return new BookingResponseDTO(savedBooking);
    }

    public List<BookingResponseDTO> getAllBookings() {
        List<Booking> bookings = bookingRepository.findByIsDeletedFalse();
        return bookings.stream()
                .map(booking -> {
                    BookingResponseDTO responseDTO = new BookingResponseDTO(booking);
                    // Check if payment exists for this booking
                    Payment payment = paymentRepository.findByBookingIdAndIsDeletedFalse(booking.getId());
                    if (payment != null) {
                        responseDTO.setPayment(new PaymentResponseDTO(payment));
                    }
                    return responseDTO;
                })
                .collect(Collectors.toList());
    }

    public BookingResponseDTO getBookingById(Long id) {
        Booking booking = bookingRepository.findByIdAndIsDeletedFalse(id);
        if (booking == null) {
            throw new RuntimeException("Booking not found");
        }

        BookingResponseDTO responseDTO = new BookingResponseDTO(booking);
        
        // Check if payment exists for this booking
        Payment payment = paymentRepository.findByBookingIdAndIsDeletedFalse(booking.getId());
        if (payment != null) {
            responseDTO.setPayment(new PaymentResponseDTO(payment));
        }
        
        return responseDTO;
    }

    public List<BookingResponseDTO> getBookingsByPassengerId(Long passengerId) {
        List<Booking> bookings = bookingRepository.findByPassengerIdAndIsDeletedFalse(passengerId);
        return bookings.stream()
                .map(booking -> {
                    BookingResponseDTO responseDTO = new BookingResponseDTO(booking);
                    // Check if payment exists for this booking
                    Payment payment = paymentRepository.findByBookingIdAndIsDeletedFalse(booking.getId());
                    if (payment != null) {
                        responseDTO.setPayment(new PaymentResponseDTO(payment));
                    }
                    return responseDTO;
                })
                .collect(Collectors.toList());
    }

    public BookingResponseDTO updateBooking(Long id, BookingRequestDTO bookingRequestDTO) {
        Booking booking = bookingRepository.findByIdAndIsDeletedFalse(id);
        if (booking == null) {
            throw new RuntimeException("Booking not found");
        }

        // Find passenger if ID changed
        if (!booking.getPassenger().getId().equals(bookingRequestDTO.getPassengerId())) {
            Passenger passenger = passengerRepository.findById(bookingRequestDTO.getPassengerId())
                    .orElseThrow(() -> new RuntimeException("Passenger not found"));
            booking.setPassenger(passenger);
        }

        // Find schedule if ID changed
        if (!booking.getSchedule().getId().equals(bookingRequestDTO.getScheduleId())) {
            FlightSchedule schedule = flightScheduleRepository.findById(bookingRequestDTO.getScheduleId())
                    .orElseThrow(() -> new RuntimeException("Flight schedule not found"));
            booking.setSchedule(schedule);
        }

        // Update booking details
        booking.setClassATickets(bookingRequestDTO.getClassATickets());
        booking.setClassBTickets(bookingRequestDTO.getClassBTickets());
        booking.setClassCTickets(bookingRequestDTO.getClassCTickets());
        booking.setUpdatedAt(LocalDateTime.now());

        // Recalculate total bill
        double totalBill = calculateTotalBill(booking, booking.getSchedule());
        booking.setTotalBill(totalBill);

        // Save updated booking
        Booking updatedBooking = bookingRepository.save(booking);

        // Create response
        BookingResponseDTO responseDTO = new BookingResponseDTO(updatedBooking);
        
        // Check if payment exists for this booking
        Payment payment = paymentRepository.findByBookingIdAndIsDeletedFalse(updatedBooking.getId());
        if (payment != null) {
            responseDTO.setPayment(new PaymentResponseDTO(payment));
        }
        
        return responseDTO;
    }

    public void deleteBooking(Long id) {
        Booking booking = bookingRepository.findByIdAndIsDeletedFalse(id);
        if (booking == null) {
            throw new RuntimeException("Booking not found");
        }

        // Soft delete
        booking.setIsDeleted(true);
        booking.setUpdatedAt(LocalDateTime.now());
        bookingRepository.save(booking);

        // Also soft delete associated payment if exists
        Payment payment = paymentRepository.findByBookingIdAndIsDeletedFalse(id);
        if (payment != null) {
            payment.setIsDeleted(true);
            payment.setUpdatedAt(LocalDateTime.now());
            paymentRepository.save(payment);
        }
    }

    private double calculateTotalBill(Booking booking, FlightSchedule schedule) {
        double classATotal = booking.getClassATickets() * schedule.getClassASeatPrice();
        double classBTotal = booking.getClassBTickets() * schedule.getClassBSeatPrice();
        double classCTotal = booking.getClassCTickets() * schedule.getClassCSeatPrice();
        return classATotal + classBTotal + classCTotal;
    }
}