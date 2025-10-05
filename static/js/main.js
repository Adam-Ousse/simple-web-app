// ===========================
// Mobile Navigation Toggle
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger icon
            const spans = navToggle.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Close menu when clicking a link
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                const spans = navToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }
});

// ===========================
// Scroll Animations
// ===========================
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

function isElementPartiallyInViewport(el) {
    const rect = el.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    const windowWidth = window.innerWidth || document.documentElement.clientWidth;
    
    const vertInView = (rect.top <= windowHeight) && ((rect.top + rect.height) >= 0);
    const horInView = (rect.left <= windowWidth) && ((rect.left + rect.width) >= 0);
    
    return (vertInView && horInView);
}

function handleScrollAnimations() {
    const animatedElements = document.querySelectorAll('.slide-up, .fade-in');
    
    animatedElements.forEach(el => {
        if (isElementPartiallyInViewport(el)) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }
    });
}

// Run on scroll
window.addEventListener('scroll', handleScrollAnimations);

// Run on load
window.addEventListener('load', handleScrollAnimations);

// ===========================
// Parallax Effect for Hero
// ===========================
window.addEventListener('scroll', function() {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrolled = window.pageYOffset;
        const heroLogo = document.querySelector('.hero-logo img');
        if (heroLogo) {
            heroLogo.style.transform = `translateY(${scrolled * 0.5}px) rotate(${scrolled * 0.1}deg)`;
        }
    }
});

// ===========================
// Card Hover Effects
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.card, .fact-card, .feature-item');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });
});

// ===========================
// Smooth Scroll for Anchor Links
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===========================
// Interactive Star Trail Effect
// ===========================
document.addEventListener('mousemove', function(e) {
    if (window.innerWidth > 768) { // Only on desktop
        createStar(e.pageX, e.pageY);
    }
});

function createStar(x, y) {
    // Throttle star creation
    if (Math.random() > 0.97) {
        const star = document.createElement('div');
        star.className = 'cursor-star';
        star.style.left = x + 'px';
        star.style.top = y + 'px';
        star.style.position = 'absolute';
        star.style.width = '4px';
        star.style.height = '4px';
        star.style.borderRadius = '50%';
        
        // Random orange/beige colors
        const colors = ['#FF8C42', '#F4A261', '#F5E6D3', '#E76F51'];
        star.style.background = colors[Math.floor(Math.random() * colors.length)];
        star.style.boxShadow = `0 0 10px ${star.style.background}`;
        
        star.style.pointerEvents = 'none';
        star.style.zIndex = '9999';
        star.style.animation = 'starFade 1.5s ease-out forwards';
        
        document.body.appendChild(star);
        
        setTimeout(() => {
            star.remove();
        }, 1500);
    }
}

// Add star fade animation
const style = document.createElement('style');
style.textContent = `
    @keyframes starFade {
        0% {
            opacity: 1;
            transform: scale(1);
        }
        100% {
            opacity: 0;
            transform: scale(0) translateY(-20px);
        }
    }
`;
document.head.appendChild(style);

// ===========================
// Fun Facts Counter Animation
// ===========================
function animateNumber(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16); // 60fps
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Animate fact numbers when they come into view
const factNumbers = document.querySelectorAll('.fact-number');
const numbersAnimated = new Set();

function animateFactNumbers() {
    factNumbers.forEach((num, index) => {
        if (isElementPartiallyInViewport(num) && !numbersAnimated.has(num)) {
            numbersAnimated.add(num);
            const finalNumber = parseInt(num.textContent);
            num.textContent = '0';
            setTimeout(() => {
                animateNumber(num, 0, finalNumber, 1000);
            }, index * 50);
        }
    });
}

window.addEventListener('scroll', animateFactNumbers);
window.addEventListener('load', animateFactNumbers);

// ===========================
// Add Loading Animation
// ===========================
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// ===========================
// Random Twinkling Stars
// ===========================
function addTwinklingStars() {
    const twinkleStars = document.createElement('div');
    twinkleStars.className = 'twinkle-stars';
    twinkleStars.style.position = 'fixed';
    twinkleStars.style.top = '0';
    twinkleStars.style.left = '0';
    twinkleStars.style.width = '100%';
    twinkleStars.style.height = '100%';
    twinkleStars.style.pointerEvents = 'none';
    twinkleStars.style.zIndex = '1';
    
    // Create random twinkling stars
    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.style.position = 'absolute';
        star.style.width = '2px';
        star.style.height = '2px';
        star.style.borderRadius = '50%';
        star.style.background = 'white';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animation = `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`;
        star.style.animationDelay = Math.random() * 5 + 's';
        twinkleStars.appendChild(star);
    }
    
    document.body.appendChild(twinkleStars);
}

// Add twinkle animation
const twinkleStyle = document.createElement('style');
twinkleStyle.textContent = `
    @keyframes twinkle {
        0%, 100% { opacity: 0.3; transform: scale(1); }
        50% { opacity: 1; transform: scale(1.8); }
    }
`;
document.head.appendChild(twinkleStyle);

// Initialize twinkling stars
addTwinklingStars();

// ===========================
// Smooth Navbar on Scroll
// ===========================
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.padding = '0.5rem 0';
        navbar.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.5)';
    } else {
        navbar.style.padding = '1rem 0';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    }
    
    lastScroll = currentScroll;
});

// ===========================
// Performance Optimization
// ===========================
// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Use debounced scroll handler
const debouncedScrollHandler = debounce(function() {
    handleScrollAnimations();
    animateFactNumbers();
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);
