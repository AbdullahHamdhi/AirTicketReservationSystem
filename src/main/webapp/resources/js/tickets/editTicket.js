const urlParams = new URLSearchParams(window.location.search);
const ticketId = urlParams.get("ticketId");
const formEdit = document.getElementById("editTicketForm");

async function fetchTicket() {
    try {
        const res = await fetch(`/api/support-tickets/${ticketId}`);
        const ticket = await res.json();
        document.getElementById("title").value = ticket.title;
        document.getElementById("issue").value = ticket.issue;
        document.getElementById("status").value = ticket.status;
    } catch (err) {
        console.error(err);
        alert("Failed to fetch ticket data");
    }
}

formEdit.addEventListener("submit", async (e) => {
    e.preventDefault();

    const title = document.getElementById("title").value.trim();
    const issue = document.getElementById("issue").value.trim();
    const status = document.getElementById("status").value;

    let valid = true;

    if (!/^.{3,50}$/.test(title)) {
        document.getElementById("titleError").classList.remove("hidden");
        valid = false;
    } else {
        document.getElementById("titleError").classList.add("hidden");
    }

    if (!/^.{10,500}$/.test(issue)) {
        document.getElementById("issueError").classList.remove("hidden");
        valid = false;
    } else {
        document.getElementById("issueError").classList.add("hidden");
    }

    if (!valid) return;

    try {
        const response = await fetch(`/api/support-tickets/${ticketId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, issue, status })
        });
        if (response.ok) {
            window.location.href = "/my-tickets";
        } else {
            alert("Failed to update ticket");
        }
    } catch (err) {
        console.error(err);
        alert("Error updating ticket");
    }
});

fetchTicket();
