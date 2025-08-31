document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const message = document.getElementById('message');

    // Dummy credentials (for example purposes)
    const validUsername = 'user123';
    const validPassword = 'pass123';

    if (username === validUsername && password === validPassword) {
        message.style.color = 'green';
        message.textContent = 'Login successful!';
        // Here you can redirect or perform further actions
    } else {
        message.style.color = 'red';
        message.textContent = 'Invalid username or password.';
    }
});