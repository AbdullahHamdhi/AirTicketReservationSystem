document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const profileData = document.getElementById('profileData');
    const notLoggedIn = document.getElementById('notLoggedIn');
    const loading = document.getElementById('loading');
    const viewMode = document.getElementById('viewMode');
    const editMode = document.getElementById('editMode');
    
    // Display elements
    const nameDisplay = document.getElementById('nameDisplay');
    const emailDisplay = document.getElementById('emailDisplay');
    const contactNumberDisplay = document.getElementById('contactNumberDisplay');
    const countryDisplay = document.getElementById('countryDisplay');
    const genderDisplay = document.getElementById('genderDisplay');
    
    // Form elements
    const updateProfileForm = document.getElementById('updateProfileForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const contactNumberInput = document.getElementById('contactNumber');
    const countryInput = document.getElementById('country');
    const genderInput = document.getElementById('gender');
    
    // Buttons
    const logoutBtn = document.getElementById('logoutBtn');
    const editProfileBtn = document.getElementById('editProfileBtn');
    const deleteAccountBtn = document.getElementById('deleteAccountBtn');
    const cancelEditBtn = document.getElementById('cancelEditBtn');
    
    // Error elements
    const nameError = document.getElementById('nameError');
    const contactNumberError = document.getElementById('contactNumberError');
    const countryError = document.getElementById('countryError');
    const genderError = document.getElementById('genderError');
    
    // Check if user is logged in
    const userId = localStorage.getItem('userId');
    if (!userId) {
        loading.classList.add('hidden');
        profileData.classList.add('hidden');
        notLoggedIn.classList.remove('hidden');
        return;
    }
    
    // User is logged in, fetch profile data
    loading.classList.remove('hidden');
    fetchProfileData();
    
    // Event Listeners
    logoutBtn.addEventListener('click', handleLogout);
    editProfileBtn.addEventListener('click', switchToEditMode);
    deleteAccountBtn.addEventListener('click', handleDeleteAccount);
    cancelEditBtn.addEventListener('click', switchToViewMode);
    updateProfileForm.addEventListener('submit', handleUpdateProfile);
    
    // Functions
    function fetchProfileData() {
        fetch(`/api/passengers/${userId}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to fetch profile data');
                }
                return response.json();
            })
            .then(data => {
                populateProfileData(data);
                loading.classList.add('hidden');
                profileData.classList.remove('hidden');
                viewMode.classList.remove('hidden');
            })
            .catch(error => {
                console.error('Error fetching profile data:', error);
                showNotification('Failed to load profile data. Please try again.', 'error');
                loading.classList.add('hidden');
                // If there's an error fetching profile data, assume user is not properly logged in
                localStorage.removeItem('userId');
                localStorage.removeItem('userEmail');
                localStorage.removeItem('userName');
                notLoggedIn.classList.remove('hidden');
            });
    }
    
    function populateProfileData(data) {
        // Populate view mode
        nameDisplay.textContent = data.name || 'Not provided';
        emailDisplay.textContent = data.email || 'Not provided';
        contactNumberDisplay.textContent = data.contactNumber || 'Not provided';
        countryDisplay.textContent = data.country || 'Not provided';
        genderDisplay.textContent = data.gender || 'Not provided';
        
        // Populate edit mode
        nameInput.value = data.name || '';
        emailInput.value = data.email || '';
        contactNumberInput.value = data.contactNumber || '';
        countryInput.value = data.country || '';
        genderInput.value = data.gender || '';
    }
    
    function switchToEditMode() {
        viewMode.classList.add('hidden');
        editMode.classList.remove('hidden');
    }
    
    function switchToViewMode() {
        editMode.classList.add('hidden');
        viewMode.classList.remove('hidden');
        // Reset form validation errors
        resetFormErrors();
    }
    
    function resetFormErrors() {
        nameError.classList.add('hidden');
        contactNumberError.classList.add('hidden');
        countryError.classList.add('hidden');
        genderError.classList.add('hidden');
    }
    
    function handleUpdateProfile(event) {
        event.preventDefault();
        
        // Reset previous errors
        resetFormErrors();
        
        // Validate form
        let isValid = true;
        
        if (!nameInput.value.trim()) {
            nameError.textContent = 'Name is required';
            nameError.classList.remove('hidden');
            isValid = false;
        }
        
        if (!contactNumberInput.value.trim()) {
            contactNumberError.textContent = 'Contact number is required';
            contactNumberError.classList.remove('hidden');
            isValid = false;
        }
        
        if (!isValid) {
            return;
        }
        
        // Prepare data for update
        const updateData = {
            name: nameInput.value.trim(),
            email: emailInput.value.trim(), // Email won't change but include it in the request
            contactNumber: contactNumberInput.value.trim(),
            country: countryInput.value.trim(),
            gender: genderInput.value
        };
        
        // Show loading state
        const submitBtn = updateProfileForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner spinner mr-2"></i>Updating...';
        submitBtn.disabled = true;
        
        // Send update request
        fetch(`/api/passengers/${userId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updateData)
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to update profile');
            }
            return response.json();
        })
        .then(data => {
            // Update local storage with new name if changed
            if (data.name !== localStorage.getItem('userName')) {
                localStorage.setItem('userName', data.name);
            }
            
            // Update displayed data
            populateProfileData(data);
            
            // Switch back to view mode
            switchToViewMode();
            
            // Show success notification
            showNotification('Profile updated successfully!', 'success');
        })
        .catch(error => {
            console.error('Error updating profile:', error);
            showNotification('Failed to update profile. Please try again.', 'error');
        })
        .finally(() => {
            // Reset button state
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
        });
    }
    
    function handleDeleteAccount() {
        if (!confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
            return;
        }
        
        // Show loading state
        deleteAccountBtn.innerHTML = '<i class="fas fa-spinner spinner mr-2"></i>Deleting...';
        deleteAccountBtn.disabled = true;
        
        fetch(`/api/passengers/${userId}`, {
            method: 'DELETE'
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to delete account');
            }
            
            // Clear local storage
            localStorage.removeItem('userId');
            localStorage.removeItem('userEmail');
            localStorage.removeItem('userName');
            
            // Show success notification
            showNotification('Account deleted successfully!', 'success');
            
            // Redirect to home page after a short delay
            setTimeout(() => {
                window.location.href = '/';
            }, 2000);
        })
        .catch(error => {
            console.error('Error deleting account:', error);
            showNotification('Failed to delete account. Please try again.', 'error');
            
            // Reset button state
            deleteAccountBtn.innerHTML = '<i class="fas fa-trash-alt mr-2"></i>Delete Account';
            deleteAccountBtn.disabled = false;
        });
    }
    
    function handleLogout() {
        // Clear local storage
        localStorage.removeItem('userId');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userName');
        
        // Show success notification
        showNotification('Logged out successfully!', 'success');
        
        // Redirect to home page after a short delay
        setTimeout(() => {
            window.location.href = '/';
        }, 1500);
    }
    
    function showNotification(message, type) {
        const notification = document.getElementById('notification');
        const notificationMessage = document.getElementById('notification-message');
        
        // Set message
        notificationMessage.textContent = message;
        
        // Set appropriate background color based on type
        notification.className = 'notification';
        if (type === 'error') {
            notification.classList.add('bg-red-500');
        } else if (type === 'success') {
            notification.classList.add('bg-green-500');
        } else if (type === 'warning') {
            notification.classList.add('bg-yellow-500');
        } else {
            notification.classList.add('bg-blue-500');
        }
        
        // Show notification
        notification.classList.remove('hidden');
        notification.classList.add('show');
        
        // Hide notification after 3 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.classList.add('hidden');
            }, 300);
        }, 3000);
    }
});