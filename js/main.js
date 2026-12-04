document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    const navLinks = document.querySelectorAll('.main-nav a');

    if (menuToggle && mainNav) {
        // Toggle menu open/close
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('nav-active');
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('nav-active');
            });
        });
    }

        // --- BACK TO TOP BUTTON ---
    const backToTopBtn = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        // If the user scrolls down 300px, show the button
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // --- AUTO-UPDATE COPYRIGHT YEAR ---
    // This gets the current year and puts it in the <span id="year">
    document.getElementById('year').textContent = new Date().getFullYear();
});