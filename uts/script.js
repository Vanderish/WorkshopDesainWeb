document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const closeBtn = document.querySelector('.close-btn');
    const openNav = () => {
        navLinks.classList.add('active');
    };
    const closeNav = () => {
        navLinks.classList.remove('active');
    };
    hamburger.addEventListener('click', (event) => {
        event.stopPropagation();
        openNav();
    });
    closeBtn.addEventListener('click', closeNav);
    document.addEventListener('click', (event) => {
        if (navLinks.classList.contains('active') && !navLinks.contains(event.target)) {
            closeNav();
        }
    });
    navLinks.addEventListener('click', (event) => {
        event.stopPropagation();
    });
});