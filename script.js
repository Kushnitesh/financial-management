/* ===== FINANCEMASTER — Interactivity ===== */

document.addEventListener('DOMContentLoaded', () => {
    // KaTeX auto-render
    if (typeof renderMathInElement !== 'undefined') {
        renderMathInElement(document.body, {
            delimiters: [
                { left: '$$', right: '$$', display: true },
                { left: '$', right: '$', display: false },
                { left: '\\[', right: '\\]', display: true },
                { left: '\\(', right: '\\)', display: false }
            ],
            throwOnError: false
        });
    }
    highlightActiveNav();
    initScrollAnimations();
});

/* Mobile Menu */
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    if (menu) menu.classList.toggle('active');
}

/* Module Collapse / Expand */
function toggleModule(contentId) {
    const content = document.getElementById(contentId);
    if (!content) return;
    const header = content.previousElementSibling;
    const icon = header ? header.querySelector('.toggle-icon') : null;
    content.classList.toggle('collapsed');
    if (icon) icon.textContent = content.classList.contains('collapsed') ? '▶' : '▼';
}

/* MCQ Option Selection */
function selectOption(element) {
    const card = element.closest('.mcq-card');
    if (!card || card.classList.contains('answered')) return;

    card.classList.add('answered');
    element.classList.add('selected');

    card.querySelectorAll('.option').forEach(opt => {
        if (opt.dataset.correct === 'true') {
            opt.classList.add('correct');
        } else if (opt === element) {
            opt.classList.add('wrong');
        }
        opt.style.pointerEvents = 'none';
    });

    const explanation = card.querySelector('.explanation');
    if (explanation) explanation.classList.add('visible');
}

/* Toggle Numerical Solution */
function toggleSolution(button) {
    const solution = button.nextElementSibling;
    if (!solution) return;
    const isVisible = solution.classList.toggle('visible');
    button.textContent = isVisible ? 'Hide Solution' : 'Show Solution';
}

/* Highlight Active Nav Link */
function highlightActiveNav() {
    const path = window.location.pathname;
    const page = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
    document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
        if (link.getAttribute('href') === page) link.classList.add('active');
    });
}

/* Scroll-based Entrance Animations */
function initScrollAnimations() {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll(
        '.topic-card, .mcq-card, .numerical-card, .case-study-card, .info-box, .unit-card, .feature-card'
    ).forEach(el => {
        el.classList.add('animate-target');
        observer.observe(el);
    });
}

/* Close mobile menu on outside click */
document.addEventListener('click', e => {
    const menu = document.getElementById('mobileMenu');
    if (menu && menu.classList.contains('active')) {
        if (!e.target.closest('.main-nav') && !e.target.closest('.mobile-menu')) {
            menu.classList.remove('active');
        }
    }
});
