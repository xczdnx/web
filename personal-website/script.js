/* ============================================
   Steampunk Personal Website - Interactive JS
   iOS-inspired animations & effects
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initSteamParticles();
  initFloatingGears();
  initNavScroll();
  initScrollReveal();
  initStatsCounter();
  initSmoothScroll();
  initParallax();
  initForm();
});

/* ---------- Steam Particles ---------- */
function initSteamParticles() {
  const container = document.getElementById('steamContainer');
  const count = 12;

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.classList.add('steam-particle');
    const size = 40 + Math.random() * 100;
    const left = Math.random() * 100;
    const duration = 6 + Math.random() * 10;
    const delay = Math.random() * 8;
    const drift = (Math.random() - 0.5) * 120;

    particle.style.cssText = `
      width: ${size}px;
      height: ${size * 2}px;
      left: ${left}%;
      --duration: ${duration}s;
      --delay: ${delay}s;
      --drift: ${drift}px;
    `;

    container.appendChild(particle);
  }
}

/* ---------- Floating Background Gears ---------- */
function initFloatingGears() {
  const container = document.getElementById('floatingGears');
  const count = 8;

  for (let i = 0; i < count; i++) {
    const gear = document.createElement('div');
    gear.classList.add('float-gear');
    const size = 40 + Math.random() * 80;
    const left = Math.random() * 100;
    const top = Math.random() * 100;
    const delay = Math.random() * 15;

    gear.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      top: ${top}%;
      --delay: ${delay}s;
      animation-duration: ${15 + Math.random() * 20}s;
    `;

    container.appendChild(gear);
  }
}

/* ---------- Navigation Scroll Effect ---------- */
function initNavScroll() {
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateNav(navbar, sections, navLinks);
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  function updateNav(navbar, sections, navLinks) {
    const scrollY = window.scrollY;

    // Frosted glass intensifies on scroll
    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active link tracking
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }
}

/* ---------- Scroll Reveal (Intersection Observer) ---------- */
function initScrollReveal() {
  // Individual reveal elements
  const revealEls = document.querySelectorAll(
    '.glass-card, .section-title, .title-divider, .portfolio-card, .contact-wrapper'
  );

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  revealEls.forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
  });

  // Staggered children (skills grid)
  const staggerEls = document.querySelectorAll('.skills-grid');
  staggerEls.forEach(el => {
    el.classList.add('reveal-stagger');
    revealObserver.observe(el);
  });

  // Stats
  const statsEl = document.querySelector('.about-stats');
  if (statsEl) {
    statsEl.classList.add('reveal');
    revealObserver.observe(statsEl);
  }
}

/* ---------- Stats Counter Animation ---------- */
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  let counted = false;

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !counted) {
        counted = true;
        statNumbers.forEach(stat => {
          animateCount(stat);
        });
      }
    });
  }, { threshold: 0.5 });

  const statsEl = document.querySelector('.about-stats');
  if (statsEl) {
    counterObserver.observe(statsEl);
  }

  function animateCount(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 2000;
    const startTime = performance.now();
    const startVal = 0;

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // iOS spring-out easing
      const eased = springOut(progress);
      const current = Math.round(startVal + (target - startVal) * eased);
      el.textContent = current + (target >= 30 ? '+' : '');

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target + (target >= 30 ? '+' : '');
      }
    }

    requestAnimationFrame(update);
  }

  function springOut(t) {
    // Custom spring curve: fast start, gentle settle
    return 1 - Math.pow(1 - t, 3) * Math.cos(t * Math.PI * 1.5);
  }
}

/* ---------- Smooth Scroll (enhanced) ---------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;

      const navHeight = 90;
      const top = target.getBoundingClientRect().top + window.pageYOffset - navHeight;

      window.scrollTo({
        top,
        behavior: 'smooth'
      });
    });
  });
}

/* ---------- Parallax Effect ---------- */
function initParallax() {
  const heroGears = document.querySelectorAll('.hero-gear');
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        heroGears.forEach((gear, i) => {
          const speed = 0.03 + i * 0.015;
          gear.style.transform = `rotate(${scrollY * speed * 60}deg)`;
        });
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* ---------- Form Handling ---------- */
function initForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const btn = form.querySelector('.btn-submit');
    const originalHTML = btn.innerHTML;

    // Success animation
    btn.innerHTML = '<span>已发送!</span><span class="btn-icon">&#10003;</span>';
    btn.style.background = 'linear-gradient(135deg, #4a7c3f 0%, #5a9a4b 50%, #4a7c3f 100%)';

    // Add success ripple
    createRipple(btn, e);

    setTimeout(() => {
      btn.innerHTML = originalHTML;
      btn.style.background = '';
      form.reset();
    }, 2500);
  });

  // Input focus effects
  const inputs = form.querySelectorAll('input, textarea');
  inputs.forEach(input => {
    input.addEventListener('focus', () => {
      input.closest('.form-group').querySelector('.input-line')
        .style.height = '2px';
    });
    input.addEventListener('blur', () => {
      input.closest('.form-group').querySelector('.input-line')
        .style.height = '1px';
    });
  });
}

/* ---------- Button Ripple ---------- */
function createRipple(button, event) {
  const ripple = document.createElement('span');
  const rect = button.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x = event.clientX - rect.left - size / 2;
  const y = event.clientY - rect.top - size / 2;

  ripple.style.cssText = `
    position: absolute;
    width: ${size}px;
    height: ${size}px;
    left: ${x}px;
    top: ${y}px;
    background: rgba(255,255,255,0.2);
    border-radius: 50%;
    transform: scale(0);
    animation: ripple 0.6s ease-out forwards;
    pointer-events: none;
  `;

  button.style.position = button.style.position || 'relative';
  button.style.overflow = 'hidden';
  button.appendChild(ripple);

  ripple.addEventListener('animationend', () => ripple.remove());
}

// Add ripple to all buttons
document.addEventListener('click', function(e) {
  const btn = e.target.closest('.btn-brass, .btn-outline');
  if (btn) {
    createRipple(btn, e);
  }
});

// Inject ripple keyframes
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes ripple {
    to { transform: scale(4); opacity: 0; }
  }
`;
document.head.appendChild(rippleStyle);

/* ---------- Mouse parallax for hero content ---------- */
document.addEventListener('mousemove', function(e) {
  const hero = document.querySelector('.hero-content');
  if (!hero) return;

  const rect = hero.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const moveX = (e.clientX - centerX) / 40;
  const moveY = (e.clientY - centerY) / 40;

  hero.style.transform = `translate(${moveX}px, ${moveY}px)`;
});
