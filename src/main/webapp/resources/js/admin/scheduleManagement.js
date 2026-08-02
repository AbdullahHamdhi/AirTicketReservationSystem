/**
 * Flight Schedule Management JavaScript
 * Handles API requests and UI interactions for flight schedules
 */

const ScheduleAPI = {
    // Fetch all flight schedules
    getAllSchedules: async function() {
        try {
            const response = await fetch('/api/flight-schedules');
            if (!response.ok) {
                throw new Error('Failed to fetch schedules');
            }
            return await response.json();
        } catch (error) {
            console.error('Error fetching schedules:', error);
            showNotification('error', 'Failed to load schedules. Please try again.');
            return [];
        }
    },
    
    // Delete a flight schedule
    deleteSchedule: async function(id) {
        try {
            const response = await fetch(`/api/flight-schedules/${id}`, {
                method: 'DELETE'
            });
            
            if (!response.ok) {
                throw new Error('Failed to delete schedule');
            }
            
            return true;
        } catch (error) {
            console.error('Error deleting schedule:', error);
            showNotification('error', 'Failed to delete schedule. Please try again.');
            return false;
        }
    }
};

// DOM Elements
let scheduleData = [];
let filteredData = [];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const adminId = localStorage.getItem('adminId');
    if (!adminId) {
        window.location.href = '/admin-login';
        return;
    }
    
    // Load schedules
    loadSchedules();
    
    // Setup search functionality
    document.getElementById('searchInput').addEventListener('input', handleSearch);
    
    // Setup logout button
    document.getElementById('logoutBtn').addEventListener('click', function() {
        localStorage.removeItem('adminId');
        localStorage.removeItem('adminName');
        localStorage.removeItem('adminEmail');
        window.location.href = '/admin-login';
    });
    
    // Setup back button
    document.getElementById('backBtn').addEventListener('click', function() {
        window.location.href = '/admin-dashboard';
    });
});

// Load all schedules
async function loadSchedules() {
    const tableBody = document.getElementById('scheduleTableBody');
    tableBody.innerHTML = '<tr><td colspan="7" class="text-center py-4">Loading schedules...</td></tr>';
    
    scheduleData = await ScheduleAPI.getAllSchedules();
    filteredData = [...scheduleData];
    renderScheduleTable(filteredData);
}

// Render the schedule table
function renderScheduleTable(schedules) {
    const tableBody = document.getElementById('scheduleTableBody');
    tableBody.innerHTML = '';
    
    if (schedules.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="7" class="text-center py-4">No schedules found</td></tr>';
        return;
    }
    
    schedules.forEach(schedule => {
        const row = document.createElement('tr');
        row.className = 'border-b hover:bg-gray-50 dark:hover:bg-gray-800';
        
        row.innerHTML = `
            <td class="px-4 py-3">${schedule.id}</td>
            <td class="px-4 py-3">${schedule.fromCountry}</td>
            <td class="px-4 py-3">${schedule.toCountry}</td>
            <td class="px-4 py-3">${schedule.departureDate}</td>
            <td class="px-4 py-3">${schedule.startTime}</td>
            <td class="px-4 py-3">${schedule.endTime}</td>
            <td class="px-4 py-3 flex gap-2">
                <a href="/admin/schedules/edit?id=${schedule.id}" class="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                    <i class="fas fa-edit"></i> Edit
                </a>
                <button onclick="confirmDelete(${schedule.id})" class="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300">
                    <i class="fas fa-trash-alt"></i> Delete
                </button>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
}

// Handle search functionality
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    
    if (!searchTerm) {
        filteredData = [...scheduleData];
    } else {
        filteredData = scheduleData.filter(schedule => {
            return (
                schedule.fromCountry.toLowerCase().includes(searchTerm) ||
              
                schedule.toCountry.toLowerCase().includes(searchTerm) ||
             
                schedule.departureDate.toLowerCase().includes(searchTerm)
            );
        });
    }
    
    renderScheduleTable(filteredData);
}

// Confirm delete dialog
function confirmDelete(id) {
    if (confirm('Are you sure you want to delete this schedule?')) {
        deleteSchedule(id);
    }
}

// Delete schedule
async function deleteSchedule(id) {
    const success = await ScheduleAPI.deleteSchedule(id);
    
    if (success) {
        showNotification('success', 'Schedule deleted successfully');
        // Remove from local data
        scheduleData = scheduleData.filter(schedule => schedule.id !== id);
        filteredData = filteredData.filter(schedule => schedule.id !== id);
        renderScheduleTable(filteredData);
    }
}

// Show notification
function showNotification(type, message) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `fixed top-4 right-4 p-4 rounded-md ${type === 'success' ? 'bg-green-500' : 'bg-red-500'} text-white`;
    notification.style.display = 'block';
    
    setTimeout(() => {
        notification.style.display = 'none';
    }, 3000);
}