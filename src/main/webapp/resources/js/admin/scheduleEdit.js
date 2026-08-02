/**
 * Flight Schedule Edit JavaScript
 * Handles form validation and API submission for editing flight schedules
 */

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const adminId = localStorage.getItem('adminId');
    if (!adminId) {
        window.location.href = '/admin-login';
        return;
    }
    
    // Display admin name
    const adminName = localStorage.getItem('adminName');
    if (adminName) {
        document.getElementById('adminName').textContent = adminName;
    }
    
    // Setup back button
    document.getElementById('backBtn').addEventListener('click', function() {
        window.location.href = '/admin/schedules';
    });
    
    // Setup logout button
    document.getElementById('logoutBtn').addEventListener('click', function() {
        localStorage.removeItem('adminId');
        localStorage.removeItem('adminName');
        localStorage.removeItem('adminEmail');
        window.location.href = '/admin-login';
    });
    
    // Get schedule ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const scheduleId = urlParams.get('id');
    
    if (!scheduleId) {
        showNotification('error', 'No schedule ID provided');
        setTimeout(() => {
            window.location.href = '/admin/schedules';
        }, 2000);
        return;
    }
    
    // Fetch schedule data
    fetchScheduleData(scheduleId);
    
    // Setup form submission
    document.getElementById('scheduleForm').addEventListener('submit', function(e) {
        handleFormSubmit(e, scheduleId);
    });
});

// Validation patterns
const validationPatterns = {
    planeType: /^[A-Za-z0-9\s-]{2,50}$/,
    country: /^[A-Za-z\s]{2,50}$/,
    price: /^\d+(\.\d{1,2})?$/
};

// Fetch schedule data by ID
async function fetchScheduleData(id) {
    try {
        const response = await fetch(`/api/flight-schedules/${id}`);
        
        if (!response.ok) {
            throw new Error('Failed to fetch schedule data');
        }
        
        const data = await response.json();
        populateForm(data);
    } catch (error) {
        console.error('Error fetching schedule data:', error);
        showNotification('error', 'Failed to load schedule data');
    }
}

// Populate form with schedule data
function populateForm(data) {
    document.getElementById('planeType').value = data.planeType;
    document.getElementById('departureDate').value = data.departureDate;
    document.getElementById('startTime').value = data.startTime;
    document.getElementById('endTime').value = data.endTime;
    document.getElementById('fromCountry').value = data.fromCountry;
    document.getElementById('toCountry').value = data.toCountry;
    document.getElementById('classASeatPrice').value = data.classASeatPrice;
    document.getElementById('classBSeatPrice').value = data.classBSeatPrice;
    document.getElementById('classCSeatPrice').value = data.classCSeatPrice;
}

// Validate form fields
function validateForm() {
    const planeType = document.getElementById('planeType').value;
    const departureDate = document.getElementById('departureDate').value;
    const startTime = document.getElementById('startTime').value;
    const endTime = document.getElementById('endTime').value;
    const fromCountry = document.getElementById('fromCountry').value;
    const toCountry = document.getElementById('toCountry').value;
    const classASeatPrice = document.getElementById('classASeatPrice').value;
    const classBSeatPrice = document.getElementById('classBSeatPrice').value;
    const classCSeatPrice = document.getElementById('classCSeatPrice').value;
    
    let isValid = true;
    let errorMessage = '';
    
    // Validate plane type
    if (!validationPatterns.planeType.test(planeType)) {
        isValid = false;
        errorMessage += 'Invalid plane type. ';
        document.getElementById('planeType').classList.add('border-red-500');
    } else {
        document.getElementById('planeType').classList.remove('border-red-500');
    }
    
    // Validate departure date
    if (!departureDate) {
        isValid = false;
        errorMessage += 'Departure date is required. ';
        document.getElementById('departureDate').classList.add('border-red-500');
    } else {
        document.getElementById('departureDate').classList.remove('border-red-500');
    }
    
    // Validate start time
    if (!startTime) {
        isValid = false;
        errorMessage += 'Start time is required. ';
        document.getElementById('startTime').classList.add('border-red-500');
    } else {
        document.getElementById('startTime').classList.remove('border-red-500');
    }
    
    // Validate end time
    if (!endTime) {
        isValid = false;
        errorMessage += 'End time is required. ';
        document.getElementById('endTime').classList.add('border-red-500');
    } else {
        document.getElementById('endTime').classList.remove('border-red-500');
    }
    
    // Validate from country
    if (!validationPatterns.country.test(fromCountry)) {
        isValid = false;
        errorMessage += 'Invalid from country. ';
        document.getElementById('fromCountry').classList.add('border-red-500');
    } else {
        document.getElementById('fromCountry').classList.remove('border-red-500');
    }
    
    // Validate to country
    if (!validationPatterns.country.test(toCountry)) {
        isValid = false;
        errorMessage += 'Invalid to country. ';
        document.getElementById('toCountry').classList.add('border-red-500');
    } else {
        document.getElementById('toCountry').classList.remove('border-red-500');
    }
    
    // Validate class A seat price
    if (!validationPatterns.price.test(classASeatPrice)) {
        isValid = false;
        errorMessage += 'Invalid class A seat price. ';
        document.getElementById('classASeatPrice').classList.add('border-red-500');
    } else {
        document.getElementById('classASeatPrice').classList.remove('border-red-500');
    }
    
    // Validate class B seat price
    if (!validationPatterns.price.test(classBSeatPrice)) {
        isValid = false;
        errorMessage += 'Invalid class B seat price. ';
        document.getElementById('classBSeatPrice').classList.add('border-red-500');
    } else {
        document.getElementById('classBSeatPrice').classList.remove('border-red-500');
    }
    
    // Validate class C seat price
    if (!validationPatterns.price.test(classCSeatPrice)) {
        isValid = false;
        errorMessage += 'Invalid class C seat price. ';
        document.getElementById('classCSeatPrice').classList.add('border-red-500');
    } else {
        document.getElementById('classCSeatPrice').classList.remove('border-red-500');
    }
    
    return { isValid, errorMessage };
}

// Handle form submission
async function handleFormSubmit(e, scheduleId) {
    e.preventDefault();
    
    const { isValid, errorMessage } = validateForm();
    
    if (!isValid) {
        showNotification('error', errorMessage);
        return;
    }
    
    // Prepare payload
    const payload = {
        planeType: document.getElementById('planeType').value,
        departureDate: document.getElementById('departureDate').value,
        startTime: document.getElementById('startTime').value,
        endTime: document.getElementById('endTime').value,
        fromCountry: document.getElementById('fromCountry').value,
        toCountry: document.getElementById('toCountry').value,
        classASeatPrice: parseFloat(document.getElementById('classASeatPrice').value),
        classBSeatPrice: parseFloat(document.getElementById('classBSeatPrice').value),
        classCSeatPrice: parseFloat(document.getElementById('classCSeatPrice').value)
    };
    
    try {
        const response = await fetch(`/api/flight-schedules/${scheduleId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });
        
        if (!response.ok) {
            throw new Error('Failed to update schedule');
        }
        
        const data = await response.json();
        showNotification('success', 'Schedule updated successfully!');
        
        // Redirect after a short delay
        setTimeout(() => {
            window.location.href = '/admin/schedules';
        }, 2000);
        
    } catch (error) {
        console.error('Error updating schedule:', error);
        showNotification('error', 'Failed to update schedule. Please try again.');
    }
}

// Show notification
function showNotification(type, message) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `fixed top-4 right-4 p-4 rounded-md ${type === 'success' ? 'bg-green-500' : 'bg-red-500'} text-white`;
    notification.style.display = 'block';
    
    setTimeout(() => {
        notification.style.display = 'none';
    }, 3000);
}