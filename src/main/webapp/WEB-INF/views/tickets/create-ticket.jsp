<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Create Support Ticket</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100 min-h-screen">

<jsp:include page="../common/navbar.jsp"/>

<div class="container mx-auto py-8">
    <h1 class="text-2xl font-bold mb-6">Create Support Ticket</h1>

    <form id="createTicketForm" class="bg-white p-6 rounded shadow-md max-w-lg mx-auto">
        <div class="mb-4">
            <label class="block text-gray-700 font-medium mb-2">Title</label>
            <input type="text" id="title" class="w-full border px-3 py-2 rounded" required />
            <p id="titleError" class="text-red-500 text-sm mt-1 hidden">Title must be 3-50 characters.</p>
        </div>

        <div class="mb-4">
            <label class="block text-gray-700 font-medium mb-2">Issue</label>
            <textarea id="issue" class="w-full border px-3 py-2 rounded" required></textarea>
            <p id="issueError" class="text-red-500 text-sm mt-1 hidden">Issue must be 10-500 characters.</p>
        </div>

        <div class="mb-4">
            <label class="block text-gray-700 font-medium mb-2">Status</label>
            <select disabled id="status" class="w-full border px-3 py-2 rounded">
                <option value="OPEN">OPEN</option>
                <option value="IN_PROGRESS">IN_PROGRESS</option>
                <option value="CLOSED">CLOSED</option>
            </select>
        </div>

        <button type="submit" class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Create</button>
    </form>
</div>

<script src="${pageContext.request.contextPath}/resources/js/tickets/createTicket.js"></script>
</body>
</html>
