const form = document.getElementById("createTicketForm");
const userId = localStorage.getItem("userId");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Regex validations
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
        const response = await fetch("/api/support-tickets", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, issue, status, passengerId: parseInt(userId) })
        });
        if (response.ok) {
            window.location.href = "/my-tickets";
        } else {
            alert("Failed to create ticket");
        }
    } catch (err) {
        console.error(err);
        alert("Error creating ticket");
    }
});
