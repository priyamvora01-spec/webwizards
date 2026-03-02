document.addEventListener('DOMContentLoaded', () => {
    // 0. Theme Toggle Logic (Initialize Early)
    const themeToggle = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'light';

    // Set initial theme
    document.documentElement.setAttribute('data-theme', currentTheme);
    console.log('Initial theme:', currentTheme);

    themeToggle?.addEventListener('click', () => {
        const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        console.log('Theme toggled to:', theme);
    });

    // 0.1 Animated Cursor Logic
    if (window.matchMedia("(pointer: fine)").matches) {
        // Inject cursor elements
        const cursorDot = document.createElement('div');
        const cursorOutline = document.createElement('div');
        cursorDot.className = 'cursor-dot';
        cursorOutline.className = 'cursor-outline';
        document.body.appendChild(cursorDot);
        document.body.appendChild(cursorOutline);

        let mouseX = 0, mouseY = 0;
        let dotX = 0, dotY = 0;
        let outlineX = 0, outlineY = 0;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            // Spawn trail particles occasionally
            if (Math.random() > 0.8) {
                createParticle(mouseX, mouseY);
            }
        });

        const animate = () => {
            // Smooth following logic
            dotX += (mouseX - dotX) * 0.2;
            dotY += (mouseY - dotY) * 0.2;
            outlineX += (mouseX - outlineX) * 0.1;
            outlineY += (mouseY - outlineY) * 0.1;

            cursorDot.style.left = `${dotX}px`;
            cursorDot.style.top = `${dotY}px`;
            cursorOutline.style.left = `${outlineX}px`;
            cursorOutline.style.top = `${outlineY}px`;

            requestAnimationFrame(animate);
        };
        animate();

        // Hover Effect
        const interactiveElements = document.querySelectorAll('a, button, .filter-btn, .close-modal, .theme-toggle, .floating-btn');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hovered'));
            el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hovered'));
        });

        // Click Effect
        window.addEventListener('mousedown', () => document.body.classList.add('cursor-pulsing'));
        window.addEventListener('mouseup', () => document.body.classList.remove('cursor-pulsing'));

        function createParticle(x, y) {
            const particle = document.createElement('div');
            particle.className = 'cursor-trail';
            particle.style.left = `${x}px`;
            particle.style.top = `${y}px`;

            // Randomize slightly
            const size = Math.random() * 4 + 2;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;

            document.body.appendChild(particle);
            setTimeout(() => particle.remove(), 600);
        }
    }

    // 1. Hero Benefit Rotator
    const benefits = [
        'We Build Websites That Convert',
        'Launch Your Business Online in Days',
        'Affordable, Stunning Web Design for Ahmedabad'
    ];
    let currentIndex = 0;
    const rotatingText = document.getElementById('rotating-text');

    if (rotatingText) {
        setInterval(() => {
            rotatingText.style.opacity = '0';
            setTimeout(() => {
                currentIndex = (currentIndex + 1) % benefits.length;
                rotatingText.textContent = benefits[currentIndex];
                rotatingText.style.opacity = '1';
            }, 500);
        }, 3000);
    }

    // 2. Header Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 3. Mobile Menu Toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenu && navLinks) {
        mobileMenu.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            navLinks.classList.toggle('active');

            if (navLinks.classList.contains('active')) {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'var(--bg-primary)';
                navLinks.style.padding = '2rem';
                navLinks.style.boxShadow = 'var(--shadow)';
            } else {
                navLinks.style.display = '';
            }
        });
    }

    // 4. Scroll Reveal Animation
    const observerOptions = {
        threshold: 0.15
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Trigger counters if this is the metrics section
                if (entry.target.classList.contains('metrics')) {
                    startCounters();
                }
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-animate], .text-mask, .image-reveal, .block-wipe').forEach(el => revealObserver.observe(el));

    // 5. Metrics Counter
    function startCounters() {
        const counters = document.querySelectorAll('.counter');
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            if (parseInt(counter.innerText) === 0) { // Only start if not already counting
                const updateCount = () => {
                    const current = +counter.innerText;
                    const inc = target / 50; // Adjust increment for smoother animation
                    if (current < target) {
                        counter.innerText = Math.ceil(current + inc);
                        setTimeout(updateCount, 40); // Adjust speed
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCount();
            }
        });
    }

    // 6. Portfolio Filter
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-cat') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => item.style.opacity = '1', 10);
                } else {
                    item.style.opacity = '0';
                    setTimeout(() => item.style.display = 'none', 350);
                }
            });
        });
    });

    // 7. Smooth Scroll for all links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return; // Prevent scrolling to top if href is just '#'

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerOffset = 100; // Adjust as needed for fixed header height
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                if (navLinks?.classList.contains('active')) {
                    mobileMenu?.click(); // Simulate click to close menu
                }
            }
        });
    });

    // 8. Modal / Lightbox Logic
    const modal = document.getElementById('portfolio-modal');
    const closeBtn = document.querySelector('.close-modal');
    const previewBtns = document.querySelectorAll('.preview-btn');
    // const modalTitle = document.getElementById('modal-title'); // Removed as per new logic
    // const modalDesc = document.getElementById('modal-desc'); // Removed as per new logic

    if (modal) { // Ensure modal exists before adding listeners
        previewBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation(); // Prevent event from bubbling to modal itself
                const card = btn.closest('.portfolio-item');
                const title = card.querySelector('.portfolio-info h3').textContent;
                const desc = card.querySelector('.portfolio-info p').textContent;
                const bg = card.querySelector('.item-bg').style.background; // Assuming item-bg has the background

                document.getElementById('modal-title').textContent = title;
                document.getElementById('modal-desc').textContent = desc;
                document.getElementById('modal-image-placeholder').style.background = bg; // Placeholder for image

                modal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Prevent scroll
            });
        });

        const closeModal = () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        };

        closeBtn?.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => { // Use modal directly, not optional chaining
            if (e.target === modal) closeModal();
        });
        // Close on escape key
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
        });
    }

    // 9. Testimonial Slider
    const testimonials = document.querySelectorAll('.testimonial-card');
    if (testimonials.length > 0) {
        let currentTestimonial = 0;

        // Hide all but the first
        testimonials.forEach((card, idx) => {
            if (idx !== 0) {
                card.style.display = 'none';
                card.style.opacity = '0';
            }
        });

        setInterval(() => {
            testimonials[currentTestimonial].style.transition = 'opacity 0.5s ease';
            testimonials[currentTestimonial].style.opacity = '0';

            setTimeout(() => {
                testimonials[currentTestimonial].style.display = 'none';
                currentTestimonial = (currentTestimonial + 1) % testimonials.length;

                testimonials[currentTestimonial].style.display = 'block';
                testimonials[currentTestimonial].style.opacity = '0';

                setTimeout(() => {
                    testimonials[currentTestimonial].style.opacity = '1';
                }, 50);
            }, 500);
        }, 5000);
    }

    // 10. Star Background Generator
    const starsContainer = document.querySelector('.stars-container');
    if (starsContainer) {
        for (let i = 0; i < 150; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            const size = Math.random() * 3 + 1;
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.left = `${Math.random() * 100}%`;
            star.style.top = `${Math.random() * 100}%`;
            star.style.animationDelay = `${Math.random() * 5}s`;
            star.style.opacity = Math.random() * 0.7 + 0.3;
            starsContainer.appendChild(star);
        }
    }

    console.log('%c WebWizards Studio ', 'background: #2563eb; color: #fff; font-weight: bold; font-size: 20px; padding: 10px; border-radius: 10px;');
});
