// Sellect the hamburger button and the navigation menu
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

// When the hamburger button is clicked, toggle the 'active' class on the navigation menu
menuToggle.addEventListener('click', () => {
    mainNav.classList.toggle('nav-active');
});