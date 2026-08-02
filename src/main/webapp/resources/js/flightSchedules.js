document.addEventListener("DOMContentLoaded", function() {
    // Navigation setup
    setupNavigation();

    // Load all flight schedules on page load
    loadFlightSchedules();

    // Search functionality
    document.getElementById("searchBtn").addEventListener("click", handleSearch);
});

function setupNavigation() {
    var userId = localStorage.getItem("userId");
    var navItems = document.getElementById("navItems");
    var mobileNavItems = document.getElementById("mobileNavItems");

    var desktopNavHtml = "";
    var mobileNavHtml = "";

    if (userId) {
        var loggedInItems = [
            {text: "My Bookings", href: "/my-bookings"},
            {text: "My Tickets", href: "/my-tickets"},
            {text: "Profile", href: "/profile"},
            {text: "Logout", href: "/logout"}
        ];

        for (var i = 0; i < loggedInItems.length; i++) {
            desktopNavHtml += "<a href=\"" + loggedInItems[i].href + "\" class=\"text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium\">" + loggedInItems[i].text + "</a>";
            mobileNavHtml += "<a href=\"" + loggedInItems[i].href + "\" class=\"text-gray-300 hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium\">" + loggedInItems[i].text + "</a>";
        }
    } else {
        desktopNavHtml = "<a href=\"/login\" class=\"text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium\">Login</a>";
        mobileNavHtml = "<a href=\"/login\" class=\"text-gray-300 hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium\">Login</a>";
    }

    navItems.innerHTML = desktopNavHtml;
    mobileNavItems.innerHTML = mobileNavHtml;

    // Mobile menu toggle
    document.getElementById("mobileMenuBtn").addEventListener("click", function() {
        var mobileMenu = document.getElementById("mobileMenu");
        if (mobileMenu.classList.contains("hidden")) {
            mobileMenu.classList.remove("hidden");
        } else {
            mobileMenu.classList.add("hidden");
        }
    });
}
document.addEventListener("DOMContentLoaded", function() {
    setupNavigation();
    loadFlightSchedules();

    document.getElementById("searchBtn").addEventListener("click", handleSearch);
});

var allSchedules = []; // store all schedules globally

function loadFlightSchedules() {
    showLoading();

    fetch('/api/flight-schedules')
        .then(response => {
            if (!response.ok) throw new Error('Failed to fetch flight schedules');
            return response.json();
        })
        .then(data => {
            allSchedules = data; // store globally
            displayFlightSchedules(allSchedules);
        })
        .catch(error => {
            console.error('Error fetching flight schedules:', error);
            showError('Failed to load flight schedules. Please try again.');
        })
        .finally(() => hideLoading());
}

function handleSearch() {
    const fromCountry = document.getElementById("fromCountry").value.trim().toLowerCase();
    const toCountry = document.getElementById("toCountry").value.trim().toLowerCase();
    const departureDate = document.getElementById("departureDate").value;

    let filtered = allSchedules.filter(schedule => {
        let match = true;

        if (fromCountry) {
            match = match && schedule.fromCountry.toLowerCase().includes(fromCountry);
        }
        if (toCountry) {
            match = match && schedule.toCountry.toLowerCase().includes(toCountry);
        }
        if (departureDate) {
            match = match && schedule.departureDate === departureDate;
        }

        return match;
    });

    displayFlightSchedules(filtered);
}


function displayFlightSchedules(schedules) {
    var grid = document.getElementById("flightSchedulesGrid");
    var noResultsMsg = document.getElementById("noResultsMessage");

    if (schedules.length === 0) {
        grid.innerHTML = "";
        noResultsMsg.classList.remove("hidden");
        return;
    }

    noResultsMsg.classList.add("hidden");

    var html = "";
    for (var i = 0; i < schedules.length; i++) {
        var schedule = schedules[i];
        html += createFlightCard(schedule);
    }

    grid.innerHTML = html;

    // Add event listeners to Book Now buttons
    var bookButtons = document.querySelectorAll(".book-now-btn");
    for (var j = 0; j < bookButtons.length; j++) {
        bookButtons[j].addEventListener("click", handleBookNow);
    }
}

function createFlightCard(schedule) {
    return `
        <div class="bg-white/10 backdrop-blur-md rounded-lg p-6 hover:bg-white/20 transition duration-300">
            <div class="flex justify-between items-start mb-4">
                <div>
                    <h3 class="text-xl font-bold text-white">${schedule.planeType}</h3>
                    <p class="text-white/70 text-sm">${formatDate(schedule.departureDate)}</p>
                </div>
                <div class="text-right">
                    <p class="text-white font-semibold">${schedule.fromCountry} → ${schedule.toCountry}</p>
                    <p class="text-white/70 text-sm">${schedule.startTime} - ${schedule.endTime}</p>
                </div>
            </div>
            
            <div class="space-y-2 mb-6">
                <div class="flex justify-between items-center">
                    <span class="text-white/80">Class A</span>
                    <span class="text-white font-semibold">$${schedule.classASeatPrice}</span>
                </div>
                <div class="flex justify-between items-center">
                    <span class="text-white/80">Class B</span>
                    <span class="text-white font-semibold">$${schedule.classBSeatPrice}</span>
                </div>
                <div class="flex justify-between items-center">
                    <span class="text-white/80">Class C</span>
                    <span class="text-white font-semibold">$${schedule.classCSeatPrice}</span>
                </div>
            </div>
            
            <button class="book-now-btn w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-md transition duration-300" 
                    data-schedule-id="${schedule.id}">
                Book Now
            </button>
        </div>
    `;
}

function handleBookNow(event) {
    var scheduleId = event.target.getAttribute("data-schedule-id");
    var userId = localStorage.getItem("userId");

    if (!userId) {
        // Redirect to login if user is not logged in
        window.location.href = "/login";
        return;
    }

    // Navigate to booking page with schedule ID
    window.location.href = "/create-booking?scheduleId=" + scheduleId;
}

function formatDate(dateString) {
    var date = new Date(dateString);
    var options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

function showLoading() {
    document.getElementById("loadingSpinner").classList.remove("hidden");
    document.getElementById("flightSchedulesGrid").classList.add("hidden");
    document.getElementById("noResultsMessage").classList.add("hidden");
}

function hideLoading() {
    document.getElementById("loadingSpinner").classList.add("hidden");
    document.getElementById("flightSchedulesGrid").classList.remove("hidden");
}

function showError(message) {
    var grid = document.getElementById("flightSchedulesGrid");
    grid.innerHTML = `
        <div class="col-span-full text-center py-12">
            <div class="text-red-400 text-xl">${message}</div>
        </div>
    `;
}