// createBooking.js

document.addEventListener('DOMContentLoaded', function() {
    // Authentication check
    const userId = localStorage.getItem('userId');
    if (!userId) {
        // Redirect to login if not authenticated
        window.location.href = 'login.jsp?redirect=' + encodeURIComponent(window.location.href);
        return;
    }

    // Get schedule ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const scheduleId = urlParams.get('scheduleId');

    if (!scheduleId) {
        showError('No schedule selected. Please select a flight schedule first.');
        document.getElementById('proceedToPaymentBtn').disabled = true;
        return;
    }

    // Set schedule ID in form
    document.getElementById('scheduleId').value = scheduleId;

    // Fetch schedule details
    fetchScheduleDetails(scheduleId);

    // Setup quantity buttons
    setupQuantityButtons();

    // Setup form submission
    document.getElementById('proceedToPaymentBtn').addEventListener('click', function(event) {
        event.preventDefault();
        createBooking();
    });

    // Calculate total cost when ticket quantities change
    document.getElementById('classATickets').addEventListener('input', calculateTotalCost);
    document.getElementById('classBTickets').addEventListener('input', calculateTotalCost);
    document.getElementById('classCTickets').addEventListener('input', calculateTotalCost);
});

// Fetch flight schedule details
function fetchScheduleDetails(scheduleId) {
    fetch(`/api/flight-schedules/${scheduleId}`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to fetch schedule details');
            }
            return response.json();
        })
        .then(data => {
            populateScheduleDetails(data);
        })
        .catch(error => {
            console.error('Error fetching schedule details:', error);
            showError('Failed to load flight details. Please try again later.');
        });
}

// Populate schedule details in UI
function populateScheduleDetails(schedule) {
    // Update schedule info
    const departureTime =schedule.startTime
    const arrivalTime = schedule.endTime

    document.getElementById('scheduleDetails').innerHTML = `
        <div class="flex flex-col md:flex-row justify-between">
            <div>
                <h2 class="font-bold text-xl">Sri Lankan Air Lines - Flight 123123</h2>
                <p class="text-gray-600">${schedule.planeType}</p>
            </div>
            <div class="mt-2 md:mt-0">
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${schedule.status === 'SCHEDULED' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}">
                    Available ${schedule.departureDate}
                </span>
            </div>
        </div>
        <div class="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <p class="text-sm text-gray-500">Departure</p>
                <p class="font-bold">${schedule.fromCountry}</p>
                <p>${departureTime.toLocaleString()}</p>
            </div>
            <div>
                <p class="text-sm text-gray-500">Arrival</p>
                <p class="font-bold">${schedule.toCountry}</p>
                <p>${arrivalTime.toLocaleString()}</p>
            </div>
        </div>
    `;


    document.getElementById('classAPrice').textContent = `$${schedule.classASeatPrice.toFixed(2)}`;
    document.getElementById('classBPrice').textContent = `$${schedule.classBSeatPrice.toFixed(2)}`;
    document.getElementById('classCPrice').textContent = `$${schedule.classCSeatPrice.toFixed(2)}`;

    // Generate random numbers between 1–100
    const randomA = Math.floor(Math.random() * 100) + 1;
    const randomB = Math.floor(Math.random() * 100) + 1;
    const randomC = Math.floor(Math.random() * 100) + 1;

    document.getElementById('classAAvailable').textContent = `Available seats: ${randomA}`;
    document.getElementById('classBAvailable').textContent = `Available seats: ${randomB}`;
    document.getElementById('classCAvailable').textContent = `Available seats: ${randomC}`;

// Set max values for ticket inputs
    document.getElementById('classATickets').max = randomA;
    document.getElementById('classBTickets').max = randomB;
    document.getElementById('classCTickets').max = randomC;


    // Store prices in data attributes for easy access
    document.getElementById('classATickets').dataset.price = schedule.classASeatPrice;
    document.getElementById('classBTickets').dataset.price = schedule.classBSeatPrice;
    document.getElementById('classCTickets').dataset.price = schedule.classCSeatPrice;
}

// Setup quantity increment/decrement buttons
function setupQuantityButtons() {
    document.querySelectorAll('.quantity-btn').forEach(button => {
        button.addEventListener('click', function() {
            const field = this.dataset.field;
            const action = this.dataset.action;
            const input = document.getElementById(field);

            let value = parseInt(input.value, 10);
            const max = parseInt(input.max, 10) || 100;

            if (action === 'increment' && value < max) {
                input.value = value + 1;
            } else if (action === 'decrement' && value > 0) {
                input.value = value - 1;
            }

            // Trigger input event to recalculate total
            const event = new Event('input', { bubbles: true });
            input.dispatchEvent(event);
        });
    });
}

// Calculate total cost based on ticket quantities
function calculateTotalCost() {
    const classATickets = parseInt(document.getElementById('classATickets').value, 10) || 0;
    const classBTickets = parseInt(document.getElementById('classBTickets').value, 10) || 0;
    const classCTickets = parseInt(document.getElementById('classCTickets').value, 10) || 0;

    const classASeatPrice = parseFloat(document.getElementById('classATickets').dataset.price) || 0;
    const classBSeatPrice = parseFloat(document.getElementById('classBTickets').dataset.price) || 0;
    const classCSeatPrice = parseFloat(document.getElementById('classCTickets').dataset.price) || 0;

    const total = (classATickets * classASeatPrice) + (classBTickets * classBSeatPrice) + (classCTickets * classCSeatPrice);

    document.getElementById('totalCost').textContent = `$${total.toFixed(2)}`;
}

// Create booking
function createBooking() {
    // Hide any previous errors
    hideError();

    // Get values from form
    const scheduleId = document.getElementById('scheduleId').value;
    const classATickets = parseInt(document.getElementById('classATickets').value, 10) || 0;
    const classBTickets = parseInt(document.getElementById('classBTickets').value, 10) || 0;
    const classCTickets = parseInt(document.getElementById('classCTickets').value, 10) || 0;
    const passengerId = localStorage.getItem('userId');

    // Validate input
    if (classATickets === 0 && classBTickets === 0 && classCTickets === 0) {
        showError('Please select at least one ticket to proceed.');
        return;
    }

    const maxA = parseInt(document.getElementById('classATickets').max, 10);
    const maxB = parseInt(document.getElementById('classBTickets').max, 10);
    const maxC = parseInt(document.getElementById('classCTickets').max, 10);

    if (classATickets > maxA) {
        showError(`Only ${maxA} Class A tickets are available.`);
        return;
    }

    if (classBTickets > maxB) {
        showError(`Only ${maxB} Class B tickets are available.`);
        return;
    }

    if (classCTickets > maxC) {
        showError(`Only ${maxC} Class C tickets are available.`);
        return;
    }

    // Prepare request data
    const bookingData = {
        passengerId: passengerId,
        scheduleId: scheduleId,
        classATickets: classATickets,
        classBTickets: classBTickets,
        classCTickets: classCTickets
    };

    // Disable button to prevent multiple submissions
    const submitButton = document.getElementById('proceedToPaymentBtn');
    submitButton.disabled = true;
    submitButton.innerHTML = '<span class="animate-pulse">Processing...</span>';

    // Send POST request to create booking
    fetch('/api/bookings', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(bookingData)
    })
        .then(response => {
            if (!response.ok) {
                return response.json().then(data => {
                    throw new Error(data.message || 'Failed to create booking');
                });
            }
            return response.json();
        })
        .then(data => {
            // Redirect to payment page
            window.location.href = `/create-payment?scheduleId=${scheduleId}&bookingId=${data.id}`;
        })
        .catch(error => {
            console.error('Error creating booking:', error);
            showError(error.message || 'Failed to create booking. Please try again.');

            // Re-enable submit button
            submitButton.disabled = false;
            submitButton.innerHTML = 'Proceed to Payment';
        });
}

// Show error message
function showError(message) {
    const errorDiv = document.getElementById('validationError');
    const errorMessage = document.getElementById('errorMessage');

    errorMessage.textContent = message;
    errorDiv.classList.remove('hidden');
}

// Hide error message
function hideError() {
    const errorDiv = document.getElementById('validationError');
    errorDiv.classList.add('hidden');
}