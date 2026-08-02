document.addEventListener('DOMContentLoaded', function () {
    const urlParams = new URLSearchParams(window.location.search);
    const bookingId = urlParams.get('bookingId');

    if (!bookingId) {
        showError('No booking selected. Please go back and book a flight first.');
        document.getElementById('confirmPaymentBtn').disabled = true;
        return;
    }

    document.getElementById('bookingId').value = bookingId;

    // Fetch booking details
    fetch(`/api/bookings/${bookingId}`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to fetch booking details');
            }
            return response.json();
        })
        .then(data => {
            populateBookingSummary(data);
        })
        .catch(error => {
            console.error('Error fetching booking:', error);
            showError('Could not load booking details. Try again later.');
        });

    // Payment method change handler
    document.getElementById('paymentType').addEventListener('change', function() {
        const cardGateway = document.getElementById('cardGateway');
        if (this.value === 'CARD') {
            cardGateway.classList.remove('hidden');
        } else {
            cardGateway.classList.add('hidden');
        }
    });

    // Card input formatting
    document.getElementById('cardNumber').addEventListener('input', formatCardNumber);
    document.getElementById('expiryDate').addEventListener('input', formatExpiryDate);
    document.getElementById('cvv').addEventListener('input', formatCVV);

    // Coupon functionality
    document.getElementById('applyCouponBtn').addEventListener('click', applyCoupon);

    // Handle payment submission
    document.getElementById('confirmPaymentBtn').addEventListener('click', function (event) {
        event.preventDefault();
        createPayment();
    });
});

// Populate booking info in UI
function populateBookingSummary(booking) {
    document.getElementById('bookingSummary').innerHTML = `
        <h2 class="font-bold text-lg">Booking #${booking.id}</h2>
        <p class="text-gray-600">Passenger: ${booking.passenger ? booking.passenger.firstName + ' ' + booking.passenger.lastName : 'N/A'}</p>
        <p class="text-gray-600">Flight: ${booking.schedule ? booking.schedule.planeType : ''}</p>
        <p class="text-gray-600">From: ${booking.schedule ? booking.schedule.fromCountry : ''} → ${booking.schedule ? booking.schedule.toCountry : ''}</p>
        <p class="text-gray-600">Tickets: A(${booking.classATickets}), B(${booking.classBTickets}), C(${booking.classCTickets})</p>
        <p class="text-lg font-bold mt-2">Total Bill: $${booking.totalBill.toFixed(2)}</p>
    `;

    // Set paidAmount field
    const totalBill = booking.totalBill.toFixed(2);
    document.getElementById('paidAmount').value = totalBill;
    document.getElementById('originalAmount').value = totalBill;
}

// Apply coupon functionality
function applyCoupon() {
    const couponCode = document.getElementById('couponCode').value.trim();
    const couponMessage = document.getElementById('couponMessage');

    if (!couponCode) {
        showCouponMessage('Please enter a coupon code', 'error');
        return;
    }

    fetch(`/api/promotions/coupon/${couponCode}`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Coupon not found or invalid');
            }
            return response.json();
        })
        .then(promotion => {
            if (!promotion.isActive) {
                throw new Error('This coupon is no longer active');
            }

            const originalAmount = parseFloat(document.getElementById('originalAmount').value);
            const discountAmount = promotion.discountAmount;
            const newTotal = Math.max(0, originalAmount - discountAmount);

            document.getElementById('paidAmount').value = newTotal.toFixed(2);
            document.getElementById('appliedCouponCode').value = couponCode;

            // Update additional notes
            const additionalNotes = document.getElementById('additionalNotes');
            const currentNotes = additionalNotes.value;
            const couponNote = `Coupon code ${couponCode} applied (Discount: $${discountAmount})`;

            if (currentNotes && !currentNotes.includes('Coupon code')) {
                additionalNotes.value = currentNotes + '\n' + couponNote;
            } else if (!currentNotes) {
                additionalNotes.value = couponNote;
            } else {
                additionalNotes.value = additionalNotes.value.replace(/Coupon code.*?\n?/g, '') + couponNote;
            }

            showCouponMessage(`Coupon applied! You saved $${discountAmount}`, 'success');
        })
        .catch(error => {
            console.error('Error applying coupon:', error);
            showCouponMessage(error.message, 'error');
        });
}

function showCouponMessage(message, type) {
    const couponMessage = document.getElementById('couponMessage');
    couponMessage.textContent = message;
    couponMessage.className = `mt-2 text-sm ${type === 'success' ? 'text-green-600' : 'text-red-600'}`;
    couponMessage.classList.remove('hidden');
}

// Card formatting functions
function formatCardNumber(e) {
    let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
    e.target.value = formattedValue;
}

function formatExpiryDate(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    e.target.value = value;
}

function formatCVV(e) {
    e.target.value = e.target.value.replace(/\D/g, '');
}

// Card validation functions
function validateCard() {
    const paymentType = document.getElementById('paymentType').value;

    if (paymentType !== 'CARD') {
        return true;
    }

    let isValid = true;

    // Card Number validation
    const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
    const cardNumberError = document.getElementById('cardNumberError');

    if (!cardNumber || cardNumber.length < 13 || cardNumber.length > 19) {
        cardNumberError.textContent = 'Please enter a valid card number';
        cardNumberError.classList.remove('hidden');
        isValid = false;
    } else {
        cardNumberError.classList.add('hidden');
    }

    // Expiry Date validation
    const expiryDate = document.getElementById('expiryDate').value;
    const expiryDateError = document.getElementById('expiryDateError');
    const expiryRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;

    if (!expiryDate || !expiryRegex.test(expiryDate)) {
        expiryDateError.textContent = 'Please enter a valid expiry date (MM/YY)';
        expiryDateError.classList.remove('hidden');
        isValid = false;
    } else {
        const [month, year] = expiryDate.split('/');
        const currentDate = new Date();
        const currentYear = currentDate.getFullYear() % 100;
        const currentMonth = currentDate.getMonth() + 1;

        if (parseInt(year) < currentYear || (parseInt(year) === currentYear && parseInt(month) < currentMonth)) {
            expiryDateError.textContent = 'Card has expired';
            expiryDateError.classList.remove('hidden');
            isValid = false;
        } else {
            expiryDateError.classList.add('hidden');
        }
    }

    // CVV validation
    const cvv = document.getElementById('cvv').value;
    const cvvError = document.getElementById('cvvError');

    if (!cvv || cvv.length < 3 || cvv.length > 4) {
        cvvError.textContent = 'Please enter a valid CVV';
        cvvError.classList.remove('hidden');
        isValid = false;
    } else {
        cvvError.classList.add('hidden');
    }

    // Card Holder Name validation
    const cardHolderName = document.getElementById('cardHolderName').value.trim();
    const cardHolderNameError = document.getElementById('cardHolderNameError');

    if (!cardHolderName || cardHolderName.length < 2) {
        cardHolderNameError.textContent = 'Please enter the card holder name';
        cardHolderNameError.classList.remove('hidden');
        isValid = false;
    } else {
        cardHolderNameError.classList.add('hidden');
    }

    return isValid;
}

// Create payment request
function createPayment() {
    hideError();

    if (!validateCard()) {
        return;
    }

    const bookingId = document.getElementById('bookingId').value;
    const paidAmount = parseFloat(document.getElementById('paidAmount').value) || 0;
    const paymentType = document.getElementById('paymentType').value;
    const additionalNotes = document.getElementById('additionalNotes').value;

    if (paidAmount <= 0) {
        showError('Invalid payment amount.');
        return;
    }

    const paymentData = {
        bookingId: parseInt(bookingId, 10),
        paidAmount: paidAmount,
        status: "PAID",
        paymentType: paymentType,
        additionalNotes: additionalNotes
    };

    const button = document.getElementById('confirmPaymentBtn');
    button.disabled = true;
    button.innerHTML = '<span class="animate-pulse">Processing...</span>';

    fetch('/api/payments', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(paymentData)
    })
        .then(response => {
            if (!response.ok) {
                return response.json().then(err => { throw new Error(err.message || 'Payment failed'); });
            }
            return response.json();
        })
        .then(data => {
            window.location.href = `/payment-success?paymentId=${data.id}`;
        })
        .catch(error => {
            console.error('Error creating payment:', error);
            showError(error.message);
            button.disabled = false;
            button.innerHTML = 'Confirm Payment';
        });
}

// Show error
function showError(message) {
    const errorDiv = document.getElementById('validationError');
    const errorMessage = document.getElementById('errorMessage');
    errorMessage.textContent = message;
    errorDiv.classList.remove('hidden');
}

// Hide error
function hideError() {
    document.getElementById('validationError').classList.add('hidden');
}