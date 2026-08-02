<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Bookings - Air Ticket Reservation System</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100 min-h-screen">

<jsp:include page="../common/navbar.jsp"/>

<div class="max-w-6xl mx-auto px-4 py-8">
    <h1 class="text-2xl font-bold text-gray-800 mb-6">My Bookings</h1>

    <!-- Search -->
    <div class="mb-4 flex items-center">
        <input id="searchInput"
               type="text"
               placeholder="Search by passenger name, email, or destination..."
               class="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring focus:ring-blue-300 focus:outline-none"/>
    </div>

    <!-- Loading -->
    <div id="loading" class="text-center text-gray-600 py-6">
        Loading bookings...
    </div>

    <!-- Error -->
    <div id="error" class="hidden text-center text-red-500 py-6"></div>

    <!-- Bookings list -->
    <div id="bookingsContainer" class="grid md:grid-cols-2 gap-6"></div>
</div>

<script src="${pageContext.request.contextPath}/resources/js/bookings/myBookings.js"></script>
</body>
</html>
