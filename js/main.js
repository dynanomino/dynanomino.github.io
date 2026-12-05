// Mobile navigation toggle
document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (toggle && navLinks) {
        toggle.addEventListener('click', () => {
            const isExpanded = navLinks.classList.toggle('active');
            toggle.setAttribute('aria-expanded', isExpanded.toString());
        });
    }
    
    // Close mobile nav on link click
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                toggle.setAttribute('aria-expanded', 'false');
            }
        });
    });
    
    // Scroll-triggered reveal: each stat-card flies in from the bottom
    // when it enters the viewport (pure translateY, no opacity fade).
    // The animation reverses when scrolling away — always plays in the
    // direction of scroll, not just once.
    if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const statCards = document.querySelectorAll('.about-stats-undergrad .stat-card, .about-stats-masters .stat-card');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                } else {
                    entry.target.classList.remove('in');
                }
            });
        }, { rootMargin: '0px 0px -15% 0px' });
        statCards.forEach((card) => observer.observe(card));

        // For cards already in the viewport on page load, delay the trigger
        // so the user can see the fly-in animation rather than the card
        // appearing instantly at its final position.
        statCards.forEach((card) => {
            const rect = card.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                setTimeout(() => card.classList.add('in'), 300);
            }
        });
    }
    
    // Same scroll-triggered fly-in for every project card inside .projects-grid.
    // Works for any number of cards — no manual indexing needed.
    if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const projectCards = document.querySelectorAll('.projects-grid .project-card');
        const projectObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                } else {
                    entry.target.classList.remove('in');
                }
            });
        }, { rootMargin: '0px 0px -15% 0px' });
        projectCards.forEach((card) => projectObserver.observe(card));

        // For cards already in the viewport on page load, delay the trigger
        projectCards.forEach((card) => {
            const rect = card.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                setTimeout(() => card.classList.add('in'), 300);
            }
        });
    }
    
    // Same scroll-triggered fly-in for every timeline item in .experience section.
    // Works for any number of items — no manual indexing needed.
    if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const timelineItems = document.querySelectorAll('.experience .timeline-item');
        const timelineObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                } else {
                    entry.target.classList.remove('in');
                }
            });
        }, { rootMargin: '0px 0px -15% 0px' });
        timelineItems.forEach((item) => timelineObserver.observe(item));

        // For items already in the viewport on page load, delay the trigger
        timelineItems.forEach((item) => {
            const rect = item.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                setTimeout(() => item.classList.add('in'), 300);
            }
        });
    }
    
    // Same scroll-triggered fly-in for every certification card.
    // Works for any number of items — no manual indexing needed.
    if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const certItems = document.querySelectorAll('.cert-grid .cert-item');
        const certObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                } else {
                    entry.target.classList.remove('in');
                }
            });
        }, { rootMargin: '0px 0px -15% 0px' });
        certItems.forEach((item) => certObserver.observe(item));

        // For items already in the viewport on page load, delay the trigger
        certItems.forEach((item) => {
            const rect = item.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                setTimeout(() => item.classList.add('in'), 300);
            }
        });
    }

    // Same scroll-triggered fly-in for every hero featured card.
    // Works for any number of cards — no manual indexing needed.
    if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const featuredCards = document.querySelectorAll('.hero-featured-cards .featured-card');
        const featuredObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                } else {
                    entry.target.classList.remove('in');
                }
            });
        }, { rootMargin: '0px 0px -15% 0px' });
        featuredCards.forEach((card) => featuredObserver.observe(card));

        // For cards already in the viewport on page load, delay the trigger
        featuredCards.forEach((card) => {
            const rect = card.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                setTimeout(() => card.classList.add('in'), 300);
            }
        });
    }

    // Same scroll-triggered fly-in for every skill category card.
    // Works for any number of cards — no manual indexing needed.
    if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const skillCards = document.querySelectorAll('.skills-grid .skill-category');
        const skillObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                } else {
                    entry.target.classList.remove('in');
                }
            });
        }, { rootMargin: '0px 0px -15% 0px' });
        skillCards.forEach((card) => skillObserver.observe(card));

        // For cards already in the viewport on page load, delay the trigger
        skillCards.forEach((card) => {
            const rect = card.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                setTimeout(() => card.classList.add('in'), 300);
            }
        });
    }
    // Same scroll-triggered fly-in for the paper card.
    // Works for any number of cards — no manual indexing needed.
    if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const paperCards = document.querySelectorAll('.paper-card');
        const paperObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                } else {
                    entry.target.classList.remove('in');
                }
            });
        }, { rootMargin: '0px 0px -15% 0px' });
        paperCards.forEach((card) => paperObserver.observe(card));

        // For cards already in the viewport on page load, delay the trigger
        paperCards.forEach((card) => {
            const rect = card.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                setTimeout(() => card.classList.add('in'), 300);
            }
        });
    }

    // Stats carousel scroll buttons
    
    // Stats carousel scroll buttons
    const statsUndergrad = document.getElementById('statsUndergrad');
    const statsMasters = document.getElementById('statsMasters');
    const statsCarousel = document.getElementById('statsCarousel');
    const statsScrollRight = document.getElementById('statsScrollRight');
    const statsScrollLeft = document.getElementById('statsScrollLeft');

    if (statsUndergrad && statsMasters && statsCarousel && statsScrollRight && statsScrollLeft) {
        let currentPanel = 'undergrad';

        function updateButtons() {
            if (currentPanel === 'undergrad') {
                statsScrollLeft.classList.add('disabled');
                statsScrollRight.classList.remove('disabled');
            } else {
                statsScrollLeft.classList.remove('disabled');
                statsScrollRight.classList.add('disabled');
            }
        }

        function triggerFlyIn(panel) {
            const cards = panel.querySelectorAll('.stat-card');
            cards.forEach((card, i) => {
                card.classList.remove('in');
                setTimeout(() => card.classList.add('in'), i * 120);
            });
        }

        statsScrollRight.addEventListener('click', () => {
            if (currentPanel !== 'masters') {
                currentPanel = 'masters';
                statsCarousel.classList.add('active-masters');
                updateButtons();
                setTimeout(() => triggerFlyIn(statsMasters), 420);
            }
        });

        statsScrollLeft.addEventListener('click', () => {
            if (currentPanel !== 'undergrad') {
                currentPanel = 'undergrad';
                statsCarousel.classList.remove('active-masters');
                updateButtons();
                setTimeout(() => triggerFlyIn(statsUndergrad), 420);
            }
        });

        // Trigger fly-in for the initial panel on page load
        triggerFlyIn(statsUndergrad);

        updateButtons();
    }
    // Smooth scroll offset for fixed nav
    document.querySelectorAll('a[href^=\"#\"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });
        // Theme toggle
        const themeToggleBtn = document.getElementById('themeToggleBtn');
        if (themeToggleBtn) {
            themeToggleBtn.addEventListener('click', () => {
                const current = document.documentElement.getAttribute('data-theme');
                const next = current === 'light' ? 'dark' : 'light';
                document.documentElement.setAttribute('data-theme', next);
                localStorage.setItem('theme', next);
            });
        }
});
