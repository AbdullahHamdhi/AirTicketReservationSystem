/**
 * Admin Management JavaScript
 * Handles API requests and UI interactions for admin management
 */

const AdminAPI = {
    // Fetch all admins
    getAllAdmins: async function() {
        try {
            const response = await fetch('/api/admins');
            if (!response.ok) {
                throw new Error('Failed to fetch admins');
            }
            return await response.json();
        } catch (error) {
            console.error('Error fetching admins:', error);
            showNotification('error', 'Failed to load admins. Please try again.');
            return [];
        }
    },
    
    // Get admin by ID
    getAdminById: async function(id) {
        try {
            const response = await fetch(`/api/admins/${id}`);
            if (!response.ok) {
                throw new Error('Failed to fetch admin details');
            }
            return await response.json();
        } catch (error) {
            console.error('Error fetching admin details:', error);
            showNotification('error', 'Failed to load admin details. Please try again.');
            return null;
        }
    },
    
    // Create a new admin
    createAdmin: async function(adminData) {
        try {
            const response = await fetch('/api/admins', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(adminData)
            });
            
            if (!response.ok) {
                throw new Error('Failed to create admin');
            }
            
            return await response.json();
        } catch (error) {
            console.error('Error creating admin:', error);
            showNotification('error', 'Failed to create admin. Please try again.');
            return null;
        }
    },
    
    // Update an admin
    updateAdmin: async function(id, adminData) {
        try {
            const response = await fetch(`/api/admins/${id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(adminData)
            });
            
            if (!response.ok) {
                throw new Error('Failed to update admin');
            }
            
            return await response.json();
        } catch (error) {
            console.error('Error updating admin:', error);
            showNotification('error', 'Failed to update admin. Please try again.');
            return null;
        }
    },
    
    // Delete an admin
    deleteAdmin: async function(id) {
        try {
            const response = await fetch(`/api/admins/${id}`, {
                method: 'DELETE'
            });
            
            if (!response.ok) {
                throw new Error('Failed to delete admin');
            }
            
            return true;
        } catch (error) {
            console.error('Error deleting admin:', error);
            showNotification('error', 'Failed to delete admin. Please try again.');
            return false;
        }
    }
};

// DOM Elements
let adminData = [];
let filteredData = [];
let isEditMode = false;

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const adminId = localStorage.getItem('adminId');
    if (!adminId) {
        window.location.href = '/admin-login';
        return;
    }
    
    // Load admins
    loadAdmins();
    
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
    
    // Setup create admin button
    document.getElementById('createAdminBtn').addEventListener('click', openCreateModal);
    
    // Setup modal close buttons
    document.getElementById('closeModalBtn').addEventListener('click', closeModal);
    document.getElementById('cancelBtn').addEventListener('click', closeModal);
    
    // Setup form submission
    document.getElementById('adminForm').addEventListener('submit', handleFormSubmit);
});

// Load all admins
async function loadAdmins() {
    const tableBody = document.getElementById('adminTableBody');
    tableBody.innerHTML = '<tr><td colspan="4" class="text-center py-4">Loading admins...</td></tr>';
    
    adminData = await AdminAPI.getAllAdmins();
    filteredData = [...adminData];
    renderAdminTable(filteredData);
}

// Render the admin table
function renderAdminTable(admins) {
    const tableBody = document.getElementById('adminTableBody');
    tableBody.innerHTML = '';
    
    if (admins.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="4" class="text-center py-4">No admins found</td></tr>';
        return;
    }
    
    admins.forEach(admin => {
        const row = document.createElement('tr');
        row.className = 'border-b hover:bg-gray-50 dark:hover:bg-gray-800';
        
        row.innerHTML = `
            <td class="px-4 py-3">${admin.id}</td>
            <td class="px-4 py-3">${admin.username}</td>
            <td class="px-4 py-3">
                <span class="px-2 py-1 rounded-full text-xs ${admin.activeStatus ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
                    ${admin.activeStatus ? 'Active' : 'Inactive'}
                </span>
            </td>
            <td class="px-4 py-3 flex gap-2">
                <button onclick="openEditModal(${admin.id})" class="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button onclick="confirmDelete(${admin.id})" class="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300">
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
        filteredData = [...adminData];
    } else {
        filteredData = adminData.filter(admin => {
            return (
                admin.username.toLowerCase().includes(searchTerm) ||
                admin.id.toString().includes(searchTerm)
            );
        });
    }
    
    renderAdminTable(filteredData);
}

// Open create admin modal
function openCreateModal() {
    isEditMode = false;
    document.getElementById('modalTitle').textContent = 'Create Admin';
    document.getElementById('adminForm').reset();
    document.getElementById('adminId').value = '';
    document.getElementById('activeStatus').checked = true;
    document.getElementById('password').required = true;
    document.getElementById('adminModal').classList.remove('hidden');
}

// Open edit admin modal
async function openEditModal(id) {
    isEditMode = true;
    document.getElementById('modalTitle').textContent = 'Edit Admin';
    document.getElementById('adminForm').reset();
    document.getElementById('adminId').value = id;
    document.getElementById('password').required = false;
    
    // Fetch admin details
    const admin = await AdminAPI.getAdminById(id);
    if (admin) {
        document.getElementById('username').value = admin.username;
        document.getElementById('activeStatus').checked = admin.activeStatus;
        document.getElementById('adminModal').classList.remove('hidden');
    }
}

// Close modal
function closeModal() {
    document.getElementById('adminModal').classList.add('hidden');
}

// Handle form submission
async function handleFormSubmit(e) {
    e.preventDefault();
    
    const id = document.getElementById('adminId').value;
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const activeStatus = document.getElementById('activeStatus').checked;
    
    const adminData = {
        username,
        activeStatus
    };
    
    if (password) {
        adminData.password = password;
    }
    
    let result;
    if (isEditMode) {
        result = await AdminAPI.updateAdmin(id, adminData);
    } else {
        result = await AdminAPI.createAdmin(adminData);
    }
    
    if (result) {
        showNotification('success', `Admin ${isEditMode ? 'updated' : 'created'} successfully`);
        closeModal();
        loadAdmins();
    }
}

// Confirm delete dialog
function confirmDelete(id) {
    if (confirm('Are you sure you want to delete this admin?')) {
        deleteAdmin(id);
    }
}

// Delete admin
async function deleteAdmin(id) {
    const success = await AdminAPI.deleteAdmin(id);
    
    if (success) {
        showNotification('success', 'Admin deleted successfully');
        // Remove from local data
        adminData = adminData.filter(admin => admin.id !== id);
        filteredData = filteredData.filter(admin => admin.id !== id);
        renderAdminTable(filteredData);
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