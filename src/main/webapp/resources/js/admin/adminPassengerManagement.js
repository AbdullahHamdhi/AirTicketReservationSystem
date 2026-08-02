document.addEventListener("DOMContentLoaded", function () {
    loadPassengers();

    document.getElementById("searchInput").addEventListener("input", handleSearch);
    document.getElementById("backBtn").addEventListener("click", () => window.history.back());
    document.getElementById("logoutBtn").addEventListener("click", () => {
        localStorage.removeItem("adminId");
        window.location.href = "/login";
    });
});

let allPassengers = [];

// Load all passengers
function loadPassengers() {
    fetch('/api/passengers')
        .then(res => {
            if (!res.ok) throw new Error('Failed to fetch passengers');
            return res.json();
        })
        .then(data => {
            allPassengers = data;
            displayPassengers(allPassengers);
        })
        .catch(err => {
            console.error(err);
            showNotification('Failed to load passengers', 'error');
        });
}

// Display passengers in table
function displayPassengers(passengers) {
    const tbody = document.getElementById("passengersTableBody");
    if (!passengers.length) {
        tbody.innerHTML = `<tr>
            <td colspan="7" class="py-6 text-center text-gray-500 dark:text-gray-400">No passengers found.</td>
        </tr>`;
        return;
    }

    tbody.innerHTML = passengers.map(p => `
        <tr>
            <td class="py-3 px-4 text-sm text-gray-700 dark:text-gray-200">${p.id}</td>
            <td class="py-3 px-4 text-sm text-gray-700 dark:text-gray-200">${p.name}</td>
            <td class="py-3 px-4 text-sm text-gray-700 dark:text-gray-200">${p.email}</td>
            <td class="py-3 px-4 text-sm text-gray-700 dark:text-gray-200">${p.contactNumber}</td>
            <td class="py-3 px-4 text-sm text-gray-700 dark:text-gray-200">${p.country}</td>
            <td class="py-3 px-4 text-sm text-gray-700 dark:text-gray-200">${p.gender}</td>
            <td class="py-3 px-4 text-sm text-gray-700 dark:text-gray-200">
                <button class="btn btn-primary delete-btn" data-id="${p.id}">
                    <i class="fas fa-trash mr-1"></i>Delete
                </button>
            </td>
        </tr>
    `).join('');

    document.querySelectorAll(".delete-btn").forEach(btn => btn.addEventListener("click", handleDeletePassenger));
}

// Search passengers
function handleSearch(e) {
    const keyword = e.target.value.toLowerCase().trim();
    if (!keyword) return displayPassengers(allPassengers);

    const filtered = allPassengers.filter(p =>
        p.name.toLowerCase().includes(keyword) ||
        p.email.toLowerCase().includes(keyword) ||
        p.contactNumber.toLowerCase().includes(keyword) ||
        p.country.toLowerCase().includes(keyword) ||
        p.gender.toLowerCase().includes(keyword)
    );

    displayPassengers(filtered);
}

// Delete passenger
function handleDeletePassenger(e) {
    const passengerId = e.currentTarget.getAttribute("data-id");
    if (!confirm("Are you sure you want to delete this passenger?")) return;

    fetch(`/api/passengers/${passengerId}`, { method: 'DELETE' })
        .then(res => {
            if (!res.ok) throw new Error('Failed to delete passenger');
            showNotification('Passenger deleted successfully', 'success');
            allPassengers = allPassengers.filter(p => p.id != passengerId);
            displayPassengers(allPassengers);
        })
        .catch(err => {
            console.error(err);
            showNotification('Failed to delete passenger', 'error');
        });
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
