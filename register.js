function register() {
    console.log('Register function called');
    
    // Get input values
    const fullname = document.getElementById('register-fullname').value.trim();
    const email = document.getElementById('register-email').value.trim();
    const username = document.getElementById('register-username').value.trim();
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-confirmPassword').value;

    console.log('Form values:', { fullname, email, username, password: '***', confirmPassword: '***' });

    // Validate all fields are filled
    if (!fullname || !email || !username || !password || !confirmPassword) {
        alert('Please fill in all fields');
        console.log('Validation failed: Empty fields');
        return false;
    }

    // Validate full name (at least 2 characters)
    if (fullname.length < 2) {
        alert('Full name must be at least 2 characters');
        return false;
    }

    // Email validation
    if (!validateEmail(email)) {
        alert('Please enter a valid email address');
        return false;
    }

    // Username validation (at least 4 characters)
    if (username.length < 4) {
        alert('Username must be at least 4 characters');
        return false;
    }

    // Password validation (at least 6 characters)
    if (password.length < 6) {
        alert('Password must be at least 6 characters');
        return false;
    }

    // Confirm password validation
    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        console.log('Validation failed: Passwords do not match');
        return false;
    }

    console.log('All validations passed!');
    
    // If all validations pass
    alert('Registration successful! Welcome ' + fullname);
    
    // Store user data (in real app, send to server)
    const userData = {
        fullname: fullname,
        email: email,
        username: username,
        password: password
    };
    
    localStorage.setItem('user', JSON.stringify(userData));
    console.log('User data stored:', userData);

    localStorage.setItem('user', JSON.stringify(userData));
    console.log('User data stored:', userData);

    // Clear form fields
    document.getElementById('register-fullname').value = '';
    document.getElementById('register-email').value = '';
    document.getElementById('register-username').value = '';
    document.getElementById('register-password').value = '';
    document.getElementById('register-confirmPassword').value = '';

    console.log('Form cleared, switching to login tab');
    
    // Switch to login tab
    if (typeof switchTab === 'function') {
        switchTab('login');
        console.log('Switched to login tab');
    } else {
        console.error('switchTab function not found');
    }
    
    return false;
}

// Email validation function
function validateEmail(email) {
    // Regular expression for email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Real-time email validation feedback
document.addEventListener('DOMContentLoaded', function() {
    const emailInput = document.getElementById('register-email');
    const passwordInput = document.getElementById('register-password');
    const confirmPasswordInput = document.getElementById('register-confirmPassword');
    
    if (emailInput) {
        emailInput.addEventListener('input', function() {
            const email = this.value.trim();
            const emailError = document.getElementById('emailError');
            
            if (email && !validateEmail(email)) {
                this.style.borderColor = '#e74c3c';
                emailError.style.display = 'block';
            } else {
                this.style.borderColor = '#e0e0e0';
                emailError.style.display = 'none';
            }
        });
    }
    
    if (confirmPasswordInput) {
        confirmPasswordInput.addEventListener('input', function() {
            const password = passwordInput ? passwordInput.value : '';
            const confirmPassword = this.value;
            const passwordError = document.getElementById('passwordError');
            
            if (confirmPassword && password !== confirmPassword) {
                this.style.borderColor = '#e74c3c';
                passwordError.style.display = 'block';
            } else {
                this.style.borderColor = '#e0e0e0';
                passwordError.style.display = 'none';
            }
        });
    }
});
