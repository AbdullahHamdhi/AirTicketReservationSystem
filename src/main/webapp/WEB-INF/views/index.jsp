<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Flight Schedules - Air Ticket Reservation System</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gradient-to-br from-black to-blue-900 min-h-screen">
<!-- Navigation Bar -->
<nav class="bg-gradient-to-r from-black to-blue-900 shadow-lg">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
            <div class="flex-shrink-0">
                <a href="/"> <h1 class="text-white text-xl font-bold">Air Ticket Reservation System</h1></a>
            </div>
            <div class="hidden md:block">
                <div class="ml-10 flex items-baseline space-x-4" id="navItems">
                </div>
            </div>
            <div class="md:hidden">
                <button type="button" class="bg-gray-900 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white" id="mobileMenuBtn">
                    <svg class="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>
        </div>
    </div>
    <div class="md:hidden hidden" id="mobileMenu">
        <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3" id="mobileNavItems">
        </div>
    </div>
</nav>

<!-- Main Content -->
<main class="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">

    <div class="mb-8">
        <h2 class="text-3xl font-bold text-white mb-4">Available Flight Schedules</h2>

        <!-- Search Filters -->
        <div class="bg-white/10 backdrop-blur-md rounded-lg p-6 mb-8">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                    <label class="block text-white text-sm font-medium mb-2">From Country</label>
                    <input type="text" id="fromCountry" class="w-full px-3 py-2 bg-white/20 border border-white/30 rounded-md text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter departure country">
                </div>
                <div>
                    <label class="block text-white text-sm font-medium mb-2">To Country</label>
                    <input type="text" id="toCountry" class="w-full px-3 py-2 bg-white/20 border border-white/30 rounded-md text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter destination country">
                </div>
                <div>
                    <label class="block text-white text-sm font-medium mb-2">Departure Date</label>
                    <input type="date" id="departureDate" class="w-full px-3 py-2 bg-white/20 border border-white/30 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                </div>
                <div class="flex items-end">
                    <button id="searchBtn" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition duration-300">
                        Search Flights
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- Loading Spinner -->
    <div id="loadingSpinner" class="hidden flex justify-center items-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
    </div>

    <!-- Flight Schedules Grid -->
    <div id="flightSchedulesGrid" class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <!-- Flight cards will be populated here -->
    </div>

    <!-- No Results Message -->
    <div id="noResultsMessage" class="hidden text-center py-12">
        <div class="text-white text-xl">No flight schedules found.</div>
        <div class="text-white/70 text-sm mt-2">Try adjusting your search criteria.</div>
    </div>
    <jsp:include page="admin/promotionHome.jsp"/>
</main>

<script src="/resources/js/flightSchedules.js"></script>
</body>
</html>