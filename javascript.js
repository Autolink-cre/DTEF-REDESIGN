// Navigation Toggle for Mobile
$(document).ready(() => {
    $('.nav-toggle').click(() => {
        const $toggle = $('.nav-toggle');
        const $menu = $('.nav-menu');
        const isExpanded = $toggle.attr('aria-expanded') === 'true';
        
        $toggle.attr('aria-expanded', !isExpanded);
        $menu.toggleClass('active');
        
        $('.hamburger').toggleClass('open');
    });

    // Smooth Scrolling
    $('a[href*="#"]').on('click', function(e) {
        e.preventDefault();
        const target = $(this.getAttribute('href'));
        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top
            }, 800);
        }
    });

    // GSAP Animations
    gsap.registerPlugin(ScrollTrigger);

    // Hero Parallax
    gsap.to('.hero', {
        backgroundPosition: '50% 100%',
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
        }
    });

    // Hero Content Animation
    gsap.from('.hero-content h1', { y: 60, opacity: 0, duration: 1, ease: 'power3.out' });
    gsap.from('.hero-content p', { y: 60, opacity: 0, duration: 1, delay: 0.3, ease: 'power3.out' });
    gsap.from('.apply-button', { y: 60, opacity: 0, duration: 1, delay: 0.6, ease: 'power3.out' });

    // Feature Cards Animation
    gsap.from('.feature-card', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
            trigger: '.features',
            start: 'top 80%',
        }
    });
});