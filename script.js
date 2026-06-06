document.addEventListener('DOMContentLoaded', () => {

    // --- 1. LUXURY CUSTOM POINTER ELEMENT TRACKING ---
    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
    });

    // Expand pointer elements on anchor/interactive element matching
    const links = document.querySelectorAll('a, .toggle-dot, button, .grid-item');
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(2.5)';
            cursor.style.backgroundColor = 'rgba(255, 62, 24, 0.3)';
        });
        link.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursor.style.backgroundColor = 'var(--accent-color)';
        });
    });

    // --- 2. THEME INVERSION (LUXURY INTERACTION) ---
    const themeToggle = document.getElementById('themeToggle');
    let isDark = false;

    themeToggle.addEventListener('click', () => {
        isDark = !isDark;
        if (isDark) {
            document.documentElement.style.setProperty('--bg-color', '#1A1A1A');
            document.documentElement.style.setProperty('--main-color', '#F4F3EF');
            document.documentElement.style.setProperty('--border-color', 'rgba(244, 243, 239, 0.12)');
            themeToggle.style.backgroundColor = 'var(--accent-color)';
        } else {
            document.documentElement.style.setProperty('--bg-color', '#F4F3EF');
            document.documentElement.style.setProperty('--main-color', '#1A1A1A');
            document.documentElement.style.setProperty('--border-color', 'rgba(26, 26, 26, 0.12)');
            themeToggle.style.backgroundColor = 'var(--main-color)';
        }
    });

    // --- 3. INTERSECTION OBSERVER FOR MOVEMENT ON SCROLL ---
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Once visible, stop tracking to clean execution pipeline
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    // Register elements into tracking framework
    const targets = document.querySelectorAll(
        '.grid-border-top, .section-header, .about-content, .cinematic-grid, .skills-matrix, .timeline-container, .credentials-grid, .testimonial-blocks, .contact-form'
    );
    targets.forEach(target => revealObserver.observe(target));

    // --- 4. SECURE TRANSMISSION INTERACTION FORM CONTROL ---
    const form = document.querySelector('.contact-form');
    form.addEventListener('submit', (e) => {
        const btn = form.querySelector('.submit-btn');
        btn.textContent = '[TRANSMISSION DISPATCHED]';
        btn.style.color = 'var(--accent-color)';
        form.reset();
        
        setTimeout(() => {
            btn.textContent = '[SEND TRANSMISSION]';
            btn.style.color = 'var(--main-color)';
        }, 4000);
    });
});