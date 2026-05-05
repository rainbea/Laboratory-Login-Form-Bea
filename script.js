function handleLogin(event) {
    event.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;

    document.getElementById('usernameError').style.display = 'none';
    document.getElementById('passwordError').style.display = 'none';
    document.getElementById('successMessage').style.display = 'none';

    let isValid = true;

    if (username === '') {
        document.getElementById('usernameError').textContent = 'Username is required.';
        document.getElementById('usernameError').style.display = 'block';
        isValid = false;
    } else if (!username.includes('@')) {
        document.getElementById('usernameError').textContent = 'Username must contain an "@" symbol.';
        document.getElementById('usernameError').style.display = 'block';
        isValid = false;
    }

    if (password === '') {
        document.getElementById('passwordError').textContent = 'Password is required.';
        document.getElementById('passwordError').style.display = 'block';
        isValid = false;
    } else if (password.length < 6) {
        document.getElementById('passwordError').textContent = 'Password must be at least 6 characters.';
        document.getElementById('passwordError').style.display = 'block';
        isValid = false;
    }

    if (isValid) {
        console.log('Validation successful for:', username);
        document.getElementById('successMessage').style.display = 'block';
        document.getElementById('loginForm').reset();
    }
}