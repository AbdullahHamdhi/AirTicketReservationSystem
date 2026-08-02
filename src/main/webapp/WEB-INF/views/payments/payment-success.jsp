<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Payment Success</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100 flex items-center justify-center min-h-screen">

<div id="paymentCard" class="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md text-center hidden">
    <div class="mb-6">
        <svg class="w-16 h-16 mx-auto text-green-500" fill="none" stroke="currentColor" stroke-width="2"
             viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round"
                  d="M9 12l2 2l4-4m5 2a9 9 0 11-18 0a9 9 0 0118 0z"/>
        </svg>
    </div>

    <h1 class="text-2xl font-bold text-green-600 mb-2">Payment Successful!</h1>
    <p class="text-gray-600 mb-6">Your payment has been recorded successfully.</p>

    <div id="paymentDetails" class="bg-gray-50 border rounded-lg p-4 text-left space-y-2"></div>

    <div class="mt-6 flex justify-center space-x-4">
        <a href="/" class="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700">Go Home</a>

    </div>
</div>

<!-- link to external JS -->
<script src="${pageContext.request.contextPath}/resources/js/payments/paymentSuccess.js"></script>

</body>
</html>
