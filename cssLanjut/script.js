const menuToggle = document.getElementById('menu-toggle');
const closeMenu = document.getElementById('close-menu');
const navMenu = document.querySelector('.nav-menu');

// nav
menuToggle.addEventListener('click', () => {
    navMenu.classList.add('active');
});

closeMenu.addEventListener('click', () => {
    navMenu.classList.remove('active');
});

// pagination
const pageLinks = document.querySelectorAll('.page-link');
const articles = document.querySelectorAll('.page-content');

pageLinks.forEach(link => {
    link.addEventListener('click', function(event) {
        event.preventDefault();
        const pageNumber = this.dataset.page;
        pageLinks.forEach(item => item.classList.remove('active'));
        articles.forEach(article => article.classList.remove('active'));
        this.classList.add('active'); 
        document.querySelector(`.page-content[data-page="${pageNumber}"]`).classList.add('active');
    });
});