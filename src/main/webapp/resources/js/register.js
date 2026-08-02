/**
 * Register JavaScript
 * Handles form validation and API submission for user registration
 */

document.addEventListener('DOMContentLoaded', function() {
    // Setup form submission
    document.getElementById('registerForm').addEventListener('submit', handleFormSubmit);

    // Setup input validation
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const contactNumberInput = document.getElementById('contactNumber');
    const countryInput = document.getElementById('country');
    const genderSelect = document.getElementById('gender');

    nameInput.addEventListener('input', function() {
        validateName(this.value, 'nameError', 'Name');
    });

    emailInput.addEventListener('input', function() {
        validateEmail(this.value);
    });

    passwordInput.addEventListener('input', function() {
        validatePassword(this.value);
        // If confirm password has a value, validate it again
        if (confirmPasswordInput.value) {
            validateConfirmPassword(confirmPasswordInput.value, this.value);
        }
    });

    confirmPasswordInput.addEventListener('input', function() {
        validateConfirmPassword(this.value, passwordInput.value);
    });

    contactNumberInput.addEventListener('input', function() {
        validateContactNumber(this.value);
    });

    countryInput.addEventListener('input', function() {
        validateCountry(this.value);
    });

    genderSelect.addEventListener('change', function() {
        validateGender(this.value);
    });
});

// Validation patterns
const validationPatterns = {
    name: /^[A-Za-z\s]{2,50}$/,
    email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    contactNumber: /^\+?[0-9]{10,15}$/,
    country: /^[A-Za-z\s]{2,50}$/
};

/**
 * Validate name input
 * @param {string} name - The name to validate
 * @param {string} errorId - The ID of the error element
 * @param {string} fieldName - The name of the field
 * @returns {boolean} - Whether the name is valid
 */
function validateName(name, errorId, fieldName) {
    const errorElement = document.getElementById(errorId);

    if (!name) {
        showError(errorElement, `${fieldName} is required`);
        return false;
    }

    if (!validationPatterns.name.test(name)) {
        showError(errorElement, `${fieldName} must contain only letters and be 2-50 characters`);
        return false;
    }

    hideError(errorElement);
    return true;
}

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
 * Validate confirm password input
 * @param {string} confirmPassword - The confirm password to validate
 * @param {string} password - The original password
 * @returns {boolean} - Whether the confirm password is valid
 */
function validateConfirmPassword(confirmPassword, password) {
    const errorElement = document.getElementById('confirmPasswordError');

    if (!confirmPassword) {
        showError(errorElement, 'Please confirm your password');
        return false;
    }

    if (confirmPassword !== password) {
        showError(errorElement, 'Passwords do not match');
        return false;
    }

    hideError(errorElement);
    return true;
}

/**
 * Validate contact number input
 * @param {string} contactNumber - The contact number to validate
 * @returns {boolean} - Whether the contact number is valid
 */
function validateContactNumber(contactNumber) {
    const errorElement = document.getElementById('contactNumberError');

    if (!contactNumber) {
        showError(errorElement, 'Contact number is required');
        return false;
    }

    if (!validationPatterns.contactNumber.test(contactNumber)) {
        showError(errorElement, 'Please enter a valid contact number (10-15 digits)');
        return false;
    }

    hideError(errorElement);
    return true;
}

/**
 * Validate country input
 * @param {string} country - The country to validate
 * @returns {boolean} - Whether the country is valid
 */
function validateCountry(country) {
    const errorElement = document.getElementById('countryError');

    if (!country) {
        showError(errorElement, 'Country is required');
        return false;
    }

    if (!validationPatterns.country.test(country)) {
        showError(errorElement, 'Country must contain only letters and be 2-50 characters');
        return false;
    }

    hideError(errorElement);
    return true;
}

/**
 * Validate gender selection
 * @param {string} gender - The gender to validate
 * @returns {boolean} - Whether the gender is valid
 */
function validateGender(gender) {
    const errorElement = document.getElementById('genderError');

    if (!gender) {
        showError(errorElement, 'Gender is required');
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

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const contactNumber = document.getElementById('contactNumber').value;
    const country = document.getElementById('country').value;
    const gender = document.getElementById('gender').value;

    // Validate inputs
    const isNameValid = validateName(name, 'nameError', 'Name');
    const isEmailValid = validateEmail(email);
    const isPasswordValid = validatePassword(password);
    const isConfirmPasswordValid = validateConfirmPassword(confirmPassword, password);
    const isContactNumberValid = validateContactNumber(contactNumber);
    const isCountryValid = validateCountry(country);
    const isGenderValid = validateGender(gender);

    if (!isNameValid || !isEmailValid || !isPasswordValid ||
        !isConfirmPasswordValid || !isContactNumberValid || !isCountryValid || !isGenderValid) {
        return;
    }

    // Show loading state
    const submitButton = event.target.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.innerHTML;
    submitButton.disabled = true;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Registering...';

    try {
        // Create passenger request DTO
        const passengerData = {
            name: name,
            email: email,
            password: password,
            contactNumber: contactNumber,
            country: country,
            gender: gender
        };

        // Send registration request
        const response = await fetch('/api/passengers', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(passengerData)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Registration failed. Please try again.');
        }

        const data = await response.json();

        // Show success notification
        showNotification('Registration successful! Redirecting to login...', 'success');

        // Redirect to login page
        setTimeout(() => {
            window.location.href = '/login';
        }, 2000);

    } catch (error) {
        console.error('Registration error:', error);
        showNotification(error.message || 'An error occurred during registration. Please try again.', 'error');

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