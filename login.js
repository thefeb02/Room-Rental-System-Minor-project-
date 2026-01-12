function login() {
    console.log('Login function called');
    
    // Get input values
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;

    console.log('Login attempt with username:', username);

    // Validate all fields are filled
    if (!username || !password) {
        alert('Please fill in all fields');
        console.log('Validation failed: Empty fields');
        return false;
    }

    // Get stored user data from registration
    const storedUser = localStorage.getItem('user');
    console.log('Stored user data:', storedUser);

    // Check if user exists
    if (!storedUser) {
        alert('No user registered. Please register first.');
        console.log('No user found in localStorage');
        return false;
    }

    // Parse stored user data
    const user = JSON.parse(storedUser);
    console.log('Parsed user:', { username: user.username, email: user.email });

    // Validate username and password
    if (username === user.username && password === user.password) {
        alert('Login successful! Welcome ' + user.fullname);
        console.log('Login successful for user:', user.fullname);
        
        // Store login session
        localStorage.setItem('loggedInUser', JSON.stringify({
            fullname: user.fullname,
            username: user.username,
            email: user.email,
            loginTime: new Date().toISOString()
        }));

        // Redirect to home page
        window.location.href = 'index.html';
    } else {
        alert('Invalid username or password');
        console.log('Login failed: username or password mismatch');
        console.log('Expected username:', user.username);
        console.log('Provided username:', username);
        return false;
    }
    
    return false;
}
