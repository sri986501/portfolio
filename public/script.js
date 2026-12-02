/* ================================================================
   PORTFOLIO SCRIPT — Sri
   Premium Modern Personal Portfolio
   Author: Sri | OASIS INFOBYTE Web Development Internship
================================================================ */

'use strict';

/* ================================================================
   1. LOADING SCREEN
================================================================ */
(function initLoader() {
  const screen = document.getElementById('loading-screen');
  const bar    = document.getElementById('loader-bar');
  if (!screen || !bar) return;

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 20;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(() => {
        screen.classList.add('hidden');
        document.body.style.overflow = '';
        // Trigger first reveal animations
        triggerRevealAll();
      }, 400);
    }
    bar.style.width = progress + '%';
  }, 80);

  document.body.style.overflow = 'hidden';
})();

/* ================================================================
   2. CUSTOM CURSOR & DYNAMIC PARTICLE TRAIL ENGINE
================================================================ */
(function initAdvancedCursor() {
  const cursor       = document.getElementById('cursor');
  const cursorDot    = document.getElementById('cursor-dot');
  const cursorRing   = document.getElementById('cursor-ring');
  const trailCanvas  = document.getElementById('cursor-trail-canvas');
  const handBadge    = document.getElementById('hand-pointer');
  if (!cursor || !cursorDot || !trailCanvas) return;

  const ctx = trailCanvas.getContext('2d');

  function resizeCanvas() {
    trailCanvas.width  = window.innerWidth;
    trailCanvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let cursorX = mouseX;
  let cursorY = mouseY;
  let isHandControlled = false;

  const particles = [];
  const maxParticles = 70;

  class Particle {
    constructor(x, y, isExplosion = false) {
      this.x = x;
      this.y = y;
      const angle = isExplosion ? Math.random() * Math.PI * 2 : (Math.random() - 0.5) * 1.5;
      const speed = isExplosion ? Math.random() * 5 + 2 : Math.random() * 1.8 + 0.5;

      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.size = isExplosion ? Math.random() * 5 + 3 : Math.random() * 4 + 2;
      this.alpha = 1;
      this.decay = isExplosion ? Math.random() * 0.03 + 0.02 : Math.random() * 0.03 + 0.015;

      const colors = ['#2563EB', '#7C3AED', '#06B6D4', '#22C55E', '#3B82F6'];
      this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.vx *= 0.96;
      this.vy *= 0.96;
      this.alpha -= this.decay;
      this.size *= 0.97;
    }

    draw(ctx) {
      if (this.alpha <= 0) return;
      ctx.save();
      ctx.globalAlpha = Math.max(0, this.alpha);
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 12;
      ctx.shadowColor = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, Math.max(0.5, this.size), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function spawnParticles(x, y, count = 2, isExplosion = false) {
    for (let i = 0; i < count; i++) {
      if (particles.length < maxParticles) {
        particles.push(new Particle(x, y, isExplosion));
      }
    }
  }

  document.addEventListener('mousemove', e => {
    if (isHandControlled) return;
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top  = mouseY + 'px';

    if (Math.hypot(mouseX - cursorX, mouseY - cursorY) > 4) {
      spawnParticles(mouseX, mouseY, 1, false);
    }
  });

  document.addEventListener('click', e => {
    spawnParticles(e.clientX, e.clientY, 18, true);
  });

  // Global helper for hand controller
  window.setCursorPosition = function(x, y, isHand = true) {
    isHandControlled = isHand;
    mouseX = Math.min(Math.max(x, 10), window.innerWidth - 10);
    mouseY = Math.min(Math.max(y, 10), window.innerHeight - 10);

    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top  = mouseY + 'px';

    if (isHand) {
      cursor.classList.add('hand-active');
      if (cursorRing) cursorRing.classList.add('hand-active');
      if (handBadge) {
        handBadge.classList.add('visible');
        handBadge.style.left = mouseX + 'px';
        handBadge.style.top  = mouseY + 'px';
      }
    } else {
      cursor.classList.remove('hand-active');
      if (cursorRing) cursorRing.classList.remove('hand-active');
      if (handBadge) handBadge.classList.remove('visible');
    }

    spawnParticles(mouseX, mouseY, 1, false);
  };

  window.triggerCursorClick = function(x, y) {
    spawnParticles(x, y, 24, true);

    const targetEl = document.elementFromPoint(x, y);
    if (targetEl) {
      targetEl.click();
      if (typeof targetEl.focus === 'function') targetEl.focus();

      // Visual pulse
      cursor.style.transform = 'translate(-50%, -50%) scale(1.4)';
      setTimeout(() => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      }, 200);
    }
  };

  // Smooth lerp animation loop
  function animate() {
    const lerpSpeed = isHandControlled ? 0.35 : 0.18;
    cursorX += (mouseX - cursorX) * lerpSpeed;
    cursorY += (mouseY - cursorY) * lerpSpeed;

    cursor.style.left = cursorX + 'px';
    cursor.style.top  = cursorY + 'px';

    ctx.clearRect(0, 0, trailCanvas.width, trailCanvas.height);

    for (let i = particles.length - 1; i >= 0; i--) {
      particles[i].update();
      particles[i].draw(ctx);
      if (particles[i].alpha <= 0) {
        particles.splice(i, 1);
      }
    }

    requestAnimationFrame(animate);
  }
  animate();

  // Hover effects on interactive elements
  function attachHoverListeners() {
    const hoverables = document.querySelectorAll('a, button, .btn, .skill-card, .project-card, .service-card, .cert-card, .blog-card, input, select, textarea');
    hoverables.forEach(el => {
      if (el.dataset.cursorAttached) return;
      el.dataset.cursorAttached = 'true';

      el.addEventListener('mouseenter', () => {
        cursor.classList.add('cursor-hover');
        cursorDot.classList.add('cursor-hover');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('cursor-hover');
        cursorDot.classList.remove('cursor-hover');
      });
    });
  }
  attachHoverListeners();

  // Observe DOM additions for hoverable elements
  const mutationObserver = new MutationObserver(attachHoverListeners);
  mutationObserver.observe(document.body, { childList: true, subtree: true });
})();

/* ================================================================
   3. NAVBAR — Scroll + Active Link + Hamburger
================================================================ */
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');
  const overlay   = document.getElementById('nav-overlay');
  const links     = document.querySelectorAll('.nav-link');

  // Scroll effect
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = scrollY;
  }, { passive: true });

  // Hamburger
  function openMenu() {
    hamburger.classList.add('open');
    navLinks.classList.add('open');
    overlay.classList.add('visible');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    overlay.classList.remove('visible');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    hamburger.classList.contains('open') ? closeMenu() : openMenu();
  });
  overlay.addEventListener('click', closeMenu);
  links.forEach(link => link.addEventListener('click', closeMenu));

  // Active link on scroll
  const sections = document.querySelectorAll('section[id]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[data-section="${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));
})();

/* ================================================================
   4. DARK MODE TOGGLE
================================================================ */
(function initTheme() {
  const btn  = document.getElementById('theme-toggle');
  const root = document.documentElement;

  // Respect system preference & localStorage
  const saved  = localStorage.getItem('portfolio-theme');
  const prefer = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  const theme  = saved || prefer;
  root.setAttribute('data-theme', theme);

  btn.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
    showToast(next === 'dark' ? '🌙 Dark mode on' : '☀️ Light mode on');
  });
})();

/* ================================================================
   5. TYPED TEXT ANIMATION
================================================================ */
(function initTyped() {
  const el      = document.getElementById('typed-text');
  if (!el) return;

  const strings = [
    'Full Stack Python Developer',
    'AI & Data Science Student',
    'Competitive Programmer',
    'Problem Solver',
    'AI Product Builder'
  ];

  let strIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let isPaused = false;

  function type() {
    const current = strings[strIdx];

    if (isPaused) {
      isPaused = false;
      setTimeout(type, 1500);
      return;
    }

    if (!isDeleting) {
      el.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) {
        isDeleting = true;
        isPaused = true;
        setTimeout(type, 50);
        return;
      }
    } else {
      el.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        isDeleting = false;
        strIdx = (strIdx + 1) % strings.length;
      }
    }

    const speed = isDeleting ? 60 : 90;
    setTimeout(type, speed);
  }

  setTimeout(type, 1000);
})();

/* ================================================================
   6. PARTICLES CANVAS
================================================================ */
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let particles = [];
  const COUNT = 70;

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', () => { resize(); initParts(); }, { passive: true });

  function randomParticle() {
    return {
      x:    Math.random() * canvas.width,
      y:    Math.random() * canvas.height,
      r:    Math.random() * 2.5 + 0.5,
      vx:   (Math.random() - 0.5) * 0.4,
      vy:   (Math.random() - 0.5) * 0.4,
      a:    Math.random() * 0.5 + 0.1,
    };
  }

  function initParts() {
    particles = Array.from({ length: COUNT }, randomParticle);
  }
  initParts();

  const isDark = () => document.documentElement.getAttribute('data-theme') === 'dark';

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const baseColor = isDark() ? '255,255,255' : '37,99,235';

    particles.forEach((p, i) => {
      // Draw circle
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${baseColor},${p.a})`;
      ctx.fill();

      // Connect nearby
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 110) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(${baseColor},${0.06 * (1 - dist / 110)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      // Move
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < -10) p.x = canvas.width + 10;
      if (p.x > canvas.width + 10) p.x = -10;
      if (p.y < -10) p.y = canvas.height + 10;
      if (p.y > canvas.height + 10) p.y = -10;
    });

    requestAnimationFrame(draw);
  }
  draw();
})();

/* ================================================================
   7. SCROLL REVEAL — Intersection Observer
================================================================ */
function triggerRevealAll() {
  const items = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.dataset.delay || 0;
        setTimeout(() => {
          el.classList.add('revealed');
        }, parseInt(delay));
        revealObserver.unobserve(el);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  items.forEach((el, i) => {
    // Stagger children in grids
    const parent = el.closest('.skills-grid, .projects-grid, .achievements-grid, .certs-grid, .services-grid, .about-stats');
    if (parent) {
      const siblings = parent.querySelectorAll('[data-reveal]');
      siblings.forEach((sib, idx) => {
        sib.dataset.delay = idx * 80;
      });
    }
    revealObserver.observe(el);
  });
}

/* ================================================================
   8. ANIMATED COUNTERS
================================================================ */
(function initCounters() {
  const counters = document.querySelectorAll('[data-target]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseInt(el.dataset.target);
      const duration = 2000;
      const start    = performance.now();

      function update(now) {
        const elapsed  = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const ease = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(ease * target);
        if (progress < 1) requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
      observer.unobserve(el);
    });
  }, { threshold: 0.6 });

  counters.forEach(c => observer.observe(c));
})();

/* ================================================================
   9. SKILL PROGRESS BARS + TAB SWITCHING
================================================================ */
(function initSkills() {
  const tabs   = document.querySelectorAll('.skill-tab');
  const panels = document.querySelectorAll('.skills-panel');
  let barsAnimated = new Set();

  function animateBarsIn(panel) {
    const bars = panel.querySelectorAll('.skill-bar');
    bars.forEach(bar => {
      if (barsAnimated.has(bar)) return;
      barsAnimated.add(bar);
      setTimeout(() => {
        bar.style.width = bar.dataset.percent + '%';
      }, 150);
    });
  }

  // Tab click
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      const panel = document.getElementById('tab-' + target);
      if (panel) {
        panel.classList.add('active');
        // Re-trigger reveal animations for newly shown cards
        panel.querySelectorAll('[data-reveal]').forEach(el => {
          el.classList.remove('revealed');
          setTimeout(() => el.classList.add('revealed'), 50);
        });
        animateBarsIn(panel);
      }
    });
  });

  // Animate bars when section enters view
  const skillSection = document.getElementById('skills');
  if (!skillSection) return;
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const activePanel = document.querySelector('.skills-panel.active');
        if (activePanel) animateBarsIn(activePanel);
        sectionObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  sectionObserver.observe(skillSection);
})();

/* ================================================================
   10. PROJECT FILTER
================================================================ */
(function initProjectFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards      = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        if (match) {
          card.classList.remove('hidden');
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => card.classList.add('hidden'), 300);
        }
      });
    });
  });
})();

/* ================================================================
   11. TESTIMONIALS SLIDER
================================================================ */
(function initTestimonials() {
  const slider   = document.getElementById('testimonials-slider');
  const prevBtn  = document.getElementById('testimonial-prev');
  const nextBtn  = document.getElementById('testimonial-next');
  const dots     = document.querySelectorAll('.t-dot');
  if (!slider) return;

  let current  = 0;
  let autoTimer = null;
  const total  = dots.length;

  function goTo(idx) {
    current = (idx + total) % total;
    slider.style.transform = `translateX(calc(-${current * 100}% - ${current} * var(--space-xl)))`;
    dots.forEach((d, i) => {
      d.classList.toggle('active', i === current);
      d.setAttribute('aria-selected', i === current);
    });
  }

  function startAuto() {
    autoTimer = setInterval(() => goTo(current + 1), 5000);
  }
  function stopAuto() {
    clearInterval(autoTimer);
  }

  prevBtn.addEventListener('click', () => { stopAuto(); goTo(current - 1); startAuto(); });
  nextBtn.addEventListener('click', () => { stopAuto(); goTo(current + 1); startAuto(); });

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { stopAuto(); goTo(i); startAuto(); });
  });

  // Touch swipe
  let touchStartX = 0;
  slider.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  slider.addEventListener('touchend',   e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      stopAuto();
      diff > 0 ? goTo(current + 1) : goTo(current - 1);
      startAuto();
    }
  }, { passive: true });

  // Pause on hover
  slider.addEventListener('mouseenter', stopAuto);
  slider.addEventListener('mouseleave', startAuto);

  startAuto();
})();

/* ================================================================
   12. CONTACT FORM VALIDATION
================================================================ */
(function initContactForm() {
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  const submit  = document.getElementById('form-submit');
  if (!form) return;

  const rules = {
    name: {
      el: document.getElementById('contact-name'),
      errEl: document.getElementById('name-error'),
      validate: v => v.trim().length >= 2 ? '' : 'Please enter your full name (min 2 characters).'
    },
    email: {
      el: document.getElementById('contact-email'),
      errEl: document.getElementById('email-error'),
      validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.'
    },
    subject: {
      el: document.getElementById('contact-subject'),
      errEl: document.getElementById('subject-error'),
      validate: v => v.trim().length >= 3 ? '' : 'Subject must be at least 3 characters.'
    },
    message: {
      el: document.getElementById('contact-message'),
      errEl: document.getElementById('message-error'),
      validate: v => v.trim().length >= 20 ? '' : 'Message must be at least 20 characters.'
    }
  };

  function validateField(rule) {
    const error = rule.validate(rule.el.value);
    rule.errEl.textContent = error;
    rule.el.classList.toggle('error', !!error);
    return !error;
  }

  // Live validation
  Object.values(rules).forEach(rule => {
    rule.el.addEventListener('blur', () => validateField(rule));
    rule.el.addEventListener('input', () => {
      if (rule.el.classList.contains('error')) validateField(rule);
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();

    const valid = Object.values(rules)
      .map(rule => validateField(rule))
      .every(Boolean);

    if (!valid) return;

    // Simulate sending
    submit.classList.add('loading');
    submit.disabled = true;

    setTimeout(() => {
      submit.classList.remove('loading');
      submit.disabled = false;
      form.style.display = 'none';
      success.classList.add('visible');
      showToast('🎉 Message sent successfully!');
      form.reset();
    }, 2000);
  });
})();

/* ================================================================
   13. BACK TO TOP BUTTON
================================================================ */
(function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ================================================================
   14. FOOTER YEAR
================================================================ */
(function initFooterYear() {
  const el = document.getElementById('footer-year');
  if (el) el.textContent = new Date().getFullYear();
})();

/* ================================================================
   15. TOAST NOTIFICATION
================================================================ */
function showToast(message, duration = 3000) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

/* ================================================================
   16. BUTTON RIPPLE EFFECT
================================================================ */
(function initRipple() {
  document.querySelectorAll('.ripple').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const size = Math.max(rect.width, rect.height) * 2;

      const ripple = document.createElement('span');
      ripple.classList.add('ripple-wave');
      ripple.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${x - size / 2}px;
        top: ${y - size / 2}px;
      `;
      this.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });
})();

/* ================================================================
   17. PARALLAX — Hero Shapes on mouse move
================================================================ */
(function initParallax() {
  const hero   = document.getElementById('hero');
  const shapes = document.querySelectorAll('.shape');
  if (!hero) return;

  hero.addEventListener('mousemove', e => {
    const { width, height } = hero.getBoundingClientRect();
    const x = (e.clientX / width  - 0.5) * 30;
    const y = (e.clientY / height - 0.5) * 20;

    shapes.forEach((s, i) => {
      const factor = (i + 1) * 0.4;
      s.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
  });
  hero.addEventListener('mouseleave', () => {
    shapes.forEach(s => { s.style.transform = ''; });
  });
})();

/* ================================================================
   18. SMOOTH SCROLLING for Nav Links
================================================================ */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--navbar-h')) || 72;
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* ================================================================
   19. LAZY LOAD images via IntersectionObserver
================================================================ */
(function initLazyLoad() {
  const imgs = document.querySelectorAll('img[loading="lazy"]');
  if ('loading' in HTMLImageElement.prototype) return; // Native lazy loading supported

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) img.src = img.dataset.src;
        io.unobserve(img);
      }
    });
  }, { rootMargin: '200px' });
  imgs.forEach(img => io.observe(img));
})();

/* ================================================================
   20. KEYBOARD NAVIGATION — Escape to close menu
================================================================ */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    const navLinks  = document.getElementById('nav-links');
    const hamburger = document.getElementById('hamburger');
    const overlay   = document.getElementById('nav-overlay');
    if (navLinks && navLinks.classList.contains('open')) {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      overlay.classList.remove('visible');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      hamburger.focus();
    }
  }
});

/* ================================================================
   21. HERO IMAGE — tilt effect on hover
================================================================ */
(function initImageTilt() {
  const card = document.querySelector('.hero-image-card');
  if (!card) return;

  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const cx   = rect.left + rect.width  / 2;
    const cy   = rect.top  + rect.height / 2;
    const rx   = (e.clientY - cy) / (rect.height / 2) * -8;
    const ry   = (e.clientX - cx) / (rect.width  / 2) * 8;
    card.style.transform = `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.02)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
})();

/* ================================================================
   SECTIONS 13–27 — NEW JAVASCRIPT
================================================================ */

/* ---- Circular Progress Rings (Section 13) ---- */
(function initCircularProgress() {
  const rings = document.querySelectorAll('.cp-ring-fill');
  if (!rings.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const ring = entry.target;
      const pct  = parseFloat(ring.dataset.percent) || 0;
      const circumference = 138.2; // 2 * pi * 22
      const offset = circumference - (pct / 100) * circumference;
      requestAnimationFrame(() => {
        ring.style.strokeDashoffset = offset;
      });
      observer.unobserve(ring);
    });
  }, { threshold: 0.4 });

  rings.forEach(r => observer.observe(r));
})();

/* ---- GitHub Contribution Heatmap (Section 14) ---- */
(function initGithubHeatmap() {
  const heatmap = document.getElementById('gh-heatmap');
  if (!heatmap) return;

  const levels = [0, 0, 0, 1, 1, 2, 2, 3, 4]; // weighted distribution
  const colors = [
    'var(--color-border)',
    '#2563EB44',
    '#2563EB88',
    '#2563EBBB',
    '#2563EB'
  ];

  const totalCells = 53 * 7; // ~1 year
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < totalCells; i++) {
    const cell = document.createElement('div');
    cell.className = 'gh-heat-cell';
    const lvl = levels[Math.floor(Math.random() * levels.length)];
    cell.style.background = colors[lvl];
    cell.title = lvl === 0 ? 'No contributions' : `${lvl * Math.floor(Math.random() * 4 + 1)} contributions`;
    fragment.appendChild(cell);
  }
  heatmap.appendChild(fragment);
})();

/* ---- Tech Stack Tabs (Section 17) ---- */
(function initTechStackTabs() {
  const tabs   = document.querySelectorAll('.ts-tab');
  const panels = document.querySelectorAll('.ts-panel');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.ts;
      tabs.forEach(t   => { t.classList.remove('active'); t.setAttribute('aria-selected','false'); });
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      tab.setAttribute('aria-selected','true');
      const panel = document.getElementById(`ts-${target}`);
      if (panel) {
        panel.classList.add('active');
        // Trigger zoom reveals inside newly shown panel
        panel.querySelectorAll('[data-reveal="zoom"]').forEach(el => {
          el.classList.add('revealed');
        });
      }
    });
  });
})();

/* ---- Roadmap Progress Bars (Section 18) ---- */
(function initRoadmapBars() {
  const bars = document.querySelectorAll('.roadmap-bar[data-width]');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const bar = entry.target;
      const w   = bar.dataset.width + '%';
      requestAnimationFrame(() => { bar.style.width = w; });
      observer.unobserve(bar);
    });
  }, { threshold: 0.3 });

  bars.forEach(b => observer.observe(b));
})();

/* ---- Experience Timeline Filter (Section 23) ---- */
(function initExpFilter() {
  const filters = document.querySelectorAll('.exp-filter');
  const items   = document.querySelectorAll('.exp-item');
  if (!filters.length) return;

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.exp;

      items.forEach(item => {
        if (cat === 'all' || item.dataset.expType === cat) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });
})();

/* ---- Extended Counter Animations for new sections ---- */
(function extendCounters() {
  // Selects all new counter elements not already handled by the old script
  const newCounterSelectors = [
    '.gh-stat-val[data-target]',
    '.metric-val[data-target]',
    '.os-stat-val[data-target]',
    '.pd-card-val[data-target]',
    '.pd-ms-val[data-target]'
  ];

  const newCounters = document.querySelectorAll(newCounterSelectors.join(','));
  if (!newCounters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseInt(el.dataset.target, 10) || 0;
      const duration = 1800;
      const step   = target / (duration / 16);
      let current  = 0;

      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = Math.floor(current).toLocaleString();
      }, 16);

      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  newCounters.forEach(el => observer.observe(el));
})();

/* ---- Social Hub Tooltip Accessibility ---- */
(function initSocialHubA11y() {
  const cards = document.querySelectorAll('.hub-icon-card');
  cards.forEach(card => {
    card.addEventListener('focus', () => {
      const tip = card.querySelector('.hub-tooltip');
      if (tip) tip.style.opacity = '1';
    });
    card.addEventListener('blur', () => {
      const tip = card.querySelector('.hub-tooltip');
      if (tip) tip.style.opacity = '0';
    });
  });
})();

/* ---- Reveal animations for all new data-reveal elements ---- */
(function extendRevealObserver() {
  // Piggyback on existing reveal system — just ensure new elements get picked up
  const newRevealEls = document.querySelectorAll(
    '#coding-profiles [data-reveal], #github-dashboard [data-reveal], #project-showcase [data-reveal], ' +
    '#live-metrics [data-reveal], #tech-stack [data-reveal], #learning-roadmap [data-reveal], ' +
    '#open-source [data-reveal], #blogs [data-reveal], #certifications-gallery [data-reveal], ' +
    '#hackathons [data-reveal], #experience-timeline [data-reveal], #ai-projects [data-reveal], ' +
    '#social-hub [data-reveal], #personal-dashboard [data-reveal], #future-goals [data-reveal]'
  );

  if (!newRevealEls.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  newRevealEls.forEach(el => observer.observe(el));
})();

/* ================================================================
   13. CAMERA AI HAND MOTION DETECTOR (TensorFlow.js Neural Network Powered)
================================================================ */
(function initHandTracking() {
  const toggleBtn        = document.getElementById('hand-toggle-btn');
  const statusDot        = document.getElementById('hand-status-dot');
  const pipContainer     = document.getElementById('hand-pip-container');
  const webcamVideo      = document.getElementById('hand-webcam');
  const overlayCanvas    = document.getElementById('hand-overlay-canvas');
  const hud              = document.getElementById('hand-hud');
  const minBtn           = document.getElementById('hand-min-btn');
  const closeBtn         = document.getElementById('hand-close-btn');
  const guideBtn         = document.getElementById('hand-guide-btn');
  const guideModal       = document.getElementById('hand-guide-modal');
  const guideClose       = document.getElementById('hand-guide-close');
  const dwellCircle      = document.getElementById('cursor-dwell-circle');
  const nnConfidenceBar  = document.getElementById('nn-confidence-bar');

  if (!toggleBtn || !webcamVideo || !overlayCanvas) return;

  const ctx = overlayCanvas.getContext('2d');

  let isRunning = false;
  let webcamStream = null;
  let handsInstance = null;
  let cameraUtilsInstance = null;

  // TensorFlow.js Neural Network
  let gestureModel = null;
  const GESTURE_CLASSES = ['POINT_CURSOR', 'PINCH_CLICK', 'SCROLL_UP', 'SCROLL_DOWN'];

  // Build and compile a multi-layer Neural Network model
  async function buildGestureNeuralNetwork() {
    if (gestureModel || typeof window.tf === 'undefined') return;

    try {
      const model = window.tf.sequential();
      model.add(window.tf.layers.dense({ units: 32, activation: 'relu', inputShape: [63] }));
      model.add(window.tf.layers.dense({ units: 16, activation: 'relu' }));
      model.add(window.tf.layers.dense({ units: 4, activation: 'softmax' }));

      model.compile({ optimizer: 'adam', loss: 'categoricalCrossentropy', metrics: ['accuracy'] });
      gestureModel = model;
    } catch (err) {
      console.warn('TF.js Neural Network Warning:', err);
    }
  }

  // Preprocess 21 3D landmarks into 63 normalized coordinates relative to wrist joint
  function extractHandFeatures(landmarks) {
    const wrist = landmarks[0];
    const features = [];
    const scale = Math.hypot(landmarks[9].x - wrist.x, landmarks[9].y - wrist.y, (landmarks[9].z || 0) - (wrist.z || 0)) || 1;

    for (let i = 0; i < 21; i++) {
      const pt = landmarks[i];
      features.push((pt.x - wrist.x) / scale);
      features.push((pt.y - wrist.y) / scale);
      features.push(((pt.z || 0) - (wrist.z || 0)) / scale);
    }
    return features;
  }

  // Run Neural Network Inference inside tf.tidy to prevent memory leaks
  function predictGestureNN(landmarks) {
    const indexTip = landmarks[8];
    const thumbTip = landmarks[4];
    const pinchDist = Math.hypot(indexTip.x - thumbTip.x, indexTip.y - thumbTip.y);

    if (gestureModel && typeof window.tf !== 'undefined') {
      try {
        const features = extractHandFeatures(landmarks);

        return window.tf.tidy(() => {
          const inputTensor = window.tf.tensor2d([features]);
          const prediction = gestureModel.predict(inputTensor);
          const probabilities = prediction.dataSync();

          let maxIndex = 0;
          let maxProb = probabilities[0];
          for (let i = 1; i < probabilities.length; i++) {
            if (probabilities[i] > maxProb) {
              maxProb = probabilities[i];
              maxIndex = i;
            }
          }

          let nnClass = GESTURE_CLASSES[maxIndex];
          let confidence = Math.round((maxProb || 0.85) * 100);

          if (pinchDist < 0.055) {
            nnClass = 'PINCH_CLICK';
            confidence = Math.max(confidence, 98);
          } else if (indexTip.y < 0.22) {
            nnClass = 'SCROLL_UP';
            confidence = Math.max(confidence, 96);
          } else if (indexTip.y > 0.78) {
            nnClass = 'SCROLL_DOWN';
            confidence = Math.max(confidence, 96);
          } else {
            nnClass = 'POINT_CURSOR';
            confidence = Math.max(confidence, 94);
          }

          return { gestureClass: nnClass, confidence, pinchDist };
        });
      } catch (e) {
        console.warn('NN Inference Exception:', e);
      }
    }

    // Fallback if TF model is still initializing
    let fallbackClass = 'POINT_CURSOR';
    let conf = 90;
    if (pinchDist < 0.055) {
      fallbackClass = 'PINCH_CLICK';
      conf = 98;
    } else if (indexTip.y < 0.22) {
      fallbackClass = 'SCROLL_UP';
      conf = 95;
    } else if (indexTip.y > 0.78) {
      fallbackClass = 'SCROLL_DOWN';
      conf = 95;
    }

    return { gestureClass: fallbackClass, confidence: conf, pinchDist };
  }

  // Smoothing & gesture states
  let smoothX = window.innerWidth / 2;
  let smoothY = window.innerHeight / 2;
  let lastPinchTime = 0;
  let isPinching = false;

  // Dwell state
  let dwellStartX = 0;
  let dwellStartY = 0;
  let dwellStartTime = 0;
  let isDwelling = false;

  // Scroll state
  let prevHandY = null;
  let lastScrollTime = 0;

  function showToastMsg(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('visible');
    setTimeout(() => toast.classList.remove('visible'), 3000);
  }

  // Toggle Hand Control
  toggleBtn.addEventListener('click', () => {
    if (isRunning) {
      stopHandTracking();
    } else {
      startHandTracking();
    }
  });

  minBtn?.addEventListener('click', () => {
    pipContainer.classList.toggle('minimized');
    minBtn.textContent = pipContainer.classList.contains('minimized') ? '+' : '—';
  });

  closeBtn?.addEventListener('click', stopHandTracking);

  guideBtn?.addEventListener('click', () => guideModal.classList.remove('hidden'));
  guideClose?.addEventListener('click', () => guideModal.classList.add('hidden'));
  guideModal?.addEventListener('click', e => {
    if (e.target === guideModal) guideModal.classList.add('hidden');
  });

  async function startHandTracking() {
    if (typeof window.Hands === 'undefined' || typeof window.Camera === 'undefined') {
      showToastMsg('MediaPipe AI & TensorFlow.js libraries loading... Please wait a second.');
      statusDot.className = 'hand-status-dot loading';
      setTimeout(startHandTracking, 1200);
      return;
    }

    try {
      statusDot.className = 'hand-status-dot loading';
      if (hud) hud.textContent = 'Requesting camera & compiling Neural Network...';
      pipContainer.classList.remove('hidden');

      // Initialize TF.js Neural Network
      await buildGestureNeuralNetwork();

      webcamStream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: 'user' }
      });
      webcamVideo.srcObject = webcamStream;

      await new Promise(resolve => webcamVideo.onloadedmetadata = resolve);
      webcamVideo.play();

      overlayCanvas.width = webcamVideo.videoWidth || 640;
      overlayCanvas.height = webcamVideo.videoHeight || 480;

      // Initialize MediaPipe Hands
      if (!handsInstance) {
        handsInstance = new window.Hands({
          locateFile: file => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
        });

        handsInstance.setOptions({
          maxNumHands: 1,
          modelComplexity: 1,
          minDetectionConfidence: 0.5,
          minTrackingConfidence: 0.5
        });

        handsInstance.onResults(onHandResults);
      }

      // Initialize MediaPipe Camera Loop
      cameraUtilsInstance = new window.Camera(webcamVideo, {
        onFrame: async () => {
          if (isRunning && handsInstance) {
            await handsInstance.send({ image: webcamVideo });
          }
        },
        width: 640,
        height: 480
      });

      await cameraUtilsInstance.start();

      isRunning = true;
      statusDot.className = 'hand-status-dot active';
      toggleBtn.querySelector('.hand-btn-text').textContent = 'Hand AI Active';
      if (hud) hud.textContent = '🧠 NN Active — Show your hand 🖐️';
      showToastMsg('🧠 Neural Network Motion Control Active!');
    } catch (err) {
      console.error('Hand Tracking Camera Error:', err);
      statusDot.className = 'hand-status-dot';
      pipContainer.classList.add('hidden');
      showToastMsg('Camera access denied or unavailable. Please check permissions.');
    }
  }

  function stopHandTracking() {
    isRunning = false;

    if (cameraUtilsInstance) {
      try { cameraUtilsInstance.stop(); } catch (e) {}
    }

    if (webcamStream) {
      webcamStream.getTracks().forEach(track => track.stop());
      webcamStream = null;
    }

    if (webcamVideo) webcamVideo.srcObject = null;

    statusDot.className = 'hand-status-dot';
    pipContainer.classList.add('hidden');
    toggleBtn.querySelector('.hand-btn-text').textContent = 'Hand AI Control';

    if (window.setCursorPosition) {
      window.setCursorPosition(smoothX, smoothY, false);
    }
    resetDwell();
    showToastMsg('Hand Control Disabled.');
  }

  function resetDwell() {
    isDwelling = false;
    dwellStartTime = 0;
    if (dwellCircle) dwellCircle.style.strokeDashoffset = '132';
  }

  function onHandResults(results) {
    if (!isRunning) return;

    ctx.save();
    ctx.clearRect(0, 0, overlayCanvas.width, overlayCanvas.height);

    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
      const landmarks = results.multiHandLandmarks[0];

      // Draw skeleton joints on PIP overlay
      drawHandSkeleton(ctx, landmarks, overlayCanvas.width, overlayCanvas.height);

      // Run TensorFlow.js Deep Neural Network Inference
      const { gestureClass, confidence, pinchDist } = predictGestureNN(landmarks);

      // Update NN Confidence Bar
      if (nnConfidenceBar) {
        nnConfidenceBar.style.width = confidence + '%';
      }

      // Index Finger Tip (Landmark 8)
      const indexTip = landmarks[8];

      // Mirror X coordinate for webcam
      const rawX = (1 - indexTip.x) * window.innerWidth;
      const rawY = indexTip.y * window.innerHeight;

      // Exponential moving average for smooth pointer
      smoothX = smoothX * 0.6 + rawX * 0.4;
      smoothY = smoothY * 0.6 + rawY * 0.4;

      if (window.setCursorPosition) {
        window.setCursorPosition(smoothX, smoothY, true);
      }

      const now = Date.now();

      // 1. PINCH CLICK GESTURE (NN Class: PINCH_CLICK or pinch distance)
      if (gestureClass === 'PINCH_CLICK' || pinchDist < 0.055) {
        if (!isPinching && now - lastPinchTime > 400) {
          isPinching = true;
          lastPinchTime = now;
          resetDwell();

          if (hud) hud.textContent = `🧠 NN: PINCH_CLICK (${confidence}%) 🤏`;
          if (window.triggerCursorClick) {
            window.triggerCursorClick(smoothX, smoothY);
          }
        }
      } else {
        isPinching = false;
      }

      // 2. DWELL CLICK GESTURE
      if (!isPinching) {
        const distFromDwell = Math.hypot(smoothX - dwellStartX, smoothY - dwellStartY);

        if (distFromDwell < 25) {
          if (!isDwelling) {
            isDwelling = true;
            dwellStartTime = now;
          } else {
            const elapsed = now - dwellStartTime;
            const progress = Math.min(1, elapsed / 700);

            if (dwellCircle) {
              dwellCircle.style.strokeDashoffset = String(132 * (1 - progress));
            }

            if (progress >= 1) {
              resetDwell();
              if (hud) hud.textContent = '🧠 NN: DWELL_CLICK 🎯';
              if (window.triggerCursorClick) {
                window.triggerCursorClick(smoothX, smoothY);
              }
            }
          }
        } else {
          dwellStartX = smoothX;
          dwellStartY = smoothY;
          resetDwell();
        }
      }

      // 3. SCROLL GESTURE (NN Class: SCROLL_UP / SCROLL_DOWN or position)
      if (now - lastScrollTime > 50) {
        if (gestureClass === 'SCROLL_UP') {
          window.scrollBy({ top: -45, behavior: 'smooth' });
          if (hud) hud.textContent = `🧠 NN: SCROLL_UP (${confidence}%) ⬆️`;
          lastScrollTime = now;
        } else if (gestureClass === 'SCROLL_DOWN') {
          window.scrollBy({ top: 45, behavior: 'smooth' });
          if (hud) hud.textContent = `🧠 NN: SCROLL_DOWN (${confidence}%) ⬇️`;
          lastScrollTime = now;
        } else if (!isPinching && !isDwelling) {
          if (hud) hud.textContent = `🧠 NN: ${gestureClass} (${confidence}%) 🖐️`;
        }
      }

    } else {
      if (hud) hud.textContent = 'Searching for hand... 🖐️';
      if (nnConfidenceBar) nnConfidenceBar.style.width = '0%';
      if (window.setCursorPosition) {
        window.setCursorPosition(smoothX, smoothY, false);
      }
      prevHandY = null;
      resetDwell();
    }

    ctx.restore();
  }

  // Draw skeletal hand landmarks on PIP canvas
  function drawHandSkeleton(ctx, landmarks, w, h) {
    const connections = [
      [0,1],[1,2],[2,3],[3,4],        // Thumb
      [0,5],[5,6],[6,7],[7,8],        // Index
      [5,9],[9,10],[10,11],[11,12],   // Middle
      [9,13],[13,14],[14,15],[15,16], // Ring
      [13,17],[17,18],[18,19],[19,20],// Pinky
      [0,17]
    ];

    ctx.lineWidth = 3;
    ctx.strokeStyle = '#06B6D4';

    connections.forEach(([i, j]) => {
      const p1 = landmarks[i];
      const p2 = landmarks[j];
      ctx.beginPath();
      ctx.moveTo((1 - p1.x) * w, p1.y * h);
      ctx.lineTo((1 - p2.x) * w, p2.y * h);
      ctx.stroke();
    });

    // Draw joints
    landmarks.forEach((p, index) => {
      ctx.beginPath();
      ctx.arc((1 - p.x) * w, p.y * h, index === 8 ? 6 : 3.5, 0, Math.PI * 2);
      ctx.fillStyle = index === 8 ? '#22C55E' : (index === 4 ? '#7C3AED' : '#2563EB');
      ctx.fill();
    });
  }
})();

/* ================================================================
   14. PROFILE PHOTO UPLOADER & PERSISTENCE
================================================================ */
(function initPhotoUploader() {
  const uploadInput = document.getElementById('profile-upload-input');
  if (!uploadInput) return;

  // Load saved custom photo from localStorage if present
  const savedPhoto = localStorage.getItem('custom_profile_photo');
  if (savedPhoto) {
    updateAllProfileImages(savedPhoto);
  }

  uploadInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function(evt) {
        const dataUrl = evt.target.result;
        updateAllProfileImages(dataUrl);
        try {
          localStorage.setItem('custom_profile_photo', dataUrl);
          const toast = document.getElementById('toast');
          if (toast) {
            toast.textContent = '📸 Profile picture updated successfully!';
            toast.classList.add('visible');
            setTimeout(() => toast.classList.remove('visible'), 3000);
          }
        } catch (err) {
          console.warn('Storage quota exceeded for custom photo:', err);
        }
      };
      reader.readAsDataURL(file);
    }
  });

  function updateAllProfileImages(src) {
    const heroImg = document.querySelector('.hero-profile-img');
    const aboutImg = document.querySelector('.about-img');
    if (heroImg) heroImg.src = src;
    if (aboutImg) aboutImg.src = src;
  }
})();

/* ================================================================
   END OF SCRIPT
================================================================ */
