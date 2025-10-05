// ===========================
// Contact Form Handling
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            // Get form data
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value
            };

            // Show loading state
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const btnText = submitButton.querySelector('.btn-text');
            const btnLoader = submitButton.querySelector('.btn-loader');
            
            btnText.style.display = 'none';
            btnLoader.style.display = 'inline';
            submitButton.disabled = true;

            // Add animation to button
            submitButton.style.transform = 'scale(0.95)';
            
            try {
                // Send data to server
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(formData)
                });

                const result = await response.json();

                // Show success message
                if (result.success) {
                    showMessage(result.message, 'success');
                    contactForm.reset();
                    
                    // Add celebration animation
                    createConfetti();
                } else {
                    showMessage('Something went wrong. Please try again.', 'error');
                }
            } catch (error) {
                console.error('Error:', error);
                showMessage('Network error. Please try again later.', 'error');
            } finally {
                // Reset button state
                btnText.style.display = 'inline';
                btnLoader.style.display = 'none';
                submitButton.disabled = false;
                submitButton.style.transform = 'scale(1)';
            }
        });
    }

    function showMessage(message, type) {
        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;
        formMessage.style.display = 'block';
        
        // Animate message
        formMessage.style.opacity = '0';
        formMessage.style.transform = 'translateY(-10px)';
        
        setTimeout(() => {
            formMessage.style.transition = 'all 0.3s ease';
            formMessage.style.opacity = '1';
            formMessage.style.transform = 'translateY(0)';
        }, 10);

        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.style.opacity = '0';
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 300);
        }, 5000);
    }
});

// ===========================
// Form Input Animations
// ===========================
const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');

formInputs.forEach(input => {
    // Add focus effect
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
        
        // Create ripple effect
        const ripple = document.createElement('div');
        ripple.className = 'input-ripple';
        ripple.style.position = 'absolute';
        ripple.style.bottom = '0';
        ripple.style.left = '0';
        ripple.style.width = '0';
        ripple.style.height = '2px';
        ripple.style.background = 'linear-gradient(90deg, #6366f1, #ec4899)';
        ripple.style.transition = 'width 0.3s ease';
        
        this.parentElement.style.position = 'relative';
        this.parentElement.appendChild(ripple);
        
        setTimeout(() => {
            ripple.style.width = '100%';
        }, 10);
    });

    input.addEventListener('blur', function() {
        this.parentElement.classList.remove('focused');
        
        const ripple = this.parentElement.querySelector('.input-ripple');
        if (ripple) {
            ripple.style.width = '0';
            setTimeout(() => ripple.remove(), 300);
        }
    });

    // Add typing effect with color
    input.addEventListener('input', function() {
        if (this.value.length > 0) {
            this.classList.add('has-content');
            this.style.borderColor = 'rgba(255, 140, 66, 0.3)';
        } else {
            this.classList.remove('has-content');
            this.style.borderColor = '';
        }
    });
});

// ===========================
// Confetti Animation for Success
// ===========================
function createConfetti() {
    const colors = ['#FF8C42', '#F4A261', '#E76F51', '#F5E6D3', '#034078'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.opacity = '1';
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.zIndex = '10000';
        confetti.style.pointerEvents = 'none';
        
        document.body.appendChild(confetti);
        
        // Animate confetti
        const duration = 2000 + Math.random() * 1000;
        const delay = Math.random() * 500;
        
        setTimeout(() => {
            confetti.style.transition = `all ${duration}ms ease-out`;
            confetti.style.top = '120vh';
            confetti.style.left = (parseFloat(confetti.style.left) + (Math.random() - 0.5) * 100) + '%';
            confetti.style.opacity = '0';
            confetti.style.transform = `rotate(${Math.random() * 720}deg)`;
        }, delay);
        
        setTimeout(() => {
            confetti.remove();
        }, duration + delay + 100);
    }
}

// ===========================
// Real-time Validation
// ===========================
const emailInput = document.getElementById('email');
if (emailInput) {
    emailInput.addEventListener('blur', function() {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const formGroup = this.parentElement;
        
        if (this.value && !emailPattern.test(this.value)) {
            formGroup.classList.add('error');
            
            let errorMsg = formGroup.querySelector('.error-message');
            if (!errorMsg) {
                errorMsg = document.createElement('span');
                errorMsg.className = 'error-message';
                errorMsg.style.color = '#f87171';
                errorMsg.style.fontSize = '0.875rem';
                errorMsg.style.marginTop = '0.25rem';
                errorMsg.textContent = 'Please enter a valid email address';
                formGroup.appendChild(errorMsg);
            }
        } else {
            formGroup.classList.remove('error');
            const errorMsg = formGroup.querySelector('.error-message');
            if (errorMsg) errorMsg.remove();
        }
    });
}

// ===========================
// Character Counter for Textarea
// ===========================
const messageTextarea = document.getElementById('message');
if (messageTextarea) {
    const maxLength = 500;
    
    const counter = document.createElement('div');
    counter.className = 'char-counter';
    counter.style.textAlign = 'right';
    counter.style.fontSize = '0.875rem';
    counter.style.color = '#94a3b8';
    counter.style.marginTop = '0.25rem';
    counter.textContent = `0 / ${maxLength}`;
    
    messageTextarea.parentElement.appendChild(counter);
    
    messageTextarea.addEventListener('input', function() {
        const length = this.value.length;
        counter.textContent = `${length} / ${maxLength}`;
        
        if (length > maxLength * 0.9) {
            counter.style.color = '#f59e0b';
        } else if (length >= maxLength) {
            counter.style.color = '#ef4444';
        } else {
            counter.style.color = '#94a3b8';
        }
    });
    
    messageTextarea.setAttribute('maxlength', maxLength);
}

// ===========================
// Floating Label Effect
// ===========================
document.querySelectorAll('.form-group').forEach(group => {
    const input = group.querySelector('input, textarea');
    const label = group.querySelector('label');
    
    if (input && label) {
        input.addEventListener('focus', () => {
            label.style.transform = 'translateY(-5px)';
            label.style.fontSize = '0.875rem';
            label.style.color = '#6366f1';
        });
        
        input.addEventListener('blur', () => {
            if (!input.value) {
                label.style.transform = 'translateY(0)';
                label.style.fontSize = '1rem';
                label.style.color = '#f1f5f9';
            }
        });
    }
});

// ===========================
// Anti-spam: Honeypot Field
// ===========================
const honeypot = document.createElement('input');
honeypot.type = 'text';
honeypot.name = 'website';
honeypot.style.display = 'none';
honeypot.setAttribute('tabindex', '-1');
honeypot.setAttribute('autocomplete', 'off');

const form = document.getElementById('contactForm');
if (form) {
    form.appendChild(honeypot);
}
