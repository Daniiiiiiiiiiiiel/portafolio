// ==========================================
// NAVIGATION & SCROLL EFFECTS
// ==========================================

const nav = document.getElementById('nav');
const navLinks = document.querySelectorAll('.nav-link');

// Add scrolled class to nav on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Active Link Highlighting
const sections = document.querySelectorAll('section[id]');
function highlightNav() {
    let scrollY = window.pageYOffset;
    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 150;
        const sectionId = current.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelector('.nav-link[href*=' + sectionId + ']')?.classList.add('active');
        } else {
            document.querySelector('.nav-link[href*=' + sectionId + ']')?.classList.remove('active');
        }
    });
}
window.addEventListener('scroll', highlightNav);

// ==========================================
// TYPING EFFECT
// ==========================================

const heroSubtitle = document.querySelector('.hero-subtitle');
const text = "Desarrollador Web";
let idx = 1;
let isDeleting = false;

function typeText() {
    if (!heroSubtitle) return;

    heroSubtitle.innerText = text.slice(0, idx);

    if (!isDeleting) {
        idx++;
        if (idx > text.length) {
            setTimeout(() => isDeleting = true, 2500);
        }
    } else {
        idx--;
        if (idx === 0) {
            isDeleting = false;
        }
    }

    setTimeout(typeText, isDeleting ? 50 : 150);
}
typeText();

// ==========================================
// INTERSECTION OBSERVER
// ==========================================

const observerOptions = {
    threshold: 0.15,
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-category, .project-card, .education-card, .stat, .section-header').forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.8s var(--ease-out)";
    observer.observe(el);
});

// CSS for reveal
const style = document.createElement('style');
style.textContent = `
    .reveal {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

// ==========================================
// SUBTLE MAGNETIC BUTTONS
// ==========================================

document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        btn.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px)`;
    });

    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0px, 0px)';
    });
});

// ==========================================
// CONTACT FORM - EMAIL FUNCTIONALITY
// ==========================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = contactForm.querySelector('.btn-submit');
        const originalBtnHTML = submitBtn.innerHTML;
        const name = contactForm.querySelector('#name').value.trim();
        const email = contactForm.querySelector('#email').value.trim();
        const message = contactForm.querySelector('#message').value.trim();

        if (!name || !email || !message) return;

        // Show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            <span>Enviando...</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="animation: spin 1s linear infinite;">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
        `;

        try {
            // Send email using EmailJS
            const response = await emailjs.send('default_service', 'template_portfolio', {
                from_name: name,
                from_email: email,
                message: message,
                to_email: 'romero.dev07@gmail.com',
            });

            // Success state
            submitBtn.innerHTML = `
                <span>¡Mensaje Enviado!</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
            `;
            submitBtn.style.background = '#10b981';
            submitBtn.style.boxShadow = '0 0 20px rgba(16, 185, 129, 0.3)';

            contactForm.reset();

            setTimeout(() => {
                submitBtn.innerHTML = originalBtnHTML;
                submitBtn.style.background = '';
                submitBtn.style.boxShadow = '';
                submitBtn.disabled = false;
            }, 3000);

        } catch (error) {
            console.error('EmailJS Error:', error);

            // Fallback: open mailto link
            const subject = encodeURIComponent(`Contacto desde Portafolio - ${name}`);
            const body = encodeURIComponent(`Nombre: ${name}\nEmail: ${email}\n\nMensaje:\n${message}`);
            window.open(`mailto:romero.dev07@gmail.com?subject=${subject}&body=${body}`, '_self');

            submitBtn.innerHTML = `
                <span>Abriendo Email...</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            `;

            setTimeout(() => {
                submitBtn.innerHTML = originalBtnHTML;
                submitBtn.disabled = false;
            }, 3000);
        }
    });
}
// ==========================================
// MOBILE NAVIGATION
// ==========================================

const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            document.body.classList.remove('no-scroll');
        });
    });
}

// ==========================================
// CV MODAL LOGIC
// ==========================================
const cvBtn = document.getElementById('cvBtn');
const cvModal = document.getElementById('cvModal');
const cvClose = document.getElementById('cvClose');

if (cvBtn && cvModal && cvClose) {
    cvBtn.addEventListener('click', (e) => {
        e.preventDefault();
        cvModal.classList.add('open');
        document.body.classList.add('no-scroll');
    });

    const closeModal = () => {
        cvModal.classList.remove('open');
        document.body.classList.remove('no-scroll');
    };

    cvClose.addEventListener('click', closeModal);

    cvModal.addEventListener('click', (e) => {
        if (e.target === cvModal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && cvModal.classList.contains('open')) {
            closeModal();
        }
    });
}
