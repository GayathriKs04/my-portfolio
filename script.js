// Smooth scrolling for in-page links
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
        const id = link.getAttribute('href');
        if (id.length > 1) {
            const target = document.querySelector(id);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        } else {
            e.preventDefault();
        }
    });
});

// Highlight the active nav link while scrolling
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 200) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
});

// Fade-in on scroll
const revealTargets = document.querySelectorAll('.card, .section-head, .eyebrow, .section-title');
revealTargets.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.08 });

revealTargets.forEach(el => observer.observe(el));


// Contact form: opens the visitor's email app with the message filled in
const form = document.getElementById('contactForm');
if (form) {
    form.addEventListener('submit', e => {
        e.preventDefault();
        const value = id => document.getElementById(id).value.trim();
        const subject = encodeURIComponent(value('subject') || 'Portfolio enquiry');
        const body = encodeURIComponent(
            `${value('message')}\n\nFrom: ${value('name')} (${value('email')})`
        );
        window.location.href = `mailto:YOUR_EMAIL@gmail.com?subject=${subject}&body=${body}`;
    });
}