<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Logout - Air Ticket Reservation System</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="min-h-screen bg-gradient-to-br from-black to-blue-900 flex items-center justify-center">
    <div class="bg-gray-800 bg-opacity-90 p-8 rounded-lg shadow-lg max-w-md w-full mx-4">
        <div class="text-center">
            <h2 class="text-2xl font-bold text-white mb-6">Confirm Logout</h2>
            <p class="text-gray-300 mb-8">Are you sure you want to logout?</p>
            
            <div class="flex space-x-4 justify-center">
                <button id="yesBtn" class="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg transition duration-200">
                    Yes, Logout
                </button>
                <button id="noBtn" class="bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-6 rounded-lg transition duration-200">
                    No, Stay
                </button>
            </div>
        </div>
    </div>

    <script>
        document.addEventListener("DOMContentLoaded", function() {
            document.getElementById("yesBtn").addEventListener("click", function() {
                localStorage.clear();
                window.location.href = "/";
            });
            
            document.getElementById("noBtn").addEventListener("click", function() {
                window.location.href = "/";
            });
        });
    </script>
</body>
</html>