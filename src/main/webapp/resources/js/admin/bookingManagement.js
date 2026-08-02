document.addEventListener("DOMContentLoaded", function () {
    loadBookings();

    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
        searchInput.addEventListener("input", handleSearch);
    }

    const backBtn = document.getElementById("backBtn");
    if (backBtn) {
        backBtn.addEventListener("click", () => window.history.back());
    }

    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            if (typeof(Storage) !== "undefined") {
                localStorage.removeItem("adminId");
            }
            window.location.href = "/login";
        });
    }
});

let allBookings = [];

// Fetch all bookings
function loadBookings() {
    fetch('/api/bookings')
        .then(res => {
            if (!res.ok) throw new Error('Failed to fetch bookings');
            return res.json();
        })
        .then(data => {
            allBookings = Array.isArray(data) ? data : [];
            displayBookings(allBookings);
        })
        .catch(err => {
            console.error('Error loading bookings:', err);
            showNotification('Failed to load bookings', 'error');
            // Initialize empty array on error to prevent further issues
            allBookings = [];
            displayBookings(allBookings);
        });
}

// Display bookings in table
function displayBookings(bookings) {
    const tbody = document.getElementById("bookingsTableBody");
    if (!tbody) {
        console.error('Bookings table body element not found');
        return;
    }

    // Ensure bookings is an array
    const safeBookings = Array.isArray(bookings) ? bookings : [];

    if (!safeBookings.length) {
        tbody.innerHTML = `<tr>
            <td colspan="8" class="py-6 text-center text-gray-500 dark:text-gray-400">No bookings found.</td>
        </tr>`;
        return;
    }

    tbody.innerHTML = safeBookings.map(b => {
        // Null safety for booking object and nested properties
        const booking = b || {};
        const passenger = booking.passenger || {};
        const schedule = booking.schedule || {};
        const payment = booking.payment || {};

        return `
            <tr>
                <td class="py-3 px-4 text-sm text-gray-700 dark:text-gray-200">${booking.id || 'N/A'}</td>
                <td class="py-3 px-4 text-sm text-gray-700 dark:text-gray-200">
                    ${passenger.name || 'Unknown'}<br/>
                    <span class="text-xs text-gray-400">${passenger.email || 'No email'}</span>
                </td>
                <td class="py-3 px-4 text-sm text-gray-700 dark:text-gray-200">
                    ${schedule.planeType || 'Unknown'}<br/>
                    ${schedule.fromCountry || 'Unknown'} → ${schedule.toCountry || 'Unknown'} (${schedule.departureDate || 'No date'})
                </td>
                <td class="py-3 px-4 text-sm text-gray-700 dark:text-gray-200">
                    ${booking.classATickets || 0}/${booking.classBTickets || 0}/${booking.classCTickets || 0}
                </td>
                <td class="py-3 px-4 text-sm text-gray-700 dark:text-gray-200">$${booking.totalBill || '0.00'}</td>
                <td class="py-3 px-4 text-sm text-gray-700 dark:text-gray-200">${payment.status || 'Unknown'}</td>
                <td class="py-3 px-4 text-sm text-gray-700 dark:text-gray-200">${formatDate(booking.createdAt)}</td>
                <td class="py-3 px-4 text-sm text-gray-700 dark:text-gray-200">
                    <button class="btn btn-primary delete-btn" data-id="${booking.id || ''}" ${!booking.id ? 'disabled' : ''}>
                        <i class="fas fa-trash mr-1"></i>Delete
                    </button>
                </td>
            </tr>
        `;
    }).join('');

    // Add event listeners with null safety
    const deleteButtons = document.querySelectorAll(".delete-btn");
    if (deleteButtons) {
        deleteButtons.forEach(btn => {
            if (btn) {
                btn.addEventListener("click", handleDeleteBooking);
            }
        });
    }
}

// Search/filter
function handleSearch(e) {
    if (!e || !e.target) return;

    const keyword = (e.target.value || '').toLowerCase().trim();
    if (!keyword) return displayBookings(allBookings);

    // Ensure allBookings is an array
    const safeBookings = Array.isArray(allBookings) ? allBookings : [];

    const filtered = safeBookings.filter(b => {
        if (!b) return false;

        const passenger = b.passenger || {};
        const schedule = b.schedule || {};
        const payment = b.payment || {};

        const searchFields = [
            passenger.name,
            passenger.email,
            schedule.planeType,
            schedule.fromCountry,
            schedule.toCountry,
            payment.status
        ];

        return searchFields.some(field =>
            field && typeof field === 'string' && field.toLowerCase().includes(keyword)
        );
    });

    displayBookings(filtered);
}

// Delete booking
function handleDeleteBooking(e) {
    if (!e || !e.currentTarget) return;

    const bookingId = e.currentTarget.getAttribute("data-id");
    if (!bookingId) {
        showNotification('Invalid booking ID', 'error');
        return;
    }

    if (!confirm("Are you sure you want to delete this booking?")) return;

    fetch(`/api/bookings/${encodeURIComponent(bookingId)}`, { method: 'DELETE' })
        .then(res => {
            if (!res.ok) throw new Error(`Failed to delete booking: ${res.status} ${res.statusText}`);
            showNotification('Booking deleted successfully', 'success');

            // Safely filter out the deleted booking
            if (Array.isArray(allBookings)) {
                allBookings = allBookings.filter(b => b && b.id != bookingId);
                displayBookings(allBookings);
            }
        })
        .catch(err => {
            console.error('Error deleting booking:', err);
            showNotification(err.message || 'Failed to delete booking', 'error');
        });
}

// Format date with null safety
function formatDate(dateString) {
    if (!dateString) return 'No date';

    try {
        const date = new Date(dateString);

        // Check if date is valid
        if (isNaN(date.getTime())) {
            return 'Invalid date';
        }

        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    } catch (error) {
        console.error('Error formatting date:', error);
        return 'Invalid date';
    }
}

// Show notification with null safety
function showNotification(msg, type = 'success') {
    const notification = document.getElementById("notification");
    if (!notification) {
        console.error('Notification element not found');
        return;
    }

    const message = msg || 'No message';
    const notificationType = type === 'error' ? 'error' : 'success';

    notification.innerText = message;

    // Safely remove existing classes
    notification.classList.remove('bg-green-500', 'bg-red-500');

    // Add appropriate class
    const bgClass = notificationType === 'success' ? 'bg-green-500' : 'bg-red-500';
    notification.classList.add(bgClass);

    notification.style.display = 'block';

    // Auto-hide notification
    setTimeout(() => {
        if (notification) {
            notification.style.display = 'none';
        }
    }, 3000);
}