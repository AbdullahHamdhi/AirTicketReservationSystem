document.addEventListener("DOMContentLoaded", function () {
    loadPayments();

    document.getElementById("searchInput").addEventListener("input", handleSearch);
    document.getElementById("backBtn").addEventListener("click", () => window.history.back());
    document.getElementById("logoutBtn").addEventListener("click", () => {
        localStorage.removeItem("adminId");
        window.location.href = "/login";
    });
});

let allPayments = [];

// Load all payments
function loadPayments() {
    fetch('/api/payments')
        .then(res => {
            if (!res.ok) throw new Error('Failed to fetch payments');
            return res.json();
        })
        .then(data => {
            allPayments = data;
            displayPayments(allPayments);
        })
        .catch(err => {
            console.error(err);
            showNotification('Failed to load payments', 'error');
        });
}

// Display payments
function displayPayments(payments) {
    const tbody = document.getElementById("paymentsTableBody");
    if (!payments.length) {
        tbody.innerHTML = `<tr>
            <td colspan="7" class="py-6 text-center text-gray-500 dark:text-gray-400">No payments found.</td>
        </tr>`;
        return;
    }

    tbody.innerHTML = payments.map(p => `
        <tr>
            <td class="py-3 px-4 text-sm text-gray-700 dark:text-gray-200">${p.id}</td>
            <td class="py-3 px-4 text-sm text-gray-700 dark:text-gray-200">$${p.paidAmount}</td>
            <td class="py-3 px-4 text-sm text-gray-700 dark:text-gray-200">${p.paymentType}</td>
            <td class="py-3 px-4 text-sm text-gray-700 dark:text-gray-200">
                <select class="status-select border rounded px-2 py-1" data-id="${p.id}">
                    <option value="PAID" ${p.status==='PAID'?'selected':''}>PAID</option>
                    <option value="REFUNDED" ${p.status==='REFUNDED'?'selected':''}>REFUNDED</option>
                    <option value="ISSUE" ${p.status==='ISSUE'?'selected':''}>ISSUE</option>
                </select>
            </td>
            <td class="py-3 px-4 text-sm text-gray-700 dark:text-gray-200">${p.additionalNotes}</td>
            <td class="py-3 px-4 text-sm text-gray-700 dark:text-gray-200">${formatDateTime(p.createdAt)}</td>
            <td class="py-3 px-4 text-sm text-gray-700 dark:text-gray-200">
                <button class="btn btn-primary update-btn mr-2" data-id="${p.id}"><i class="fas fa-edit mr-1"></i>Update</button>
                <button class="btn btn-primary delete-btn" data-id="${p.id}"><i class="fas fa-trash mr-1"></i>Delete</button>
            </td>
        </tr>
    `).join('');

    document.querySelectorAll(".update-btn").forEach(btn => btn.addEventListener("click", handleUpdatePayment));
    document.querySelectorAll(".delete-btn").forEach(btn => btn.addEventListener("click", handleDeletePayment));
}

// Search payments
function handleSearch(e) {
    const keyword = e.target.value.toLowerCase().trim();
    if (!keyword) return displayPayments(allPayments);

    const filtered = allPayments.filter(p =>
        p.paymentType.toLowerCase().includes(keyword) ||
        p.status.toLowerCase().includes(keyword) ||
        p.additionalNotes.toLowerCase().includes(keyword) ||
        String(p.id).includes(keyword)
    );

    displayPayments(filtered);
}


function handleUpdatePayment(e) {
    const row = e.currentTarget.closest('tr');
    const paymentId = e.currentTarget.getAttribute('data-id');
    const payment = allPayments.find(p => p.id == paymentId);
    if (!payment) return;

    // Update the status in the object
    const newStatus = row.querySelector('.status-select').value;

    // Create a copy excluding id
    const { id,updatedAt ,createdAt,...updatedPayment } = { ...payment, status: newStatus };

    fetch(`/api/payments/${paymentId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedPayment)
    })
        .then(res => {
            if (!res.ok) throw new Error('Failed to update payment');
            return res.json();
        })
        .then(data => {
            // Update local array
            const index = allPayments.findIndex(p => p.id == paymentId);
            if (index !== -1) allPayments[index] = data;
            showNotification('Payment status updated successfully', 'success');
        })
        .catch(err => {
            console.error(err);
            showNotification('Failed to update payment', 'error');
        });
}



// Delete payment
function handleDeletePayment(e) {
    const paymentId = e.currentTarget.getAttribute('data-id');
    if (!confirm('Are you sure you want to delete this payment?')) return;

    fetch(`/api/payments/${paymentId}`, { method: 'DELETE' })
        .then(res => {
            if (!res.ok) throw new Error('Failed to delete payment');
            allPayments = allPayments.filter(p => p.id != paymentId);
            displayPayments(allPayments);
            showNotification('Payment deleted successfully', 'success');
        })
        .catch(err => {
            console.error(err);
            showNotification('Failed to delete payment', 'error');
        });
}

// Format date-time
function formatDateTime(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleString('en-US', { year:'numeric', month:'short', day:'numeric', hour:'2-digit', minute:'2-digit' });
}

// Show notification
function showNotification(msg, type='success') {
    const n = document.getElementById("notification");
    n.innerText = msg;
    n.classList.remove('bg-green-500','bg-red-500');
    n.classList.add(type==='success'?'bg-green-500':'bg-red-500');
    n.style.display = 'block';
    setTimeout(() => n.style.display='none', 3000);
}
