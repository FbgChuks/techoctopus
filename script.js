// Sticky header state
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 24);
}, { passive: true });

// Accessible mobile menu toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const primaryNav = document.getElementById('primaryNav');

if (mobileMenuBtn && primaryNav) {
    mobileMenuBtn.addEventListener('click', () => {
        const isOpen = primaryNav.classList.toggle('is-open');
        mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
        mobileMenuBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    });

    primaryNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            primaryNav.classList.remove('is-open');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
            mobileMenuBtn.setAttribute('aria-label', 'Open navigation menu');
        });
    });
}

// Wayfinding: mark active section in primary navigation
const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
                if (link.getAttribute('href') === id) {
                    link.setAttribute('aria-current', 'page');
                } else {
                    link.removeAttribute('aria-current');
                }
            });
        });
    },
    { rootMargin: '-30% 0px -60% 0px' }
);

sections.forEach((section) => observer.observe(section));

// Contact form validation & submission feedback
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const submitBtn = document.getElementById('submitBtn');
const formStatus = document.getElementById('formStatus');

function validateField(input, errorId, message) {
    const errorEl = document.getElementById(errorId);
    const value = input.value.trim();
    const isEmail = input.type === 'email';
    const valid = value.length > 0 && (!isEmail || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value));

    input.setAttribute('aria-invalid', String(!valid));
    errorEl.textContent = valid ? '' : message;
    return valid;
}

nameInput.addEventListener('blur', () => {
    validateField(nameInput, 'nameError', 'Enter your name so we know who we are speaking with.');
});

emailInput.addEventListener('blur', () => {
    validateField(emailInput, 'emailError', 'Enter a valid email address (for example, name@company.com).');
});

messageInput.addEventListener('blur', () => {
    validateField(messageInput, 'messageError', 'Briefly describe your website or application goals.');
});

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const isNameValid = validateField(nameInput, 'nameError', 'Enter your name so we know who we are speaking with.');
    const isEmailValid = validateField(emailInput, 'emailError', 'Enter a valid email address (for example, name@company.com).');
    const isMessageValid = validateField(messageInput, 'messageError', 'Briefly describe your website or application goals.');

    if (!isNameValid || !isEmailValid || !isMessageValid) {
        const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
    }

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    submitBtn.disabled = true;
    submitBtn.textContent = 'Opening email client…';

    const subject = encodeURIComponent(`Project inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nProject summary:\n${message}`);
    window.location.href = `mailto:cogbonna9991@gmail.com?subject=${subject}&body=${body}`;

    setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send project inquiry';
        formStatus.textContent = 'Your email draft has been opened. You can also message us directly on WhatsApp.';
        contactForm.reset();
    }, 600);
});
