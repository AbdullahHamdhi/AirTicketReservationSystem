<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>User Profile - Air Ticket Reservation System</title>
    <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
    <link rel="stylesheet" href="/resources/css/shadcn.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <style>
        .profile-container {
            max-width: 800px;
            margin: 0 auto;
        }
        .form-group {
            margin-bottom: 1.5rem;
        }
        .hidden {
            display: none;
        }
        .notification {
            position: fixed;
            top: 1rem;
            right: 1rem;
            padding: 1rem;
            border-radius: 0.375rem;
            z-index: 50;
            transform: translateX(100%);
            transition: transform 0.3s ease-in-out;
        }
        .notification.show {
            transform: translateX(0);
        }
        .spinner {
            animation: spin 1s linear infinite;
        }
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
    </style>
</head>
<body class="bg-gray-50">
    <jsp:include page="./common/navbar.jsp"/>
    
    <!-- Notification element -->
    <div id="notification" class="notification bg-green-500 text-white hidden">
        <span id="notification-message"></span>
    </div>



    <div class="container mx-auto px-4 py-8 profile-container">
        <div class="bg-white shadow-md rounded-lg p-6 mb-6">
            <div class="flex justify-between items-center mb-6">
                <h1 class="text-2xl font-bold text-gray-800">My Profile</h1>
                <button id="logoutBtn" class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition duration-300 ease-in-out">
                    <i class="fas fa-sign-out-alt mr-2"></i>Logout
                </button>
            </div>
            
            <div id="loading" class="flex justify-center py-8 hidden">
                <i class="fas fa-spinner spinner text-4xl text-blue-500"></i>
            </div>
            
            <div id="profileData" class="hidden">
                <!-- View Mode -->
                <div id="viewMode">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="form-group">
                            <label class="block text-sm font-medium text-gray-700 mb-1">Name</label>
                            <p id="nameDisplay" class="text-lg font-semibold text-gray-800"></p>
                        </div>
                        <div class="form-group">
                            <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                            <p id="emailDisplay" class="text-lg font-semibold text-gray-800"></p>
                        </div>
                        <div class="form-group">
                            <label class="block text-sm font-medium text-gray-700 mb-1">Contact Number</label>
                            <p id="contactNumberDisplay" class="text-lg font-semibold text-gray-800"></p>
                        </div>
                        <div class="form-group">
                            <label class="block text-sm font-medium text-gray-700 mb-1">Country</label>
                            <p id="countryDisplay" class="text-lg font-semibold text-gray-800"></p>
                        </div>
                        <div class="form-group">
                            <label class="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                            <p id="genderDisplay" class="text-lg font-semibold text-gray-800"></p>
                        </div>
                    </div>
                    
                    <div class="flex space-x-4 mt-6">
                        <button id="editProfileBtn" class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition duration-300 ease-in-out">
                            <i class="fas fa-edit mr-2"></i>Edit Profile
                        </button>
                        <button id="deleteAccountBtn" class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition duration-300 ease-in-out">
                            <i class="fas fa-trash-alt mr-2"></i>Delete Account
                        </button>
                    </div>
                </div>
                
                <!-- Edit Mode -->
                <div id="editMode" class="hidden">
                    <form id="updateProfileForm">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div class="form-group">
                                <label for="name" class="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                <input type="text" id="name" name="name" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                                <p id="nameError" class="text-red-500 text-sm mt-1 hidden"></p>
                            </div>
                            <div class="form-group">
                                <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                <input type="email" id="email" name="email" class="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100" readonly>
                                <p class="text-sm text-gray-500 mt-1">Email cannot be changed</p>
                            </div>
                            <div class="form-group">
                                <label for="contactNumber" class="block text-sm font-medium text-gray-700 mb-1">Contact Number</label>
                                <input type="text" id="contactNumber" name="contactNumber" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                                <p id="contactNumberError" class="text-red-500 text-sm mt-1 hidden"></p>
                            </div>
                            <div class="form-group">
                                <label for="country" class="block text-sm font-medium text-gray-700 mb-1">Country</label>
                                <input type="text" id="country" name="country" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                                <p id="countryError" class="text-red-500 text-sm mt-1 hidden"></p>
                            </div>
                            <div class="form-group">
                                <label for="gender" class="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                                <select id="gender" name="gender" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                                    <option value="">Select Gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                                <p id="genderError" class="text-red-500 text-sm mt-1 hidden"></p>
                            </div>
                        </div>
                        
                        <div class="flex space-x-4 mt-6">
                            <button type="submit" class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md transition duration-300 ease-in-out">
                                <i class="fas fa-save mr-2"></i>Save Changes
                            </button>
                            <button type="button" id="cancelEditBtn" class="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-md transition duration-300 ease-in-out">
                                <i class="fas fa-times mr-2"></i>Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </div>
            
            <!-- Error message if not logged in -->
            <div id="notLoggedIn" class="hidden">
                <div class="text-center py-8">
                    <i class="fas fa-exclamation-triangle text-yellow-500 text-5xl mb-4"></i>
                    <h2 class="text-2xl font-bold text-gray-800 mb-2">You are not logged in</h2>
                    <p class="text-gray-600 mb-6">Please log in to view your profile</p>
                    <a href="/login" class="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-md transition duration-300 ease-in-out inline-block">
                        <i class="fas fa-sign-in-alt mr-2"></i>Go to Login
                    </a>
                </div>
            </div>
        </div>
    </div>

    <script src="/resources/js/profile.js"></script>
</body>
</html>