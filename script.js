// Shared by all pages: the particles and the login and register forms.

// ---------- Particles ----------

const particleCount = 20;
const particleColors = ['#ff003c', '#00a2ff', '#ffcc00', '#ffffff'];

function createParticle() {
    const size = Math.random() * 3 + 1;
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.backgroundColor = particleColors[Math.floor(Math.random() * particleColors.length)];
    particle.style.animationDelay = `${Math.random() * 5}s`;

    // Each one floats up once, then goes away so it doesn't keep the computer busy.
    particle.addEventListener('animationend', () => particle.remove());
    return particle;
}

const particles = document.getElementById('particles');
const wantsLessMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (particles && !wantsLessMotion) {
    for (let i = 0; i < particleCount; i++) {
        particles.append(createParticle());
    }
}

// ---------- Login and register ----------

function validatePasswords() {
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    const errorMessage = document.getElementById('error-message');

    if (password !== confirmPassword) {
        errorMessage.style.display = 'block';
        return false;
    }
    errorMessage.style.display = 'none';
    return true;
}

// Only a demo: it checks if the username and password are both "1".
function fakeLogin(event) {
    event.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === '1' && password === '1') {
        setTimeout(() => {
            window.location.href = './index.html';
        }, 1000);
        return true;
    }
    alert('Invalid username or password.');
    return false;
}
