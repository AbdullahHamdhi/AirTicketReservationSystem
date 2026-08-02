// Extract payment ID from URL
const urlParams = new URLSearchParams(window.location.search);
const paymentId = urlParams.get("paymentId");

if (paymentId) {
    fetch(`/api/payments/${paymentId}`)
        .then(response => {
            if (!response.ok) throw new Error("Payment not found");
            return response.json();
        })
        .then(payment => {
            const detailsDiv = document.getElementById("paymentDetails");
            detailsDiv.innerHTML = `
                <p><span class="font-semibold">Payment ID:</span> ${payment.id}</p>
                <p><span class="font-semibold">Booking ID:</span> ${payment.bookingId || 'N/A'}</p>
                <p><span class="font-semibold">Amount Paid:</span> $${payment.paidAmount}</p>
                <p><span class="font-semibold">Status:</span> ${payment.status}</p>
                <p><span class="font-semibold">Payment Type:</span> ${payment.paymentType}</p>
                <p><span class="font-semibold">Notes:</span> ${payment.additionalNotes || 'None'}</p>
                <p><span class="font-semibold">Created At:</span> ${payment.createdAt}</p>
            `;

            // Update booking link


            // Show card
            document.getElementById("paymentCard").classList.remove("hidden");
        })
        .catch(err => {
            document.body.innerHTML = `
                <div class="flex items-center justify-center h-screen">
                    <div class="bg-white p-8 rounded-xl shadow-lg text-center">
                        <h1 class="text-2xl font-bold text-red-600 mb-2">Payment Failed</h1>
                        <p class="text-gray-600">${err.message}</p>
                        <a href="/" class="mt-4 inline-block px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700">Go Home</a>
                    </div>
                </div>
            `;
        });
} else {
    document.body.innerHTML = `
        <div class="flex items-center justify-center h-screen">
            <div class="bg-white p-8 rounded-xl shadow-lg text-center">
                <h1 class="text-2xl font-bold text-red-600 mb-2">Invalid Request</h1>
                <p class="text-gray-600">No payment ID provided in URL.</p>
                <a href="/" class="mt-4 inline-block px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700">Go Home</a>
            </div>
        </div>
    `;
}
