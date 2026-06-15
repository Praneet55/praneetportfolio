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
                
                // If it's the skills section, initialize the hover skill bars
                if (entry.target.id === 'skills') {
                    // Handled via hover event listeners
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
    function animateSkillBars() {
      const tabs = document.querySelectorAll('.skill-tab');
      tabs.forEach(tab => {
        const bar = tab.querySelector('.skill-bar');
        if (!bar) return;
        const target = bar.getAttribute('data-width') || '0';

        tab.addEventListener('mouseenter', () => {
          setTimeout(() => { bar.style.width = target + '%'; }, 150);
        });
        tab.addEventListener('mouseleave', () => {
          bar.style.width = '0%';
        });
      });
    }

    // Initialize skill hover handlers
    animateSkillBars();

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

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnContent = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending <i class="fa-solid fa-circle-notch fa-spin"></i>';

            const formData = new FormData(contactForm);
            
            fetch('https://formspree.io/f/xpqebljq', {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            })
            .then(response => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnContent;
                if (response.ok) {
                    showToast('Message sent!', "I'll get back to you soon.", true);
                    contactForm.reset();
                } else {
                    showToast('Error', 'Please try again or email me directly at praneet4055@gmail.com.', false);
                }
            })
            .catch(error => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnContent;
                showToast('Error', 'Please try again or email me directly at praneet4055@gmail.com.', false);
            });
        });
    }
});

/* ── CUSTOM CURSOR ── */
(function initCustomCursor() {
  const dot = document.getElementById('cursor-dot');
  const outline = document.getElementById('cursor-outline');
  if (!dot || !outline) return;

  // Skip on touch devices
  if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

  let mouseX = 0, mouseY = 0;
  let outlineX = 0, outlineY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });

  // Smoothly trail the outline behind the dot
  function animateOutline() {
    outlineX += (mouseX - outlineX) * 0.18;
    outlineY += (mouseY - outlineY) * 0.18;
    outline.style.left = outlineX + 'px';
    outline.style.top = outlineY + 'px';
    requestAnimationFrame(animateOutline);
  }
  animateOutline();

  // Grow cursor on hover over interactive elements
  const hoverTargets = document.querySelectorAll('a, button, .skill-card, .project-card, .achieve-card, input, textarea');
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => {
      dot.classList.add('hover');
      outline.classList.add('hover');
    });
    el.addEventListener('mouseleave', () => {
      dot.classList.remove('hover');
      outline.classList.remove('hover');
    });
  });

  // Hide cursor when leaving window
  document.addEventListener('mouseleave', () => {
    dot.style.opacity = '0';
    outline.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity = '0.9';
    outline.style.opacity = '1';
  });
})();

/* ── MAGNETIC BUTTONS ── */
(function initMagneticButtons() {
  if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

  const buttons = document.querySelectorAll('.btn');

  buttons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      // Move button slightly toward cursor (max 8px)
      const strength = 0.25;
      btn.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });
})();

/* ── 3D TILT EFFECT ON PROJECT CARDS ── */
(function initTiltCards() {
  // Skip on touch devices
  if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

  const cards = document.querySelectorAll('.project-card');
  const MAX_TILT = 8; // degrees of rotation

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Normalize to -0.5 to 0.5 range
      const xPct = (x / rect.width) - 0.5;
      const yPct = (y / rect.height) - 0.5;

      // Tilt: moving mouse right tilts card to the right, etc.
      const rotateY = xPct * MAX_TILT * 2;
      const rotateX = -yPct * MAX_TILT * 2;

      card.style.transform =
        `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;

      // Move glare highlight to follow cursor
      const glare = card.querySelector('.tilt-glare');
      if (glare) {
        glare.style.setProperty('--glare-x', `${x}px`);
        glare.style.setProperty('--glare-y', `${y}px`);
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform =
        'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });
})();

/* ── TINY FLOATING DOTS — CURSOR REACTIVE ── */
(function initFloatingDots() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const DOT_COUNT     = 160;
  const MIN_SIZE      = 0.6;
  const MAX_SIZE      = 1.8;
  const SPEED         = 0.06;
  const MOUSE_RADIUS  = 120;   // how close cursor needs to be to affect dots
  const PUSH_STRENGTH = 1.4;   // how strongly dots move away from cursor

  let W, H, dots = [];
  let mouseX = -9999, mouseY = -9999;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function createDot() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      baseVx: (Math.random() - 0.5) * SPEED,
      baseVy: (Math.random() - 0.5) * SPEED,
      r: Math.random() * (MAX_SIZE - MIN_SIZE) + MIN_SIZE,
      alpha: Math.random() * 0.40 + 0.22
    };
  }

  function init() {
    resize();
    dots = Array.from({ length: DOT_COUNT }, createDot);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    dots.forEach(d => {
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(220, 220, 230, ${d.alpha})`;
      ctx.fill();
    });
  }

  function update() {
    dots.forEach(d => {
      // Base slow drift
      let vx = d.baseVx;
      let vy = d.baseVy;

      // Push away from cursor if within radius
      const dx = d.x - mouseX;
      const dy = d.y - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < MOUSE_RADIUS) {
        const force = (1 - dist / MOUSE_RADIUS) * PUSH_STRENGTH;
        const angle = Math.atan2(dy, dx);
        vx += Math.cos(angle) * force;
        vy += Math.sin(angle) * force;
      }

      d.x += vx;
      d.y += vy;

      // Wrap around edges
      if (d.x < 0) d.x = W;
      if (d.x > W) d.x = 0;
      if (d.y < 0) d.y = H;
      if (d.y > H) d.y = 0;
    });
  }

  function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
  }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });
  window.addEventListener('mouseleave', () => {
    mouseX = -9999;
    mouseY = -9999;
  });

  init();
  loop();
})();

/* ── HIDE HOVER HINT AFTER FIRST INTERACTION ── */
(function initHoverHint() {
  const hint = document.getElementById('hover-hint');
  const avatar = document.querySelector('.hero-avatar');
  if (!hint || !avatar) return;

  function dismiss() {
    hint.classList.add('hidden');
    avatar.removeEventListener('mouseenter', dismiss);
    avatar.removeEventListener('touchstart', dismiss);
  }

  avatar.addEventListener('mouseenter', dismiss);
  avatar.addEventListener('touchstart', dismiss);

  // Also auto-hide after 10s regardless, so it doesn't linger forever
  setTimeout(() => hint.classList.add('hidden'), 10000);
})();
