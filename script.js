// Cookie Banner functionality
function initCookieBanner() {
    const cookieBanner = document.getElementById('cookie-banner');
    const cookieAcceptBtn = document.getElementById('cookie-accept');
    const cookieRejectBtn = document.getElementById('cookie-reject');
    const COOKIE_CONSENT_KEY = 'cookieConsent';
    
    // Check if user has already made a choice
    const userConsent = localStorage.getItem(COOKIE_CONSENT_KEY);
    
    if (!userConsent) {
        // Show banner after a short delay for better UX
        setTimeout(() => {
            cookieBanner.classList.add('show');
        }, 500);
    }
    
    // Accept cookies
    cookieAcceptBtn.addEventListener('click', () => {
        localStorage.setItem(COOKIE_CONSENT_KEY, 'accepted');
        cookieBanner.classList.remove('show');
    });
    
    // Reject cookies
    cookieRejectBtn.addEventListener('click', () => {
        localStorage.setItem(COOKIE_CONSENT_KEY, 'rejected');
        cookieBanner.classList.remove('show');
    });
}

// Initialize cookie banner on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCookieBanner);
} else {
    initCookieBanner();
}

// Custom Cursor effect
const cursorGlow = document.getElementById('cursor-glow');

document.addEventListener('mousemove', (e) => {
    // Only apply on desktop
    if (window.innerWidth > 900) {
        // Debounce or requestAnimationFrame for better perf is ideal, but simple assignment is fine
        requestAnimationFrame(() => {
            cursorGlow.style.left = e.clientX + 'px';
            cursorGlow.style.top = e.clientY + 'px';
        });
    }
});

// Scroll Reveal functionality
function reveal() {
    var reveals = document.querySelectorAll('.reveal');

    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add('active');
        }
    }
}

window.addEventListener('scroll', reveal);
// Trigger once on load
reveal();

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active'); // Para posible animación de las barras
});

// Close mobile menu when a link is clicked
navItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Formspree submission handler (AJAX)
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Check if the placeholder ID is still there
    const actionUrl = contactForm.getAttribute('action');
    if (actionUrl.includes('MAY_BE_REPLACED_ID')) {
        formStatus.textContent = "Oops! El ID de Formspree aún no está configurado. Por favor contacta vía LinkedIn.";
        formStatus.style.color = "#ff4d4d";
        return;
    }

    const formData = new FormData(contactForm);
    
    formStatus.textContent = "Enviando mensaje...";
    formStatus.style.color = "var(--text-muted)";

    try {
        const response = await fetch(actionUrl, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });

        if (response.ok) {
            formStatus.textContent = "¡Mensaje enviado con éxito! Te responderé pronto.";
            formStatus.style.color = "var(--accent-primary)";
            contactForm.reset();
        } else {
            const data = await response.json();
            if (Object.hasOwn(data, 'errors')) {
                formStatus.textContent = data["errors"].map(error => error["message"]).join(", ");
            } else {
                formStatus.textContent = "Hubo un problema al enviar el formulario.";
            }
            formStatus.style.color = "#ff4d4d";
        }
    } catch (error) {
        formStatus.textContent = "Error de red al enviar el formulario.";
        formStatus.style.color = "#ff4d4d";
    }
});
