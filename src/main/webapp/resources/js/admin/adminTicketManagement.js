document.addEventListener("DOMContentLoaded", function () {
    loadTickets();

    document.getElementById("searchInput").addEventListener("input", handleSearch);

    document.getElementById("backBtn").addEventListener("click", () => window.history.back());
    document.getElementById("logoutBtn").addEventListener("click", () => {
        localStorage.removeItem("adminId");
        window.location.href = "/login";
    });
});

let allTickets = [];

// Fetch all support tickets
function loadTickets() {
    fetch('/api/support-tickets')
        .then(res => {
            if (!res.ok) throw new Error('Failed to fetch tickets');
            return res.json();
        })
        .then(data => {
            allTickets = data;
            displayTickets(allTickets);
        })
        .catch(err => {
            console.error(err);
            showNotification('Failed to load tickets', 'error');
        });
}

// Display tickets in table
function displayTickets(tickets) {
    const tbody = document.getElementById("ticketsTableBody");
    if (!tickets.length) {
        tbody.innerHTML = `<tr>
            <td colspan="7" class="py-6 text-center text-gray-500 dark:text-gray-400">No tickets found.</td>
        </tr>`;
        return;
    }

    tbody.innerHTML = tickets.map(t => `
        <tr>
            <td class="py-3 px-4 text-sm text-gray-700 dark:text-gray-200">${t.id}</td>
            <td class="py-3 px-4 text-sm text-gray-700 dark:text-gray-200">
                ${t.passenger.name}<br/>
                <span class="text-xs text-gray-400">${t.passenger.email}</span>
            </td>
            <td class="py-3 px-4 text-sm text-gray-700 dark:text-gray-200">${t.title}</td>
            <td class="py-3 px-4 text-sm text-gray-700 dark:text-gray-200">${t.issue}</td>
            <td class="py-3 px-4 text-sm text-gray-700 dark:text-gray-200">
                <select class="select ticket-status" data-id="${t.id}">
                    <option value="IN_PROGRESS" ${t.status==='IN_PROGRESS'?'selected':''}>IN_PROGRESS</option>
                    <option value="RESOLVED" ${t.status==='RESOLVED'?'selected':''}>RESOLVED</option>
                    <option value="CLOSED" ${t.status==='CLOSED'?'selected':''}>CLOSED</option>
                </select>
            </td>
            <td class="py-3 px-4 text-sm text-gray-700 dark:text-gray-200">${formatDate(t.createdAt)}</td>
            <td class="py-3 px-4 text-sm text-gray-700 dark:text-gray-200">
                <button class="btn btn-primary delete-btn" data-id="${t.id}">
                    <i class="fas fa-trash mr-1"></i>Delete
                </button>
            </td>
        </tr>
    `).join('');

    document.querySelectorAll(".ticket-status").forEach(sel => sel.addEventListener("change", handleStatusChange));
    document.querySelectorAll(".delete-btn").forEach(btn => btn.addEventListener("click", handleDeleteTicket));
}

// Search/filter
function handleSearch(e) {
    const keyword = e.target.value.toLowerCase().trim();
    if (!keyword) return displayTickets(allTickets);

    const filtered = allTickets.filter(t =>
        t.passenger.name.toLowerCase().includes(keyword) ||
        t.passenger.email.toLowerCase().includes(keyword) ||
        t.title.toLowerCase().includes(keyword) ||
        t.issue.toLowerCase().includes(keyword) ||
        t.status.toLowerCase().includes(keyword)
    );

    displayTickets(filtered);
}

// Update status
function handleStatusChange(e) {
    const ticketId = e.target.getAttribute("data-id");
    const newStatus = e.target.value;

    fetch(`/api/support-tickets/${ticketId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
    })
        .then(res => {
            if (!res.ok) throw new Error('Failed to update ticket status');
            showNotification('Ticket status updated', 'success');
            const ticket = allTickets.find(t => t.id == ticketId);
            ticket.status = newStatus;
        })
        .catch(err => {
            console.error(err);
            showNotification('Failed to update ticket status', 'error');
        });
}

// Delete ticket
function handleDeleteTicket(e) {
    const ticketId = e.currentTarget.getAttribute("data-id");
    if (!confirm("Are you sure you want to delete this ticket?")) return;

    fetch(`/api/support-tickets/${ticketId}`, { method: 'DELETE' })
        .then(res => {
            if (!res.ok) throw new Error('Failed to delete ticket');
            showNotification('Ticket deleted successfully', 'success');
            allTickets = allTickets.filter(t => t.id != ticketId);
            displayTickets(allTickets);
        })
        .catch(err => {
            console.error(err);
            showNotification('Failed to delete ticket', 'error');
        });
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

// Show notification
function showNotification(msg, type = 'success') {
    const n = document.getElementById("notification");
    n.innerText = msg;
    n.classList.remove('bg-green-500','bg-red-500');
    n.classList.add(type==='success'?'bg-green-500':'bg-red-500');
    n.style.display = 'block';
    setTimeout(() => n.style.display='none', 3000);
}
