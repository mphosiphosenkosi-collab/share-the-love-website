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
        // --- SCROLL-AWARE NAVIGATION ---
    const header = document.getElementById('siteHeader');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

        // --- HERO COUNT-UP ANIMATION ---
    const statNumbers = document.querySelectorAll('.stat-number');

    statNumbers.forEach(stat => {
        const target = +stat.getAttribute('data-target');
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                stat.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                stat.textContent = target;
            }
        };

        updateCounter();
    });

        // --- ABOUT section SCROLL REVEAL ANIMATION ---
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, {
        threshold: 0.15 // Triggers when 15% of the element is visible
    });

    revealElements.forEach(el => revealObserver.observe(el));

        // --- DONATION TIER SELECTION ---
    const tiers = document.querySelectorAll('.tier');
    const donateBtn = document.getElementById('donateBtn');

    tiers.forEach(tier => {
        tier.addEventListener('click', () => {
            // Remove 'active' from all tiers
            tiers.forEach(t => t.classList.remove('active'));
            // Add 'active' to the clicked one
            tier.classList.add('active');

            // Update the main button text
            const amount = tier.getAttribute('data-amount');
            const impact = tier.querySelector('.tier-impact').textContent;

            if (amount === 'custom') {
                donateBtn.innerHTML = 'Donate Custom Amount <i class="fa-solid fa-heart"></i>';
            } else {
                donateBtn.innerHTML = `Donate R${amount} Now <i class="fa-solid fa-heart"></i>`;
            }
        });
    });

        // --- GALLERY LIGHTBOX ---
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.querySelector('.lightbox-img');
    const lightboxCaption = document.querySelector('.lightbox-caption');
    const lightboxClose = document.querySelector('.lightbox-close');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            // Get the image source and caption from the clicked item
            const imgSrc = item.querySelector('img').src;
            const caption = item.getAttribute('data-caption');

            // Set them in the lightbox
            lightboxImg.src = imgSrc;
            lightboxCaption.textContent = caption;

            // Show the lightbox
            lightbox.classList.add('active');
        });
    });

    // Close lightbox when clicking the X
    lightboxClose.addEventListener('click', () => {
        lightbox.classList.remove('active');
    });

    // Close lightbox when clicking anywhere on the dark background
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
        }
    });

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