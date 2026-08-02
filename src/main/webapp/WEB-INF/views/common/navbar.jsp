<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Air Ticket Reservation System</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body>
    <nav class="bg-gradient-to-r from-black to-blue-900 shadow-lg">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-16">
                <div class="flex-shrink-0">
                    <a href="/"><h1 class="text-white text-xl font-bold">Air Ticket Reservation System</h1></a>
                </div>
                <div class="hidden md:block">
                    <div class="ml-10 flex items-baseline space-x-4" id="navItems">
                    </div>
                </div>
                <div class="md:hidden">
                    <button type="button" class="bg-gray-900 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white" id="mobileMenuBtn">
                        <svg class="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
        <div class="md:hidden hidden" id="mobileMenu">
            <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3" id="mobileNavItems">
            </div>
        </div>
    </nav>

    <script>
        document.addEventListener("DOMContentLoaded", function() {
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
                desktopNavHtml = "<a href=\"login\" class=\"text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium\">Login</a>";
                mobileNavHtml = "<a href=\"login\" class=\"text-gray-300 hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium\">Login</a>";
            }
            
            navItems.innerHTML = desktopNavHtml;
            mobileNavItems.innerHTML = mobileNavHtml;
            
            document.getElementById("mobileMenuBtn").addEventListener("click", function() {
                var mobileMenu = document.getElementById("mobileMenu");
                if (mobileMenu.classList.contains("hidden")) {
                    mobileMenu.classList.remove("hidden");
                } else {
                    mobileMenu.classList.add("hidden");
                }
            });
        });
    </script>
</body>
</html>