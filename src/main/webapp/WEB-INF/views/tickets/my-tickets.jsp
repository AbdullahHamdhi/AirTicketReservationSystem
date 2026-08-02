<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Tickets - Air Ticket Reservation</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100 min-h-screen">

<jsp:include page="../common/navbar.jsp"/>

<div class="container mx-auto py-8">
    <div class="flex justify-between items-center mb-4">
        <h1 class="text-2xl font-bold">My Support Tickets</h1>
        <a href="/create-ticket" class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Create Ticket</a>
    </div>

    <div id="ticketsContainer" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

    </div>
</div>

<script src="${pageContext.request.contextPath}/resources/js/tickets/myTickets.js"></script>
</body>
</html>
