// Mobile Menu Toggle (if needed)
// Scroll progress indicator
// Smooth scroll for anchors

document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio Loaded');

    // Add scroll effect to navbar
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        if (window.scrollY > 50) {
            nav.style.padding = '0.8rem 5%';
            nav.style.background = 'rgba(255, 255, 255, 0.95)';
        } else {
            nav.style.padding = '1.5rem 5%';
            nav.style.background = 'rgba(255, 255, 255, 0.7)';
        }
    });

    // Handle form submission (dummy)
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! This is a demo form.');
            form.reset();
        });
    }
});
