/**
 * Admin Login JavaScript
 */

const adminLoginForm = document.getElementById('adminLoginForm');

if (adminLoginForm) {
    adminLoginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        try {
            const response = await fetch('/api/admins/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: email,
                    password: password
                })
            });
            
            if (!response.ok) {
                throw new Error('Login failed');
            }
            
            const data = await response.json();
            
            // Store admin data in localStorage
            localStorage.setItem('adminId', data.id);
            localStorage.setItem('adminName', data.name);
            localStorage.setItem('adminEmail', data.email);
            
            // Show success notification
            showNotification('Login successful', 'success');
            
            // Redirect to admin dashboard
            setTimeout(() => {
                window.location.href = '/admin-dashboard';
            }, 1000);
            
        } catch (error) {
            console.error('Error:', error);
            showNotification('Invalid email or password', 'error');
        }
    });
}

// Notification function
function showNotification(message, type) {
    const notification = document.getElementById('notification');
    if (notification) {
        notification.textContent = message;
        notification.className = `notification ${type}`;
        notification.style.display = 'block';
        
        setTimeout(() => {
            notification.style.display = 'none';
        }, 3000);
    }
}