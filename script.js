const COLORS = ['#9ca3af', '#d1d5db', '#6b7280', '#e5e7eb'];

document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------
    // Mobile Navigation Drawer Toggle
    // -------------------------------------------------------------
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        hamburgerBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    };

    const closeMenu = () => {
        hamburgerBtn.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.classList.remove('no-scroll');
    };

    hamburgerBtn.addEventListener('click', toggleMenu);

    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close menu when clicking outside of it
    document.addEventListener('click', (e) => {
        if (navMenu.classList.contains('active') && 
            !navMenu.contains(e.target) && 
            !hamburgerBtn.contains(e.target)) {
            closeMenu();
        }
    });

    // -------------------------------------------------------------
    // Smooth Scroll Active Links Navigation Highlighter
    // -------------------------------------------------------------
    const sections = document.querySelectorAll('section');
    
    const navHighlighter = () => {
        let scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 150; // offset for nav header height
            const sectionId = current.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector(`.nav-menu a[href*="${sectionId}"]`).classList.add('active');
            } else {
                const targetNavLink = document.querySelector(`.nav-menu a[href*="${sectionId}"]`);
                if (targetNavLink) {
                    targetNavLink.classList.remove('active');
                }
            }
        });
    };

    window.addEventListener('scroll', navHighlighter);

    // -------------------------------------------------------------
    // Scroll Reveal & Animations (Intersection Observer)
    // -------------------------------------------------------------
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If it's the skills section, animate the skill progress bars
                if (entry.target.id === 'skills') {
                    animateSkills();
                }
                
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // Trigger initial check for elements already in viewport on page load
    setTimeout(() => {
        const homeSection = document.getElementById('home');
        if (homeSection) {
            homeSection.classList.add('active');
        }
    }, 100);

    // -------------------------------------------------------------
    // Skills Progress Bar Animation
    // -------------------------------------------------------------
    const animateSkills = () => {
        const progressBars = document.querySelectorAll('.skill-progress');
        progressBars.forEach(bar => {
            const progress = bar.getAttribute('data-progress');
            bar.style.width = `${progress}%`;
        });
    };

    // -------------------------------------------------------------
    // Contact Form Handler & Toast Notifications
    // -------------------------------------------------------------
    const contactForm = document.getElementById('contactForm');
    const toast = document.getElementById('toast');

    const showToast = (title, message, isSuccess = true) => {
        const toastTitle = toast.querySelector('.toast-title');
        const toastBody = toast.querySelector('.toast-body');
        const toastIcon = toast.querySelector('.toast-icon');

        toastTitle.textContent = title;
        toastBody.textContent = message;

        if (isSuccess) {
            toast.style.borderLeftColor = 'var(--success)';
            toastIcon.className = 'fa-solid fa-circle-check toast-icon';
            toastIcon.style.color = 'var(--success)';
        } else {
            toast.style.borderLeftColor = '#ef4444';
            toastIcon.className = 'fa-solid fa-circle-exclamation toast-icon';
            toastIcon.style.color = '#ef4444';
        }

        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    };

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !email || !subject || !message) {
                showToast('Error', 'Please fill out all required fields.', false);
                return;
            }

            // Simulate sending message
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnContent = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending <i class="fa-solid fa-circle-notch fa-spin"></i>';

            setTimeout(() => {
                // Done simulating
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnContent;
                
                // Show success toast
                showToast('Message Sent', `Thank you, ${name}! I will get back to you shortly.`, true);
                
                // Clear the form
                contactForm.reset();
                
                // Log payload to console for demonstration/developer debugging
                console.log('Contact form submission received:', { name, email, subject, message });
            }, 1500);
        });
    }
});
