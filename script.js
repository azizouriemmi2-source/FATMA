// script.js
let lastSeconds = -1;

function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    const day = now.toLocaleDateString(undefined, { weekday: 'long' });
    const month = now.toLocaleDateString(undefined, { month: 'long' });
    const year = now.getFullYear();
    const date = `${day}, ${month} ${year}`;

    // Add leading zeros
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    // Update HTML elements with animation
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');
    
    // Only animate if the value changed
    if (hoursElement.innerText !== hours) {
        animateNumber(hoursElement, hours);
    }
    if (minutesElement.innerText !== minutes) {
        animateNumber(minutesElement, minutes);
    }
    
    // Always animate seconds for smooth ticking
    animateNumber(secondsElement, seconds);
    
    // Update date
    document.getElementById('date').innerText = date;
    
    lastSeconds = seconds;
}

function animateNumber(element, newValue) {
    element.style.transform = 'rotateX(90deg)';
    element.style.opacity = '0';
    
    setTimeout(() => {
        element.innerText = newValue;
        element.style.transform = 'rotateX(0deg)';
        element.style.opacity = '1';
    }, 150);
}

// Create floating particles
function createParticles() {
    const container = document.querySelector('.container');
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random size between 2px and 6px
        const size = Math.random() * 4 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Random position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // Random animation delay
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
        
        container.appendChild(particle);
    }
}

// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const toggleIcon = document.querySelector('.toggle-icon');

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    // Update toggle icon
    if (body.classList.contains('dark-mode')) {
        toggleIcon.textContent = '☀️';
    } else {
        toggleIcon.textContent = '🌙';
    }
});

// Initialize
updateClock();
createParticles();

// Update clock every second
setInterval(updateClock, 1000);