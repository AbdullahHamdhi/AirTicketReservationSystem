package com.example.airticketreservationsystem.web;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

/**
 * Controller for handling web views
 */
@Controller
public class HomeController {


    @GetMapping("/")
    public String home() {
        return "index";
    }

    @GetMapping("/logout")
    public String logout() {
        return "logout";
    }


    @GetMapping("/login")
    public String login() {
        return "login";
    }
    
    @GetMapping("/register")
    public String register() {
        return "register";
    }
    
    @GetMapping("/profile")
    public String profile() {
        return "profile";
    }

    @GetMapping("/admin-login")
    public String adminLogin() {
        return "admin/admin_login";
    }

    @GetMapping("/admin-dashboard")
    public String adminDashboard() {
        return "admin/admin_dashboard";
    }

    //schedule management routes
    @GetMapping("/admin/schedules")
    public String scheduleList() {
        return "admin/schedules";
    }

    @GetMapping("/admin/schedules/create")
    public String createSchedule() {
        return "schedules/create";
    }

    @GetMapping("/admin/schedules/edit")
    public String editSchedule() {
        return "schedules/edit";
    }

    //admin management routes
    @GetMapping("/admin/admins")
    public String adminList() {
        return "admin/admins";
    }
    
    //promotion management routes
    @GetMapping("/admin/promotions")
    public String promotionList() {
        return "admin/promotions/promotions";
    }
    
    @GetMapping("/admin/promotions/create")
    public String createPromotion() {
        return "admin/promotions/create";
    }
    
    @GetMapping("/admin/promotions/edit")
    public String editPromotion() {
        return "admin/promotions/edit";
    }

    //bookings
    @GetMapping("/create-booking")
    public String createBooking() {
        return "bookings/create-booking";
    }

    @GetMapping("/my-bookings")
    public String myBookings() {
        return "bookings/my-bookings";
    }

    @GetMapping("/admin/bookings")
    public String adminBookings() {
        return "bookings/admin-bookings";
    }

    //payments
    @GetMapping("/create-payment")
    public String createPayment() {
        return "payments/create-payment";
    }

    @GetMapping("/payment-success")
    public String paymentSuccess() {
        return "payments/payment-success";
    }

    @GetMapping("/my-payments")
    public String myPayments() {
        return "payments/my-payments";
    }

    @GetMapping("/admin/payments")
    public String adminPayments(){return "payments/admin-payments";}

    //tickets
    @GetMapping("/my-tickets")
    public String myTickets(){return "tickets/my-tickets";}

    @GetMapping("/create-ticket")
    public String createTicket(){return "tickets/create-ticket";}

    @GetMapping("/edit-ticket")
    public String editTicket(){return "tickets/edit-ticket";}

    @GetMapping("/admin/support")
    public String adminTickets(){return "tickets/admin-tickets";}

    @GetMapping("/admin/passengers")
    public String adminPassengers(){return "admin/passengers";}





}