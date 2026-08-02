document.addEventListener('DOMContentLoaded', function() {
   

    // Set admin name in header
    document.getElementById('adminName').textContent = 'Admin';

    // Initialize form elements
    const promotionForm = document.getElementById('promotionForm');
    const promotionIdInput = document.getElementById('promotionId');
    const couponCodeInput = document.getElementById('couponCode');
    const titleInput = document.getElementById('title');
    const descriptionInput = document.getElementById('description');
    const discountAmountInput = document.getElementById('discountAmount');
    const isActiveCheckbox = document.getElementById('isActive');

    // Initialize error elements
    const couponCodeError = document.getElementById('couponCodeError');
    const titleError = document.getElementById('titleError');
    const descriptionError = document.getElementById('descriptionError');
    const discountAmountError = document.getElementById('discountAmountError');

    // Button event listeners
    document.getElementById('backBtn').addEventListener('click', function() {
        window.location.href = '/admin/promotions';
    });

    document.getElementById('cancelBtn').addEventListener('click', function() {
        window.location.href = '/admin/promotions';
    });

    document.getElementById('logoutBtn').addEventListener('click', function() {
        localStorage.removeItem('admin-id');
        window.location.href = '/admin-login';
    });

    // Validation patterns
    const patterns = {
        couponCode: /^[A-Z0-9]{3,15}$/,
        title: /^[\w\s\-.,!?&()]{3,100}$/,
        description: /^[\w\s\-.,!?&()\n]{0,500}$/,
        discountAmount: /^\d+(\.\d{1,2})?$/
    };

    // Validation messages
    const errorMessages = {
        couponCode: 'Coupon code must be 3-15 uppercase letters and numbers only',
        title: 'Title must be 3-100 characters and contain only letters, numbers, and basic punctuation',
        description: 'Description must be less than 500 characters',
        discountAmount: 'Discount amount must be a positive number with up to 2 decimal places'
    };

    // Validation function
    function validateField(input, pattern, errorElement, errorMessage) {
        const value = input.value.trim();
        const isValid = pattern.test(value);
        
        if (!isValid) {
            errorElement.textContent = errorMessage;
            input.classList.add('border-red-500');
            return false;
        } else {
            errorElement.textContent = '';
            input.classList.remove('border-red-500');
            return true;
        }
    }

    // Add input event listeners for real-time validation
    couponCodeInput.addEventListener('input', function() {
        validateField(couponCodeInput, patterns.couponCode, couponCodeError, errorMessages.couponCode);
    });

    titleInput.addEventListener('input', function() {
        validateField(titleInput, patterns.title, titleError, errorMessages.title);
    });

    descriptionInput.addEventListener('input', function() {
        validateField(descriptionInput, patterns.description, descriptionError, errorMessages.description);
    });

    discountAmountInput.addEventListener('input', function() {
        validateField(discountAmountInput, patterns.discountAmount, discountAmountError, errorMessages.discountAmount);
    });

    // Get promotion ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const promotionId = urlParams.get('id');

    if (!promotionId) {
        showNotification('Promotion ID is missing', 'error');
        setTimeout(() => {
            window.location.href = '/admin/promotions';
        }, 1500);
        return;
    }

    // Load promotion data
    fetch(`/api/promotions/${promotionId}`, {
        method: 'GET',
        
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Failed to load promotion');
        }
        return response.json();
    })
    .then(promotion => {
        // Populate form fields
        promotionIdInput.value = promotion.id;
        couponCodeInput.value = promotion.couponCode;
        titleInput.value = promotion.title;
        descriptionInput.value = promotion.description || '';
        discountAmountInput.value = promotion.discountAmount;
        isActiveCheckbox.checked = promotion.isActive;
    })
    .catch(error => {
        showNotification(error.message, 'error');
        setTimeout(() => {
            window.location.href = '/admin/promotions';
        }, 1500);
    });

    // Form submission
    promotionForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate all fields
        const isCouponCodeValid = validateField(couponCodeInput, patterns.couponCode, couponCodeError, errorMessages.couponCode);
        const isTitleValid = validateField(titleInput, patterns.title, titleError, errorMessages.title);
        const isDescriptionValid = validateField(descriptionInput, patterns.description, descriptionError, errorMessages.description);
        const isDiscountAmountValid = validateField(discountAmountInput, patterns.discountAmount, discountAmountError, errorMessages.discountAmount);
        
        // If any validation fails, stop submission
        if (!isCouponCodeValid || !isTitleValid || !isDescriptionValid || !isDiscountAmountValid) {
            return;
        }
        
        // Create promotion request DTO
        const promotionData = {
            couponCode: couponCodeInput.value.trim(),
            title: titleInput.value.trim(),
            description: descriptionInput.value.trim(),
            discountAmount: parseFloat(discountAmountInput.value.trim()),
            isActive: isActiveCheckbox.checked
        };
        
        // Send API request
        fetch(`/api/promotions/${promotionIdInput.value}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
             
            },
            body: JSON.stringify(promotionData)
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to update promotion');
            }
            return response.json();
        })
        .then(data => {
            showNotification('Promotion updated successfully!', 'success');
            setTimeout(() => {
                window.location.href = '/admin/promotions';
            }, 1500);
        })
        .catch(error => {
            showNotification(error.message, 'error');
        });
    });

    // Notification function
    function showNotification(message, type = 'success') {
        const notification = document.getElementById('notification');
        notification.textContent = message;
        
        // Set color based on type
        if (type === 'success') {
            notification.className = 'fixed top-4 right-4 p-4 rounded-md bg-green-500 text-white';
        } else {
            notification.className = 'fixed top-4 right-4 p-4 rounded-md bg-red-500 text-white';
        }
        
        // Show notification
        notification.style.display = 'block';
        
        // Hide after 3 seconds
        setTimeout(() => {
            notification.style.display = 'none';
        }, 3000);
    }
});