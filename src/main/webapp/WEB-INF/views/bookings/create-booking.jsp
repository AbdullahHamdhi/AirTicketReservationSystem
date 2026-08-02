<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Book Flight - Air Ticket Reservation System</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100">
<jsp:include page="../common/navbar.jsp"/>

<div class="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 mt-8">
    <div class="bg-white shadow-lg rounded-lg overflow-hidden">
        <div class="bg-gradient-to-r from-blue-800 to-blue-600 p-4 sm:p-6">
            <h1 class="text-white text-2xl font-bold">Book Your Flight</h1>
            <p class="text-blue-100 mt-2">Select the number of tickets for each class</p>
        </div>

        <div class="p-4 sm:p-6">
            <div id="scheduleDetails" class="mb-6 p-4 bg-blue-50 rounded-lg">
                <p class="text-sm text-gray-500 mb-2">Loading flight details...</p>
            </div>

            <form id="bookingForm" class="space-y-6">
                <input type="hidden" id="scheduleId" name="scheduleId">

                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div class="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                        <h3 class="font-bold text-lg text-blue-800 mb-2">Class A</h3>
                        <p class="text-gray-500 mb-4" id="classADetails">Premium seats with extra legroom and premium services</p>
                        <p class="text-lg font-bold mb-3" id="classAPrice">Loading price...</p>
                        <p class="text-sm text-gray-500 mb-2" id="classAAvailable">Available seats: Loading...</p>
                        <div>
                            <label for="classATickets" class="block text-sm font-medium text-gray-700 mb-1">Number of tickets:</label>
                            <div class="flex items-center">
                                <button type="button" class="quantity-btn bg-gray-200 px-3 py-1 rounded-l-md" data-field="classATickets" data-action="decrement">-</button>
                                <input type="number" id="classATickets" name="classATickets" min="0" value="0" class="w-16 text-center border-gray-300 focus:ring-blue-500 focus:border-blue-500 py-1 border">
                                <button type="button" class="quantity-btn bg-gray-200 px-3 py-1 rounded-r-md" data-field="classATickets" data-action="increment">+</button>
                            </div>
                        </div>
                    </div>

                    <div class="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                        <h3 class="font-bold text-lg text-blue-800 mb-2">Class B</h3>
                        <p class="text-gray-500 mb-4" id="classBDetails">Standard business class seating with additional amenities</p>
                        <p class="text-lg font-bold mb-3" id="classBPrice">Loading price...</p>
                        <p class="text-sm text-gray-500 mb-2" id="classBAvailable">Available seats: Loading...</p>
                        <div>
                            <label for="classBTickets" class="block text-sm font-medium text-gray-700 mb-1">Number of tickets:</label>
                            <div class="flex items-center">
                                <button type="button" class="quantity-btn bg-gray-200 px-3 py-1 rounded-l-md" data-field="classBTickets" data-action="decrement">-</button>
                                <input type="number" id="classBTickets" name="classBTickets" min="0" value="0" class="w-16 text-center border-gray-300 focus:ring-blue-500 focus:border-blue-500 py-1 border">
                                <button type="button" class="quantity-btn bg-gray-200 px-3 py-1 rounded-r-md" data-field="classBTickets" data-action="increment">+</button>
                            </div>
                        </div>
                    </div>

                    <div class="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                        <h3 class="font-bold text-lg text-blue-800 mb-2">Class C</h3>
                        <p class="text-gray-500 mb-4" id="classCDetails">Economy class with comfortable seating</p>
                        <p class="text-lg font-bold mb-3" id="classCPrice">Loading price...</p>
                        <p class="text-sm text-gray-500 mb-2" id="classCAvailable">Available seats: Loading...</p>
                        <div>
                            <label for="classCTickets" class="block text-sm font-medium text-gray-700 mb-1">Number of tickets:</label>
                            <div class="flex items-center">
                                <button type="button" class="quantity-btn bg-gray-200 px-3 py-1 rounded-l-md" data-field="classCTickets" data-action="decrement">-</button>
                                <input type="number" id="classCTickets" name="classCTickets" min="0" value="0" class="w-16 text-center border-gray-300 focus:ring-blue-500 focus:border-blue-500 py-1 border">
                                <button type="button" class="quantity-btn bg-gray-200 px-3 py-1 rounded-r-md" data-field="classCTickets" data-action="increment">+</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="bg-blue-50 p-4 rounded-lg mt-6">
                    <div class="flex justify-between items-center">
                        <h3 class="font-bold text-lg">Total Cost:</h3>
                        <p class="text-xl font-bold text-blue-800" id="totalCost">$0.00</p>
                    </div>
                </div>

                <div id="validationError" class="hidden bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                    <span class="block sm:inline" id="errorMessage"></span>
                </div>

                <div class="flex justify-end">
                    <button type="button" id="proceedToPaymentBtn" class="inline-flex items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                        Proceed to Payment
                    </button>
                </div>
            </form>
        </div>
    </div>
</div>

<script src="${pageContext.request.contextPath}/resources/js/bookings/createBooking.js"></script>
</body>
</html>