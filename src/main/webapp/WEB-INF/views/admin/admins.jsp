<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Management</title>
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
        }
        .input:focus {
            outline: none;
            border-color: hsl(var(--ring));
            box-shadow: 0 0 0 1px hsl(var(--ring));
        }
        .table-container {
            border-radius: var(--radius);
            border: 1px solid hsl(var(--border));
            overflow: hidden;
        }
        table {
            width: 100%;
            border-collapse: collapse;
        }
        th {
            background-color: hsl(var(--muted));
            color: hsl(var(--muted-foreground));
            font-weight: 500;
            text-align: left;
            padding: 0.75rem 1rem;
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
                <h1 class="text-2xl font-bold">Admin Management</h1>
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
        <div class="flex justify-between items-center mb-6">
            <div class="relative">
                <i class="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                <input 
                    type="text" 
                    id="searchInput" 
                    placeholder="Search admins..." 
                    class="input pl-10 w-64"
                >
            </div>
            <button id="createAdminBtn" class="btn btn-primary">
                <i class="fas fa-plus mr-2"></i> Create Admin
            </button>
        </div>

        <div class="table-container bg-white dark:bg-gray-800 shadow-md">
            <table>
                <thead>
                    <tr class="border-b">
                        <th>ID</th>
                        <th>Username</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody id="adminTableBody">
                    <!-- Table content will be populated by JavaScript -->
                </tbody>
            </table>
        </div>
    </main>

    <!-- Create/Edit Admin Modal -->
    <div id="adminModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center hidden">
        <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg w-full max-w-md">
            <div class="flex justify-between items-center mb-4">
                <h2 id="modalTitle" class="text-xl font-bold">Create Admin</h2>
                <button id="closeModalBtn" class="text-gray-500 hover:text-gray-700">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <form id="adminForm">
                <input type="hidden" id="adminId">
                <div class="mb-4">
                    <label for="username" class="block text-sm font-medium mb-1">Username</label>
                    <input type="text" id="username" class="input w-full" required>
                </div>
                <div class="mb-4">
                    <label for="password" class="block text-sm font-medium mb-1">Password</label>
                    <input type="password" id="password" class="input w-full" required>
                </div>
                <div class="mb-4">
                    <label class="block text-sm font-medium mb-1">Status</label>
                    <div class="flex items-center">
                        <input type="checkbox" id="activeStatus" class="mr-2" checked>
                        <label for="activeStatus">Active</label>
                    </div>
                </div>
                <div class="flex justify-end">
                    <button type="button" id="cancelBtn" class="btn btn-secondary mr-2">Cancel</button>
                    <button type="submit" class="btn btn-primary">Save</button>
                </div>
            </form>
        </div>
    </div>

    <script src="/resources/js/admin/adminManagement.js"></script>
</body>
</html>