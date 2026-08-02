const userId = localStorage.getItem("userId"); // ensure userId is stored on login
const ticketsContainer = document.getElementById("ticketsContainer");

async function fetchTickets() {
    try {
        const response = await fetch(`/api/support-tickets/passenger/${userId}`);
        const tickets = await response.json();
        renderTickets(tickets);
    } catch (err) {
        console.error(err);
        ticketsContainer.innerHTML = "<p class='text-red-500'>Failed to load tickets</p>";
    }
}

function renderTickets(tickets) {
    ticketsContainer.innerHTML = "";
    if (tickets.length === 0) {
        ticketsContainer.innerHTML = "<p class='text-gray-500'>No tickets found.</p>";
        return;
    }
    tickets.forEach(ticket => {
        const ticketDiv = document.createElement("div");
        ticketDiv.className = "bg-white p-4 rounded shadow hover:shadow-md transition";
        ticketDiv.innerHTML = `
            <h2 class="font-bold text-lg">${ticket.title}</h2>
            <p class="text-gray-700">${ticket.issue}</p>
            <p class="text-sm mt-2">Status: <span class="font-medium">${ticket.status}</span></p>
            <div class="mt-4 flex justify-between">
                <a href="edit-ticket?ticketId=${ticket.id}" class="text-blue-500 hover:underline">Edit</a>
                <button class="text-red-500 hover:underline" onclick="deleteTicket(${ticket.id})">Delete</button>
            </div>
        `;
        ticketsContainer.appendChild(ticketDiv);
    });
}

async function deleteTicket(ticketId) {
    if (!confirm("Are you sure you want to delete this ticket?")) return;
    try {
        await fetch(`/api/support-tickets/${ticketId}`, { method: "DELETE" });
        fetchTickets();
    } catch (err) {
        console.error(err);
        alert("Failed to delete ticket");
    }
}

fetchTickets();
