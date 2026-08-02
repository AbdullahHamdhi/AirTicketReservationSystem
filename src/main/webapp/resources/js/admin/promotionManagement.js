/**
 * Promotion Management JavaScript
 * Handles API requests and UI interactions for promotions
 */

const PromotionAPI = {
    // Fetch all promotions
    getAllPromotions: async function() {
        try {
            const response = await fetch('/api/promotions');
            if (!response.ok) {
                throw new Error('Failed to fetch promotions');
            }
            return await response.json();
        } catch (error) {
            console.error('Error fetching promotions:', error);
            showNotification('error', 'Failed to load promotions. Please try again.');
            return [];
        }
    },
    
    // Delete a promotion
    deletePromotion: async function(id) {
        try {
            const response = await fetch(`/api/promotions/${id}`, {
                method: 'DELETE'
            });
            
            if (!response.ok) {
                throw new Error('Failed to delete promotion');
            }
            
            return true;
        } catch (error) {
            console.error('Error deleting promotion:', error);
            showNotification('error', 'Failed to delete promotion. Please try again.');
            return false;
        }
    },

    // Toggle promotion status
    togglePromotionStatus: async function(id) {
        try {
            const response = await fetch(`/api/promotions/${id}/toggle-status`, {
                method: 'PATCH'
            });
            
            if (!response.ok) {
                throw new Error('Failed to toggle promotion status');
            }
            
            return await response.json();
        } catch (error) {
            console.error('Error toggling promotion status:', error);
            showNotification('error', 'Failed to update promotion status. Please try again.');
            return null;
        }
    }
};

// DOM Elements
let promotionData = [];
let filteredData = [];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const adminId = localStorage.getItem('adminId');
    if (!adminId) {
        window.location.href = '/admin-login';
        return;
    }
    
    // Display admin name
    const adminName = localStorage.getItem('adminName');
    if (adminName) {
        document.getElementById('adminName').textContent = adminName;
    }
    
    // Load promotions
    loadPromotions();
    
    // Setup search functionality
    document.getElementById('searchInput').addEventListener('input', handleSearch);
    
    // Setup logout button
    document.getElementById('logoutBtn').addEventListener('click', function() {
        localStorage.removeItem('adminId');
        localStorage.removeItem('adminName');
        window.location.href = '/admin-login';
    });
    
    // Setup back button
    document.getElementById('backBtn').addEventListener('click', function() {
        window.location.href = '/admin-dashboard';
    });
});

// Load all promotions
async function loadPromotions() {
    const tableBody = document.getElementById('promotionTableBody');
    tableBody.innerHTML = '<tr><td colspan="7" class="text-center py-4">Loading promotions...</td></tr>';
    
    promotionData = await PromotionAPI.getAllPromotions();
    filteredData = [...promotionData];
    renderPromotionTable(filteredData);
}

// Render the promotion table
function renderPromotionTable(promotions) {
    const tableBody = document.getElementById('promotionTableBody');
    tableBody.innerHTML = '';
    
    if (promotions.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="7" class="text-center py-4">No promotions found</td></tr>';
        return;
    }
    
    promotions.forEach(promotion => {
        const row = document.createElement('tr');
        row.className = 'border-b hover:bg-gray-50 dark:hover:bg-gray-800';
        
        // Format date
        const createdAt = new Date(promotion.createdAt).toLocaleDateString();
        
        row.innerHTML = `
            <td class="px-4 py-3">${promotion.id}</td>
            <td class="px-4 py-3">${promotion.couponCode}</td>
            <td class="px-4 py-3">${promotion.title}</td>
            <td class="px-4 py-3">${promotion.discountAmount}</td>
            <td class="px-4 py-3">
                <span class="px-2 py-1 rounded-full text-xs ${promotion.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
                    ${promotion.isActive ? 'Active' : 'Inactive'}
                </span>
            </td>
            <td class="px-4 py-3">${createdAt}</td>
            <td class="px-4 py-3 flex gap-2">
                <a href="/admin/promotions/edit?id=${promotion.id}" class="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                    <i class="fas fa-edit"></i> Edit
                </a>
                <button onclick="toggleStatus(${promotion.id})" class="text-yellow-600 hover:text-yellow-800 dark:text-yellow-400 dark:hover:text-yellow-300">
                    <i class="fas fa-toggle-on"></i> ${promotion.isActive ? 'Deactivate' : 'Activate'}
                </button>
                <button onclick="confirmDelete(${promotion.id})" class="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300">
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
        filteredData = [...promotionData];
    } else {
        filteredData = promotionData.filter(promotion => {
            return (
                promotion.couponCode.toLowerCase().includes(searchTerm) ||
                promotion.title.toLowerCase().includes(searchTerm) ||
                promotion.description?.toLowerCase().includes(searchTerm) ||
                promotion.id.toString().includes(searchTerm)
            );
        });
    }
    
    renderPromotionTable(filteredData);
}

// Toggle promotion status
async function toggleStatus(id) {
    const updatedPromotion = await PromotionAPI.togglePromotionStatus(id);
    
    if (updatedPromotion) {
        showNotification('success', `Promotion ${updatedPromotion.isActive ? 'activated' : 'deactivated'} successfully`);
        
        // Update local data
        const index = promotionData.findIndex(p => p.id === id);
        if (index !== -1) {
            promotionData[index] = updatedPromotion;
        }
        
        const filteredIndex = filteredData.findIndex(p => p.id === id);
        if (filteredIndex !== -1) {
            filteredData[filteredIndex] = updatedPromotion;
        }
        
        renderPromotionTable(filteredData);
    }
}

// Confirm delete dialog
function confirmDelete(id) {
    if (confirm('Are you sure you want to delete this promotion?')) {
        deletePromotion(id);
    }
}

// Delete promotion
async function deletePromotion(id) {
    const success = await PromotionAPI.deletePromotion(id);
    
    if (success) {
        showNotification('success', 'Promotion deleted successfully');
        // Remove from local data
        promotionData = promotionData.filter(promotion => promotion.id !== id);
        filteredData = filteredData.filter(promotion => promotion.id !== id);
        renderPromotionTable(filteredData);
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