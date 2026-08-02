document.addEventListener("DOMContentLoaded", () => {
    const bookingsContainer = document.getElementById("bookingsContainer");
    const searchInput = document.getElementById("searchInput");
    const loading = document.getElementById("loading");
    const error = document.getElementById("error");

    // Check if all required elements exist
    if (!bookingsContainer || !searchInput || !loading || !error) {
        console.error("Required DOM elements not found");
        return;
    }

    let bookingsData = [];

    // Fetch bookings
    fetch("/api/bookings")
        .then(res => {
            if (!res.ok) throw new Error("Failed to fetch bookings");
            return res.json();
        })
        .then(data => {
            if (!data || !Array.isArray(data)) {
                throw new Error("Invalid data format received");
            }

            const userIdStr = localStorage.getItem("userId");
            const userId = userIdStr ? parseInt(userIdStr, 10) : null;

            // Add null safety to filter
            bookingsData = data.filter(
                (booking) => booking &&
                    booking.passenger &&
                    booking.passenger.id === userId
            );
            renderBookings(bookingsData);
            loading.classList.add("hidden");
        })
        .catch(err => {
            loading.classList.add("hidden");
            error.textContent = err.message || "An unknown error occurred";
            error.classList.remove("hidden");
        });

    // Render bookings with null safety
    function renderBookings(bookings) {
        if (!bookings || !Array.isArray(bookings)) {
            bookings = [];
        }

        bookingsContainer.innerHTML = "";

        if (bookings.length === 0) {
            bookingsContainer.innerHTML = `
                <div class="col-span-full text-center text-gray-500">
                    No bookings found.
                </div>
            `;
            return;
        }

        bookings.forEach(b => {
            if (!b) return;

            const bookingCard = document.createElement("div");
            bookingCard.className =
                "bg-white p-6 rounded-xl shadow hover:shadow-lg transition duration-200";

            // Safely access nested properties with null checks
            const passenger = b.passenger || {};
            const schedule = b.schedule || {};
            const payment = b.payment || {};

            bookingCard.innerHTML = `
                <h2 class="text-lg font-bold text-blue-600 mb-2">Booking #${b.id || 'N/A'}</h2>
                <p><span class="font-semibold">Passenger:</span> ${passenger.name || 'N/A'} (${passenger.email || 'N/A'})</p>
                <p><span class="font-semibold">Flight:</span> ${schedule.fromCountry || 'N/A'} → ${schedule.toCountry || 'N/A'}</p>
                <p><span class="font-semibold">Plane:</span> ${schedule.planeType || 'N/A'}</p>
                <p><span class="font-semibold">Departure:</span> ${schedule.departureDate || 'N/A'} at ${schedule.startTime || 'N/A'}</p>
                <p><span class="font-semibold">Tickets:</span> A:${b.classATickets || 0}, B:${b.classBTickets || 0}, C:${b.classCTickets || 0}</p>
                <p><span class="font-semibold">Total Bill:</span> $${b.totalBill || 0}</p>
                <p><span class="font-semibold">Payment:</span> ${payment.status || 'N/A'} (${payment.paymentType || 'N/A'})</p>
                <p><span class="font-semibold">Created At:</span> ${b.createdAt || 'N/A'}</p>
                <div class="mt-4 flex justify-between">
                    <a href="/payment-success?paymentId=${payment.id || ''}" 
                       class="text-sm px-3 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700">
                        View Payment
                    </a>
                </div>
            `;
            bookingsContainer.appendChild(bookingCard);
        });
    }

    // Search filter with null safety
    searchInput.addEventListener("input", (e) => {
        const term = (e.target.value || "").toLowerCase();
        const filtered = bookingsData.filter(b =>
            b &&
            ((b.passenger?.name || "").toLowerCase().includes(term) ||
                (b.passenger?.email || "").toLowerCase().includes(term) ||
                (b.schedule?.toCountry || "").toLowerCase().includes(term) ||
                (b.schedule?.fromCountry || "").toLowerCase().includes(term))
        );
        renderBookings(filtered);
    });
});