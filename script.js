document.addEventListener('DOMContentLoaded', () => {
    
    // Sticky Header
    const header = document.getElementById('navbar');
    const updateHeader = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader);

    // Mobile Menu
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const closeMenu = document.querySelector('.close-menu');
    const mobileMenu = document.querySelector('.mobile-menu-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-links a');
    const desktopNav = document.querySelector('.nav-links');

    const closeMobileMenu = (restoreFocus = false) => {
        mobileMenu.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open menu');
        if (restoreFocus) {
            menuToggle.focus();
        }
    };

    menuToggle.addEventListener('click', () => {
        if (mobileMenu.classList.contains('active')) {
            closeMobileMenu(true);
            return;
        }
        mobileMenu.classList.add('active');
        menuToggle.setAttribute('aria-expanded', 'true');
        menuToggle.setAttribute('aria-label', 'Close menu');
        closeMenu.focus();
    });

    closeMenu.addEventListener('click', () => {
        closeMobileMenu(true);
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && mobileMenu.classList.contains('active')) {
            closeMobileMenu(true);
        }
    });

    document.addEventListener('focusin', event => {
        if (mobileMenu.classList.contains('active') && !mobileMenu.contains(event.target) && !menuToggle.contains(event.target)) {
            closeMobileMenu();
        }
    });

    document.addEventListener('click', event => {
        if (mobileMenu.classList.contains('active') && !mobileMenu.contains(event.target) && !menuToggle.contains(event.target)) {
            closeMobileMenu(mobileMenu.contains(document.activeElement) || document.activeElement === document.body);
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            const focusInMobileNavigation = mobileMenu.contains(document.activeElement) || menuToggle.contains(document.activeElement);
            if (mobileMenu.classList.contains('active')) {
                closeMobileMenu();
            }
            if (focusInMobileNavigation) {
                document.querySelector('.logo a').focus();
            }
        } else if (desktopNav.contains(document.activeElement)) {
            menuToggle.focus();
        }
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const animatedElements = document.querySelectorAll('.fade-in-up, .slide-in-left, .slide-in-right, .fade-in-left, .fade-in-right');
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if ('IntersectionObserver' in window && !prefersReducedMotion) {
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        animatedElements.forEach(el => observer.observe(el));
        document.documentElement.classList.add('animations-enabled');
    } else {
        animatedElements.forEach(el => el.classList.add('visible'));
    }

});
