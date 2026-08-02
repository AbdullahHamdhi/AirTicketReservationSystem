<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Create Flight Schedule</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css">
    <link rel="stylesheet" href="/css/shadcn.css">
    <!-- Font Awesome for icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        body {
            background-color: hsl(var(--background));
            color: hsl(var(--foreground));
        }
        .btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            border-radius: var(--radius);
            font-weight: 500;
            padding: 0.5rem 1rem;
            transition: background-color 0.2s, color 0.2s;
        }
        .btn-primary {
            background-color: hsl(var(--primary));
            color: hsl(var(--primary-foreground));
        }
        .btn-primary:hover {
            background-color: hsl(var(--primary) / 0.9);
        }
        .btn-secondary {
            background-color: hsl(var(--secondary));
            color: hsl(var(--secondary-foreground));
        }
        .btn-secondary:hover {
            background-color: hsl(var(--secondary) / 0.9);
        }
        .input {
            border: 1px solid hsl(var(--input));
            border-radius: var(--radius);
            padding: 0.5rem;
            background-color: transparent;
            width: 100%;
        }
        .input:focus {
            outline: none;
            border-color: hsl(var(--ring));
            box-shadow: 0 0 0 1px hsl(var(--ring));
        }
        .form-group {
            margin-bottom: 1rem;
        }
        .form-label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 500;
        }
        .card {
            background-color: hsl(var(--card));
            color: hsl(var(--card-foreground));
            border-radius: var(--radius);
            border: 1px solid hsl(var(--border));
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
    </style>
</head>
<body class="min-h-screen">
    <div id="notification" class="fixed top-4 right-4 p-4 rounded-md bg-green-500 text-white" style="display: none;"></div>
    
    <header class="bg-white dark:bg-gray-900 shadow-md">
        <div class="container mx-auto px-4 py-6 flex justify-between items-center">
            <div class="flex items-center">
                <button id="backBtn" class="btn btn-secondary mr-4">
                    <i class="fas fa-arrow-left mr-2"></i> Back
                </button>
                <h1 class="text-2xl font-bold">Create Flight Schedule</h1>
            </div>
            <div>
                <span id="adminName" class="mr-4">Admin</span>
                <button id="logoutBtn" class="btn btn-primary">
                    <i class="fas fa-sign-out-alt mr-2"></i> Logout
                </button>
            </div>
        </div>
    </header>

    <main class="container mx-auto px-4 py-8">
        <div class="max-w-3xl mx-auto">
            <div class="card p-6">
                <form id="scheduleForm">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <!-- Plane Type -->
                        <div class="form-group">
                            <label for="planeType" class="form-label">Plane Type</label>
                            <input type="text" id="planeType" name="planeType" class="input" placeholder="e.g. Boeing 737" required>
                        </div>
                        
                        <!-- Departure Date -->
                        <div class="form-group">
                            <label for="departureDate" class="form-label">Departure Date</label>
                            <input type="date" id="departureDate" name="departureDate" class="input" required>
                        </div>
                        
                        <!-- Start Time -->
                        <div class="form-group">
                            <label for="startTime" class="form-label">Start Time</label>
                            <input type="time" id="startTime" name="startTime" class="input" required>
                        </div>
                        
                        <!-- End Time -->
                        <div class="form-group">
                            <label for="endTime" class="form-label">End Time</label>
                            <input type="time" id="endTime" name="endTime" class="input" required>
                        </div>
                        
                        <!-- From Country -->
                        <div class="form-group">
                            <label for="fromCountry" class="form-label">From Country</label>
                            <input type="text" id="fromCountry" name="fromCountry" class="input" placeholder="e.g. United States" required>
                        </div>
                        
                        <!-- To Country -->
                        <div class="form-group">
                            <label for="toCountry" class="form-label">To Country</label>
                            <input type="text" id="toCountry" name="toCountry" class="input" placeholder="e.g. Japan" required>
                        </div>
                        
                        <!-- Class A Seat Price -->
                        <div class="form-group">
                            <label for="classASeatPrice" class="form-label">Class A Seat Price</label>
                            <input type="number" id="classASeatPrice" name="classASeatPrice" class="input" placeholder="e.g. 500.00" step="0.01" min="0" required>
                        </div>
                        
                        <!-- Class B Seat Price -->
                        <div class="form-group">
                            <label for="classBSeatPrice" class="form-label">Class B Seat Price</label>
                            <input type="number" id="classBSeatPrice" name="classBSeatPrice" class="input" placeholder="e.g. 300.00" step="0.01" min="0" required>
                        </div>
                        
                        <!-- Class C Seat Price -->
                        <div class="form-group md:col-span-2">
                            <label for="classCSeatPrice" class="form-label">Class C Seat Price</label>
                            <input type="number" id="classCSeatPrice" name="classCSeatPrice" class="input" placeholder="e.g. 100.00" step="0.01" min="0" required>
                        </div>
                    </div>
                    
                    <div class="mt-6 flex justify-end">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-save mr-2"></i> Create Schedule
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </main>

    <script src="/resources/js/admin/scheduleCreate.js"></script>
</body>
</html>