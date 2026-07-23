// ==========================================
// INIT — remove loading class so hero is visible
// ==========================================
document.body.classList.remove('loading');

// ==========================================
// NAVIGATION & SCROLL EFFECTS
// ==========================================

const nav = document.getElementById('nav');
const navLinks = document.querySelectorAll('.nav-link');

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

const heroRoleEl = document.getElementById('heroRole');
const roles = ['Desarrollador Web', 'Diseñador Digital', 'Fundador de RomCode'];
let roleIdx = 0;
let charIdx = 0;
let deleting = false;

function typeLoop() {
    if (!heroRoleEl) return;
    const current = roles[roleIdx];
    const text = deleting ? current.slice(0, charIdx - 1) : current.slice(0, charIdx + 1);

    heroRoleEl.innerHTML = text + '<span class="cursor"></span>';

    if (!deleting) {
        charIdx++;
        if (charIdx === current.length) {
            deleting = true;
            setTimeout(typeLoop, 2200);
            return;
        }
    } else {
        charIdx--;
        if (charIdx === 0) {
            deleting = false;
            roleIdx = (roleIdx + 1) % roles.length;
        }
    }
    setTimeout(typeLoop, deleting ? 40 : 75);
}

setTimeout(typeLoop, 800);

// ==========================================
// INTERSECTION OBSERVER — scroll reveals
// ==========================================

const observerOptions = { threshold: 0.1 };

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal-on-scroll').forEach(el => {
    observer.observe(el);
});

// ==========================================
// MAGNETIC BUTTONS
// ==========================================

document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px) translateY(-2px)`;
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
    });
});

// ==========================================
// CONTACT FORM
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

        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>Enviando...</span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="animation:spin 1s linear infinite"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>`;

        try {
            await emailjs.send('default_service', 'template_portfolio', {
                from_name: name,
                from_email: email,
                message: message,
                to_email: 'romero.dev07@gmail.com',
            });

            submitBtn.innerHTML = `<span>¡Mensaje Enviado!</span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>`;
            submitBtn.style.background = '#10b981';
            submitBtn.style.boxShadow = '0 0 20px rgba(16,185,129,0.3)';
            contactForm.reset();

            setTimeout(() => {
                submitBtn.innerHTML = originalBtnHTML;
                submitBtn.style.background = '';
                submitBtn.style.boxShadow = '';
                submitBtn.disabled = false;
            }, 3000);

        } catch (error) {
            const subject = encodeURIComponent(`Contacto Portafolio - ${name}`);
            const body = encodeURIComponent(`Nombre: ${name}\nEmail: ${email}\n\nMensaje:\n${message}`);
            window.open(`mailto:romero.dev07@gmail.com?subject=${subject}&body=${body}`, '_self');

            submitBtn.innerHTML = `<span>Abriendo Email...</span>`;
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
        navMenu.classList.toggle('open');
        navToggle.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            navToggle.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// ==========================================
// CV MODAL
// ==========================================

const cvBtn = document.getElementById('cvBtn');
const cvModal = document.getElementById('cvModal');
const cvClose = document.getElementById('cvClose');

if (cvBtn && cvModal && cvClose) {
    cvBtn.addEventListener('click', (e) => {
        e.preventDefault();
        cvModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    const closeModal = () => {
        cvModal.classList.remove('active');
        document.body.style.overflow = '';
    };

    cvClose.addEventListener('click', closeModal);
    cvModal.addEventListener('click', (e) => { if (e.target === cvModal) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
}

// ==========================================
// CERTIFICATE MODAL
// ==========================================
const certModal = document.getElementById('certModal');
const certClose = document.getElementById('certClose');
const certModalImg = document.getElementById('certModalImg');
const certModalDownload = document.getElementById('certModalDownload');

if (certModal && certClose && certModalImg && certModalDownload) {
    const openCertModal = (certSrc, certName) => {
        certModalImg.src = certSrc;
        certModalImg.alt = `Certificado ${certName}`;
        certModalDownload.href = certSrc;
        certModalDownload.download = certSrc.split('/').pop();
        certModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeCertModal = () => {
        certModal.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(() => {
            certModalImg.src = '';
        }, 300);
    };

    document.querySelectorAll('.course-cert-card').forEach(card => {
        const handler = () => {
            const certSrc = card.getAttribute('data-cert');
            const certName = card.querySelector('.course-cert-title')?.textContent || 'Cisco';
            if (certSrc) {
                openCertModal(certSrc, certName);
            }
        };

        card.addEventListener('click', handler);
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handler();
            }
        });
    });

    certClose.addEventListener('click', closeCertModal);
    certModal.addEventListener('click', (e) => { if (e.target === certModal) closeCertModal(); });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && certModal.classList.contains('active')) {
            closeCertModal();
        }
    });
}

