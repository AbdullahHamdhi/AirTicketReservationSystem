<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css">
    <link rel="stylesheet" href="/css/shadcn.css">
    <!-- Font Awesome for icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        body {
            background-color: hsl(var(--background));
            color: hsl(var(--foreground));
        }
        .card {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
        }
        .icon {
            font-size: 2rem;
            margin-bottom: 1rem;
        }
    </style>
</head>
<body class="min-h-screen">
    <header class="bg-white dark:bg-gray-900 shadow-md">
        <div class="container mx-auto px-4 py-6 flex justify-between items-center">
            <h1 class="text-2xl font-bold">Admin Dashboard</h1>
            <div>
                <span id="adminName" class="mr-4">Admin</span>
                <button id="logoutBtn" class="px-4 py-2 bg-black text-white rounded hover:bg-gray-800">Logout</button>
            </div>
        </div>
    </header>

    <main class="container mx-auto px-4 py-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <!-- Schedule Management -->
            <a href="/admin/schedules" class="card bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-center">
                <div class="icon text-black dark:text-white">
                    <i class="fas fa-calendar-alt"></i>
                </div>
                <h2 class="text-xl font-semibold mb-2">Schedule Management</h2>
                <p class="text-gray-600 dark:text-gray-300">Manage flight schedules and timings</p>
            </a>

            <!-- Booking Management -->
            <a href="/admin/bookings" class="card bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-center">
                <div class="icon text-black dark:text-white">
                    <i class="fas fa-ticket-alt"></i>
                </div>
                <h2 class="text-xl font-semibold mb-2">Booking Management</h2>
                <p class="text-gray-600 dark:text-gray-300">View and manage customer bookings</p>
            </a>

            <!-- Admin Management -->
            <a href="/admin/admins" class="card bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-center">
                <div class="icon text-black dark:text-white">
                    <i class="fas fa-user-shield"></i>
                </div>
                <h2 class="text-xl font-semibold mb-2">Admin Management</h2>
                <p class="text-gray-600 dark:text-gray-300">Manage admin accounts and permissions</p>
            </a>

            <!-- Support Management -->
            <a href="/admin/support" class="card bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-center">
                <div class="icon text-black dark:text-white">
                    <i class="fas fa-headset"></i>
                </div>
                <h2 class="text-xl font-semibold mb-2">Support Management</h2>
                <p class="text-gray-600 dark:text-gray-300">Handle customer support tickets</p>
            </a>

            <!-- Promotion Management -->
            <a href="/admin/promotions" class="card bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-center">
                <div class="icon text-black dark:text-white">
                    <i class="fas fa-percentage"></i>
                </div>
                <h2 class="text-xl font-semibold mb-2">Promotion Management</h2>
                <p class="text-gray-600 dark:text-gray-300">Create and manage promotional offers</p>
            </a>

            <!-- Passenger Management -->
            <a href="/admin/passengers" class="card bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-center">
                <div class="icon text-black dark:text-white">
                    <i class="fas fa-users"></i>
                </div>
                <h2 class="text-xl font-semibold mb-2">Passenger Management</h2>
                <p class="text-gray-600 dark:text-gray-300">Manage passenger accounts and details</p>
            </a>

            <!-- Payment Management -->
            <a href="/admin/payments" class="card bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-center">
                <div class="icon text-black dark:text-white">
                    <i class="fas fa-credit-card"></i>
                </div>
                <h2 class="text-xl font-semibold mb-2">Payment Management</h2>
                <p class="text-gray-600 dark:text-gray-300">Track and manage payment transactions</p>
            </a>
        </div>
    </main>

    <script>
        // Check if user is logged in
        document.addEventListener('DOMContentLoaded', function() {
            const adminId = localStorage.getItem('adminId');
            const adminName = localStorage.getItem('adminName');
            
            if (!adminId) {
                window.location.href = '/admin-login';
            } else {
                document.getElementById('adminName').textContent = 'Admin';
            }
            
            // Logout functionality
            document.getElementById('logoutBtn').addEventListener('click', function() {
                localStorage.removeItem('adminId');
                localStorage.removeItem('adminName');
                localStorage.removeItem('adminEmail');
                window.location.href = '/admin-login';
            });
        });
    </script>
</body>
</html>