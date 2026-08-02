<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Make Payment - Air Ticket Reservation System</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100">
<jsp:include page="../common/navbar.jsp"/>

<div class="max-w-3xl mx-auto p-4 sm:p-6 lg:p-8 mt-8">
    <div class="bg-white shadow-lg rounded-lg overflow-hidden">
        <div class="bg-gradient-to-r from-green-800 to-green-600 p-4 sm:p-6">
            <h1 class="text-white text-2xl font-bold">Complete Your Payment</h1>
            <p class="text-green-100 mt-2">Confirm booking and choose payment method</p>
        </div>

        <div class="p-6 space-y-6">
            <!-- Booking summary -->
            <div id="bookingSummary" class="bg-green-50 p-4 rounded-lg">
                <p class="text-sm text-gray-500">Loading booking details...</p>
            </div>

            <!-- Coupon Section -->
            <div class="bg-blue-50 p-4 rounded-lg">
                <h3 class="text-lg font-medium text-gray-900 mb-3">Apply Coupon Code</h3>
                <div class="flex space-x-2">
                    <input type="text" id="couponCode" placeholder="Enter coupon code" class="flex-1 border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
                    <button type="button" id="applyCouponBtn" class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
                        Apply
                    </button>
                </div>
                <div id="couponMessage" class="mt-2 text-sm hidden"></div>
            </div>

            <!-- Payment form -->
            <form id="paymentForm" class="space-y-6">
                <input type="hidden" id="bookingId" name="bookingId">
                <input type="hidden" id="originalAmount" name="originalAmount">
                <input type="hidden" id="appliedCouponCode" name="appliedCouponCode">

                <div>
                    <label for="paidAmount" class="block text-sm font-medium text-gray-700 mb-1">Amount to Pay</label>
                    <input type="number" id="paidAmount" name="paidAmount" class="w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500" readonly>
                </div>

                <div>
                    <label for="paymentType" class="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
                    <select id="paymentType" name="paymentType" class="w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500">
                        <option value="CASH">Cash</option>
                        <option value="CARD">Card</option>
                    </select>
                </div>

                <!-- Card Gateway Section -->
                <div id="cardGateway" class="hidden bg-gray-50 p-4 rounded-lg space-y-4">
                    <h3 class="text-lg font-medium text-gray-900">Card Payment Details</h3>

                    <div>
                        <label for="cardNumber" class="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                        <input type="text" id="cardNumber" placeholder="1234 5678 9012 3456" maxlength="19" class="w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500">
                        <div id="cardNumberError" class="text-red-600 text-sm mt-1 hidden"></div>
                    </div>

                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label for="expiryDate" class="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                            <input type="text" id="expiryDate" placeholder="MM/YY" maxlength="5" class="w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500">
                            <div id="expiryDateError" class="text-red-600 text-sm mt-1 hidden"></div>
                        </div>
                        <div>
                            <label for="cvv" class="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                            <input type="text" id="cvv" placeholder="123" maxlength="4" class="w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500">
                            <div id="cvvError" class="text-red-600 text-sm mt-1 hidden"></div>
                        </div>
                    </div>

                    <div>
                        <label for="cardHolderName" class="block text-sm font-medium text-gray-700 mb-1">Card Holder Name</label>
                        <input type="text" id="cardHolderName" placeholder="John Doe" class="w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500">
                        <div id="cardHolderNameError" class="text-red-600 text-sm mt-1 hidden"></div>
                    </div>
                </div>

                <div>
                    <label for="additionalNotes" class="block text-sm font-medium text-gray-700 mb-1">Additional Notes</label>
                    <textarea id="additionalNotes" name="additionalNotes" rows="3" class="w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"></textarea>
                </div>

                <div id="validationError" class="hidden bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                    <span class="block sm:inline" id="errorMessage"></span>
                </div>

                <div class="flex justify-end">
                    <button type="button" id="confirmPaymentBtn" class="inline-flex items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
                        Confirm Payment
                    </button>
                </div>
            </form>
        </div>
    </div>
</div>

<script src="${pageContext.request.contextPath}/resources/js/payments/createPayment.js"></script>
</body>
</html>