const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const darkModeToggle = document.getElementById('darkModeToggle');
const mobileLinks = document.querySelectorAll('.mobile-link');

// Hamburger menu toggle
hamburger.addEventListener('click', () => {
    const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', !isExpanded);
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

// Auto-close mobile menu on link click
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
    });
});

// Dark mode toggle
if (localStorage.getItem('darkMode') === 'enabled') {
    document.body.classList.add('dark-mode');
    darkModeToggle.textContent = '💡';
}

darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('darkMode', 'enabled');
        darkModeToggle.textContent = '💡';
    } else {
        localStorage.setItem('darkMode', 'disabled');
        darkModeToggle.textContent = '🚀';
    }
});

