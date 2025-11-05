const passwordInput = document.querySelector("#password_data");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const meterSections = document.querySelectorAll('.meter-section');
const strengthText = document.querySelector('.strength-text span');
const requirements = {
    length: document.querySelector('#length'),
    uppercase: document.querySelector('#uppercase'),
    lowercase: document.querySelector('#lowercase'),
    number: document.querySelector('#number'),
    special: document.querySelector('#special')
};

function validatePassword(password) {
    const checks = {
        length: password.length >= 8,
        uppercase: /[A-Z]/.test(password),
        lowercase: /[a-z]/.test(password),
        number: /[0-9]/.test(password),
        special: /[^A-Za-z0-9]/.test(password)
    };

    // Update requirement list items
    Object.keys(checks).forEach(check => {
        if (checks[check]) {
            requirements[check].classList.add('valid');
        } else {
            requirements[check].classList.remove('valid');
        }
    });

    // Calculate strength
    const strength = Object.values(checks).filter(Boolean).length;
    
    // Update strength meter
    meterSections.forEach((section, index) => {
        if (index < strength) {
            section.style.background = [
                '#ff4757',
                '#ffa502',
                '#2ed573'
            ][Math.floor(strength/2)];
        } else {
            section.style.background = 'rgba(255,255,255,0.2)';
        }
    });

    // Update strength text
    strengthText.textContent = [
        'Weak',
        'Fair',
        'Good',
        'Strong',
        'Very Strong'
    ][strength - 1] || 'Very Weak';

    return strength >= 4;
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validateName(name) {
    return name.length >= 2 && /^[a-zA-Z\s]*$/.test(name);
}

passwordInput.addEventListener('input', () => {
    validatePassword(passwordInput.value);
});

nameInput.addEventListener('input', () => {
    const isValid = validateName(nameInput.value);
    nameInput.classList.toggle('error', !isValid);
});

emailInput.addEventListener('input', () => {
    const isValid = validateEmail(emailInput.value);
    emailInput.classList.toggle('error', !isValid);
});

document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = nameInput.value;
    const email = emailInput.value;
    const password = passwordInput.value;
    const messageDiv = document.getElementById('message');
    
    // Validate all fields
    const isNameValid = validateName(name);
    const isEmailValid = validateEmail(email);
    const isPasswordValid = validatePassword(password);

    if (!isNameValid) {
        messageDiv.textContent = 'Please enter a valid name (letters and spaces only)';
        messageDiv.style.color = 'red';
        return;
    }

    if (!isEmailValid) {
        messageDiv.textContent = 'Please enter a valid email address';
        messageDiv.style.color = 'red';
        return;
    }

    if (!isPasswordValid) {
        messageDiv.textContent = 'Please ensure your password meets all requirements';
        messageDiv.style.color = 'red';
        return;
    }

    messageDiv.textContent = 'Registering...';
    messageDiv.style.color = 'blue';
    
    try {
        const result = await bloodBuddyAPI.register({
            name: name,
            email: email,
            password: password
        });
        
        if (result.success) {
            messageDiv.textContent = 'Registration successful! Redirecting to donation form...';
            messageDiv.style.color = 'green';
            setTimeout(() => {
                window.location.href = 'donation-form.html';
            }, 1500);
        } else {
            messageDiv.textContent = result.message || 'Registration failed';
            messageDiv.style.color = 'red';
        }
    } catch (error) {
        messageDiv.textContent = error.message || 'An error occurred. Please try again.';
        messageDiv.style.color = 'red';
        console.error('Registration error:', error);
    }
});