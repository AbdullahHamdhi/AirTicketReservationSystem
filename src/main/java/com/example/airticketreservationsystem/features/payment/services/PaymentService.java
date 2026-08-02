package com.example.airticketreservationsystem.features.payment.services;

import com.example.airticketreservationsystem.features.booking.models.Booking;
import com.example.airticketreservationsystem.features.booking.repos.BookingRepository;
import com.example.airticketreservationsystem.features.payment.dtos.PaymentRequestDTO;
import com.example.airticketreservationsystem.features.payment.dtos.PaymentResponseDTO;
import com.example.airticketreservationsystem.features.payment.models.Payment;
import com.example.airticketreservationsystem.features.payment.repos.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final BookingRepository bookingRepository;

    @Autowired
    public PaymentService(PaymentRepository paymentRepository, BookingRepository bookingRepository) {
        this.paymentRepository = paymentRepository;
        this.bookingRepository = bookingRepository;
    }

    public PaymentResponseDTO createPayment(PaymentRequestDTO paymentRequestDTO) {
        // Find booking
        Booking booking = bookingRepository.findByIdAndIsDeletedFalse(paymentRequestDTO.getBookingId());
        if (booking == null) {
            throw new RuntimeException("Booking not found");
        }

        // Check if payment already exists for this booking
        Payment existingPayment = paymentRepository.findByBookingIdAndIsDeletedFalse(booking.getId());
        if (existingPayment != null) {
            throw new RuntimeException("Payment already exists for this booking");
        }

        // Create payment
        Payment payment = new Payment();
        payment.setBooking(booking);
        payment.setPaidAmount(paymentRequestDTO.getPaidAmount());
        payment.setStatus(paymentRequestDTO.getStatus());
        payment.setPaymentType(paymentRequestDTO.getPaymentType());
        payment.setAdditionalNotes(paymentRequestDTO.getAdditionalNotes());
        payment.setIsDeleted(false);
        payment.setCreatedAt(LocalDateTime.now());
        payment.setUpdatedAt(LocalDateTime.now());

        // Save payment
        Payment savedPayment = paymentRepository.save(payment);

        // Create response
        return new PaymentResponseDTO(savedPayment);
    }

    public List<PaymentResponseDTO> getAllPayments() {
        List<Payment> payments = paymentRepository.findByIsDeletedFalse();
        return payments.stream()
                .map(PaymentResponseDTO::new)
                .collect(Collectors.toList());
    }

    public PaymentResponseDTO getPaymentById(Long id) {
        Payment payment = paymentRepository.findByIdAndIsDeletedFalse(id);
        if (payment == null) {
            throw new RuntimeException("Payment not found");
        }
        return new PaymentResponseDTO(payment);
    }

    public PaymentResponseDTO getPaymentByBookingId(Long bookingId) {
        Payment payment = paymentRepository.findByBookingIdAndIsDeletedFalse(bookingId);
        if (payment == null) {
            throw new RuntimeException("Payment not found for this booking");
        }
        return new PaymentResponseDTO(payment);
    }

    public List<PaymentResponseDTO> getPaymentsByStatus(String status) {
        List<Payment> payments = paymentRepository.findByStatusAndIsDeletedFalse(status);
        return payments.stream()
                .map(PaymentResponseDTO::new)
                .collect(Collectors.toList());
    }
    public PaymentResponseDTO updatePaymentStatus(Long id, String status) {
        // Validate input parameters
        if (id == null) {
            throw new IllegalArgumentException("Payment ID cannot be null");
        }
        if (status == null || status.trim().isEmpty()) {
            throw new IllegalArgumentException("Payment status cannot be null or empty");
        }

        // Find the payment
        Payment payment = paymentRepository.findByIdAndIsDeletedFalse(id);
        if (payment == null) {
            throw new RuntimeException("Payment not found");
        }

        // Update only the status and timestamp
        payment.setStatus(status.trim());
        payment.setUpdatedAt(LocalDateTime.now());

        // Save the updated payment
        Payment updatedPayment = paymentRepository.save(payment);

        // Return the response DTO
        return new PaymentResponseDTO(updatedPayment);
    }
    public PaymentResponseDTO updatePayment(Long id, PaymentRequestDTO paymentRequestDTO) {
        Payment payment = paymentRepository.findByIdAndIsDeletedFalse(id);
        if (payment == null) {
            throw new RuntimeException("Payment not found");
        }

        // Check if booking ID changed
        if (!payment.getBooking().getId().equals(paymentRequestDTO.getBookingId())) {
            Booking booking = bookingRepository.findByIdAndIsDeletedFalse(paymentRequestDTO.getBookingId());
            if (booking == null) {
                throw new RuntimeException("Booking not found");
            }
            
            // Check if new booking already has a payment
            Payment existingPayment = paymentRepository.findByBookingIdAndIsDeletedFalse(booking.getId());
            if (existingPayment != null && !existingPayment.getId().equals(id)) {
                throw new RuntimeException("Payment already exists for this booking");
            }
            
            payment.setBooking(booking);
        }

        // Update payment details
        payment.setPaidAmount(paymentRequestDTO.getPaidAmount());
        payment.setStatus(paymentRequestDTO.getStatus());
        payment.setPaymentType(paymentRequestDTO.getPaymentType());
        payment.setAdditionalNotes(paymentRequestDTO.getAdditionalNotes());
        payment.setUpdatedAt(LocalDateTime.now());

        // Save updated payment
        Payment updatedPayment = paymentRepository.save(payment);

        // Create response
        return new PaymentResponseDTO(updatedPayment);
    }

    public void deletePayment(Long id) {
        Payment payment = paymentRepository.findByIdAndIsDeletedFalse(id);
        if (payment == null) {
            throw new RuntimeException("Payment not found");
        }

        // Soft delete
        payment.setIsDeleted(true);
        payment.setUpdatedAt(LocalDateTime.now());
        paymentRepository.save(payment);
    }
}