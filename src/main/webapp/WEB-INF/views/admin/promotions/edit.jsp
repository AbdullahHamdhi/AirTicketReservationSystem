<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Edit Promotion</title>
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
        .error-message {
            color: hsl(var(--destructive));
            font-size: 0.875rem;
            margin-top: 0.25rem;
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
                <h1 class="text-2xl font-bold">Edit Promotion</h1>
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
        <div class="max-w-2xl mx-auto bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <form id="promotionForm" class="space-y-4">
                <input type="hidden" id="promotionId" name="id">
                
                <div class="form-group">
                    <label for="couponCode" class="form-label">Coupon Code</label>
                    <input type="text" id="couponCode" name="couponCode" class="input" required>
                    <div id="couponCodeError" class="error-message"></div>
                </div>
                
                <div class="form-group">
                    <label for="title" class="form-label">Title</label>
                    <input type="text" id="title" name="title" class="input" required>
                    <div id="titleError" class="error-message"></div>
                </div>
                
                <div class="form-group">
                    <label for="description" class="form-label">Description</label>
                    <textarea id="description" name="description" class="input" rows="3"></textarea>
                    <div id="descriptionError" class="error-message"></div>
                </div>
                
                <div class="form-group">
                    <label for="discountAmount" class="form-label">Discount Amount (Percentage)</label>
                    <input type="number"  max="90" id="discountAmount" name="discountAmount" class="input" step="0.01" min="0" required>
                    <div id="discountAmountError" class="error-message"></div>
                </div>
                
                <div class="form-group">
                    <label class="form-label flex items-center">
                        <input type="checkbox" id="isActive" name="isActive">
                        <span class="ml-2">Active</span>
                    </label>
                </div>
                
                <div class="flex justify-end space-x-3">
                    <button type="button" id="cancelBtn" class="btn btn-secondary">
                        <i class="fas fa-times mr-2"></i> Cancel
                    </button>
                    <button type="submit" class="btn btn-primary">
                        <i class="fas fa-save mr-2"></i> Update Promotion
                    </button>
                </div>
            </form>
        </div>
    </main>

    <script src="/resources/js/admin/promotionEdit.js"></script>
</body>
</html>