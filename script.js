/* ═══════════════════════════════════════════════════════════════
   NOUHAILA CHNOUI — PORTFOLIO JAVASCRIPT
   Features: Typed text, Theme toggle, Scroll effects,
             Skill bar animation, Scroll reveal, Contact form
   ═══════════════════════════════════════════════════════════════ */

'use strict';

/* ─── 1. TYPED ROLE ANIMATION ─────────────────────────────────── */
(function initTyped() {
  const roles = [
    'full-stack web apps.',
    'e-commerce platforms.',
    'REST APIs that scale.',
    'clean, fast interfaces.',
    'Laravel & Django solutions.',
    'your next project. 🚀',
  ];

  const el = document.getElementById('typedRole');
  if (!el) return;

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let isPaused = false;

  function type() {
    const current = roles[roleIdx];

    if (isPaused) {
      isPaused = false;
      setTimeout(type, 1200);
      return;
    }

    if (!isDeleting) {
      // Typing forward
      el.textContent = current.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        isPaused = true;
        isDeleting = true;
      }
      setTimeout(type, 80);
    } else {
      // Deleting
      el.textContent = current.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
      }
      setTimeout(type, 45);
    }
  }

  // Small delay before starting
  setTimeout(type, 900);
})();


/* ─── 2. NAVBAR — SCROLL & ACTIVE LINK ───────────────────────── */
(function initNavbar() {
  const nav = document.getElementById('mainNav');
  const navLinks = document.querySelectorAll('#mainNav .nav-link');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    // Add scrolled class for compact nav
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }

    // Highlight active section link
    const scrollPos = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < bottom) {
        navLinks.forEach(link => link.classList.remove('active'));
        const activeLink = document.querySelector(`#mainNav a[href="#${id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // Close mobile menu on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      const bsCollapse = document.getElementById('navMenu');
      const collapse = bootstrap.Collapse.getInstance(bsCollapse);
      if (collapse) collapse.hide();
    });
  });
})();


/* ─── 3. DARK / LIGHT THEME TOGGLE ───────────────────────────── */
(function initTheme() {
  const btn  = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');
  const html = document.documentElement;

  // Load saved preference or system preference
  const saved = localStorage.getItem('nc-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = saved || (prefersDark ? 'dark' : 'light');

  applyTheme(initial);

  btn.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('nc-theme', theme);
    if (theme === 'dark') {
      icon.className = 'bi bi-moon-stars-fill';
    } else {
      icon.className = 'bi bi-sun-fill';
    }
  }
})();


/* ─── 4. BACK TO TOP BUTTON ───────────────────────────────────── */
(function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();


/* ─── 5. SCROLL REVEAL (Intersection Observer) ────────────────── */
(function initScrollReveal() {
  const items = document.querySelectorAll(
    '.glass-card, .reveal-item, .project-card, .cert-card, .skill-category, .stat-card'
  );

  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger sibling reveals slightly
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, (entry.target.dataset.delay || 0));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  items.forEach((el, idx) => {
    // Add base animation class
    el.classList.add('reveal-item');
    // Stagger cards in the same row
    el.dataset.delay = (idx % 4) * 80;
    observer.observe(el);
  });
})();


/* ─── 6. SKILL BAR ANIMATION ──────────────────────────────────── */
(function initSkillBars() {
  const bars = document.querySelectorAll('.sb-fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const targetWidth = bar.dataset.width || '0';
        // Small delay so the reveal + bar animation feel separate
        setTimeout(() => {
          bar.style.width = targetWidth + '%';
        }, 200);
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.5 });

  bars.forEach(bar => observer.observe(bar));
})();


/* ─── 7. CONTACT FORM ─────────────────────────────────────────── */
(function initContactForm() {
  const sendBtn  = document.getElementById('sendMessageBtn');
  const feedback = document.getElementById('formFeedback');

  if (!sendBtn) return;

  sendBtn.addEventListener('click', () => {
    const name    = document.getElementById('contactName')?.value.trim();
    const email   = document.getElementById('contactEmail')?.value.trim();
    const subject = document.getElementById('contactSubject')?.value.trim();
    const message = document.getElementById('contactMessage')?.value.trim();

    // Simple validation
    if (!name || !email || !subject || !message) {
      showFeedback('error', 'Please fill in all fields before sending.');
      return;
    }
    if (!isValidEmail(email)) {
      showFeedback('error', 'Please enter a valid email address.');
      return;
    }

    // Compose mailto link as the form action (no backend needed)
    const body = encodeURIComponent(
      `Hi Nouhaila,\n\nName: ${name}\nEmail: ${email}\n\n${message}`
    );
    const mailtoUrl = `mailto:nouhailachnoui@icloud.com?subject=${encodeURIComponent(subject)}&body=${body}`;

    sendBtn.disabled = true;
    sendBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status"></span>Opening mail client...';

    setTimeout(() => {
      window.location.href = mailtoUrl;
      sendBtn.disabled = false;
      sendBtn.innerHTML = '<i class="bi bi-send me-2"></i>Send Message';
      showFeedback('success', '✓ Mail client opened — hit send and I\'ll get back to you within 24h!');
      // Clear form
      ['contactName','contactEmail','contactSubject','contactMessage'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
    }, 800);
  });

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showFeedback(type, message) {
    if (!feedback) return;
    feedback.style.display = 'block';
    feedback.innerHTML = `
      <div class="alert ${type === 'success' ? 'alert-success' : 'alert-danger'} py-2 px-3 rounded-3 border-0" 
           style="background: ${type === 'success' ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)'}; 
                  color: ${type === 'success' ? '#4ade80' : '#f87171'}; 
                  border: 1px solid ${type === 'success' ? 'rgba(34,197,94,0.25)' : 'rgba(239,68,68,0.25)'} !important;
                  font-size: 0.88rem;">
        ${message}
      </div>`;
    // Auto-hide after 5s
    setTimeout(() => { feedback.style.display = 'none'; }, 5000);
  }
})();


/* ─── 8. SMOOTH SCROLL FOR ALL ANCHOR LINKS ───────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();


/* ─── 9. HERO CODE CARD GLOW ON HOVER ────────────────────────── */
(function initHeroCard() {
  const card = document.querySelector('.hero-code-card');
  if (!card) return;

  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--glow-x', x + '%');
    card.style.setProperty('--glow-y', y + '%');
  });
})();
