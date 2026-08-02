// Promotion API object for handling API calls
const PromotionAPI = {
    getAllPromotions: function() {
        const adminData = JSON.parse(localStorage.getItem('adminData'));
        return fetch('/api/promotions', {
            method: 'GET',
            
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to fetch promotions');
            }
            return response.json();
        });
    },
    
    deletePromotion: function(id) {
        const adminData = JSON.parse(localStorage.getItem('adminData'));
        return fetch(`/api/promotions/${id}`, {
            method: 'DELETE',
            
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to delete promotion');
            }
            return true;
        });
    },
    
    togglePromotionStatus: function(id) {
        
        return fetch(`/api/promotions/${id}/toggle-status`, {
            method: 'PATCH',
            
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to toggle promotion status');
            }
            return response.json();
        });
    }
};

// DOM elements
let promotionsTableBody;
let searchInput;
let promotions = [];

document.addEventListener('DOMContentLoaded', function() {
    

    // Set admin name in header
    document.getElementById('adminName').textContent =  'Admin';

    // Initialize DOM elements
    promotionsTableBody = document.getElementById('promotionsTableBody');
    searchInput = document.getElementById('searchInput');

    // Load promotions
    loadPromotions();

    // Set up search functionality
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        filterPromotions(searchTerm);
    });

    // Set up logout button
    document.getElementById('logoutBtn').addEventListener('click', function() {
        localStorage.removeItem('adminData');
        window.location.href = '/admin-login';
    });

    // Set up back button
    document.getElementById('backBtn').addEventListener('click', function() {
        window.location.href = '/admin-dashboard';
    });
});

// Load all promotions
function loadPromotions() {
    PromotionAPI.getAllPromotions()
        .then(data => {
            promotions = data;
            renderPromotionsTable(promotions);
        })
        .catch(error => {
            showNotification(error.message, 'error');
        });
}

// Render promotions table
function renderPromotionsTable(promotionsToRender) {
    promotionsTableBody.innerHTML = '';
    
    if (promotionsToRender.length === 0) {
        const noDataRow = document.createElement('tr');
        noDataRow.innerHTML = `<td colspan="7" class="text-center py-4">No promotions found</td>`;
        promotionsTableBody.appendChild(noDataRow);
        return;
    }
    
    promotionsToRender.forEach(promotion => {
        const row = document.createElement('tr');
        row.className = 'border-b border-gray-200 dark:border-gray-700';
        
        // Format date
        const createdAt = new Date(promotion.createdAt).toLocaleDateString();
        
        row.innerHTML = `
            <td class="py-3 px-4">${promotion.couponCode}</td>
            <td class="py-3 px-4">${promotion.title}</td>
            <td class="py-3 px-4">${promotion.description || '-'}</td>
            <td class="py-3 px-4">${promotion.discountAmount}</td>
            <td class="py-3 px-4">
                <span class="px-2 py-1 rounded-full text-xs ${promotion.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
                    ${promotion.isActive ? 'Active' : 'Inactive'}
                </span>
            </td>
            <td class="py-3 px-4">${createdAt}</td>
            <td class="py-3 px-4">
                <div class="flex space-x-2">
                    <button class="text-blue-500 hover:text-blue-700" onclick="editPromotion(${promotion.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="text-green-500 hover:text-green-700" onclick="toggleStatus(${promotion.id})">
                        <i class="fas ${promotion.isActive ? 'fa-toggle-on' : 'fa-toggle-off'}"></i>
                    </button>
                    <button class="text-red-500 hover:text-red-700" onclick="confirmDelete(${promotion.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        
        promotionsTableBody.appendChild(row);
    });
}

// Filter promotions based on search term
function filterPromotions(searchTerm) {
    if (!searchTerm) {
        renderPromotionsTable(promotions);
        return;
    }
    
    const filtered = promotions.filter(promotion => 
        promotion.couponCode.toLowerCase().includes(searchTerm) ||
        promotion.title.toLowerCase().includes(searchTerm) ||
        (promotion.description && promotion.description.toLowerCase().includes(searchTerm))
    );
    
    renderPromotionsTable(filtered);
}

// Edit promotion
function editPromotion(id) {
    window.location.href = `/admin/promotions/edit?id=${id}`;
}

// Toggle promotion status
function toggleStatus(id) {
    PromotionAPI.togglePromotionStatus(id)
        .then(updatedPromotion => {
            // Update local data
            const index = promotions.findIndex(p => p.id === id);
            if (index !== -1) {
                promotions[index] = updatedPromotion;
            }
            
            // Re-render table
            const searchTerm = searchInput.value.toLowerCase();
            filterPromotions(searchTerm);
            
            // Show notification
            showNotification(`Promotion status ${updatedPromotion.isActive ? 'activated' : 'deactivated'} successfully!`, 'success');
        })
        .catch(error => {
            showNotification(error.message, 'error');
        });
}

// Confirm delete promotion
function confirmDelete(id) {
    if (confirm('Are you sure you want to delete this promotion?')) {
        PromotionAPI.deletePromotion(id)
            .then(() => {
                // Update local data
                promotions = promotions.filter(p => p.id !== id);
                
                // Re-render table
                const searchTerm = searchInput.value.toLowerCase();
                filterPromotions(searchTerm);
                
                // Show notification
                showNotification('Promotion deleted successfully!', 'success');
            })
            .catch(error => {
                showNotification(error.message, 'error');
            });
    }
}

// Notification function
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    
    // Set color based on type
    if (type === 'success') {
        notification.className = 'fixed top-4 right-4 p-4 rounded-md bg-green-500 text-white';
    } else {
        notification.className = 'fixed top-4 right-4 p-4 rounded-md bg-red-500 text-white';
    }
    
    // Show notification
    notification.style.display = 'block';
    
    // Hide after 3 seconds
    setTimeout(() => {
        notification.style.display = 'none';
    }, 3000);
}