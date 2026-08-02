/**
 * Login JavaScript
 * Handles form validation and API submission for user login
 */

document.addEventListener('DOMContentLoaded', function() {
    // Setup form submission
    document.getElementById('loginForm').addEventListener('submit', handleFormSubmit);
    
    // Setup input validation
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    
    emailInput.addEventListener('input', function() {
        validateEmail(this.value);
    });
    
    passwordInput.addEventListener('input', function() {
        validatePassword(this.value);
    });
});

// Validation patterns
const validationPatterns = {
    email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
};

/**
 * Validate email input
 * @param {string} email - The email to validate
 * @returns {boolean} - Whether the email is valid
 */
function validateEmail(email) {
    const errorElement = document.getElementById('emailError');
    
    if (!email) {
        showError(errorElement, 'Email is required');
        return false;
    }
    
    if (!validationPatterns.email.test(email)) {
        showError(errorElement, 'Please enter a valid email address');
        return false;
    }
    
    hideError(errorElement);
    return true;
}

/**
 * Validate password input
 * @param {string} password - The password to validate
 * @returns {boolean} - Whether the password is valid
 */
function validatePassword(password) {
    const errorElement = document.getElementById('passwordError');
    
    if (!password) {
        showError(errorElement, 'Password is required');
        return false;
    }
    
    if (password.length < 6) {
        showError(errorElement, 'Password must be at least 6 characters');
        return false;
    }
    
    hideError(errorElement);
    return true;
}

/**
 * Show error message
 * @param {HTMLElement} element - The error element
 * @param {string} message - The error message
 */
function showError(element, message) {
    element.textContent = message;
    element.classList.remove('hidden');
}

/**
 * Hide error message
 * @param {HTMLElement} element - The error element
 */
function hideError(element) {
    element.textContent = '';
    element.classList.add('hidden');
}

/**
 * Handle form submission
 * @param {Event} event - The form submission event
 */
async function handleFormSubmit(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Validate inputs
    const isEmailValid = validateEmail(email);
    const isPasswordValid = validatePassword(password);
    
    if (!isEmailValid || !isPasswordValid) {
        return;
    }
    
    // Show loading state
    const submitButton = event.target.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.innerHTML;
    submitButton.disabled = true;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing in...';
    
    try {
        // Create login request DTO
        const loginData = {
            email: email,
            password: password
        };
        
        // Send login request
        const response = await fetch('/api/passengers/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(loginData)
        });
        
        if (!response.ok) {
            throw new Error('Login failed. Please check your credentials.');
        }
        
        const data = await response.json();
        
        // Save user data to localStorage
        localStorage.setItem('userId', data.id);
        localStorage.setItem('userEmail', data.email);
        localStorage.setItem('userName', `${data.firstName} ${data.lastName}`);
        
        // Show success notification
        showNotification('Login successful! Redirecting...', 'success');
        
        // Redirect to home page
        setTimeout(() => {
            window.location.href = '/';
        }, 1500);
        
    } catch (error) {
        console.error('Login error:', error);
        showNotification(error.message || 'An error occurred during login. Please try again.', 'error');
        
        // Reset button
        submitButton.disabled = false;
        submitButton.innerHTML = originalButtonText;
    }
}

/**
 * Show notification
 * @param {string} message - The notification message
 * @param {string} type - The notification type (success or error)
 */
function showNotification(message, type) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification ${type}`;
    notification.style.display = 'block';
    
    setTimeout(() => {
        notification.style.display = 'none';
    }, 5000);
}