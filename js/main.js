/* ============================================================
   VOE NETTOYAGE — main.js
   Interactions: Menu off-canvas · Header scroll · Scroll reveal
   · Form validation · Lazy images · Smooth scroll
   ============================================================ */

(function () {
  'use strict';

  /* ── DOM refs ─────────────────────────────────────────────── */
  const header          = document.getElementById('header');
  const hamburger       = document.querySelector('.nav-hamburger');
  const sidebar         = document.getElementById('sidebar');
  const sidebarOverlay  = document.getElementById('sidebar-overlay');
  const sidebarClose    = document.querySelector('.sidebar-close');
  const contactForm     = document.getElementById('contact-form');
  const formSuccess     = document.querySelector('.form-success');

  /* ── Header scroll effect ─────────────────────────────────── */
  if (header) {
    const handleScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  /* ── Off-canvas sidebar ───────────────────────────────────── */
  function openSidebar() {
    sidebar?.classList.add('open');
    sidebarOverlay?.classList.add('open');
    hamburger?.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    sidebar?.classList.remove('open');
    sidebarOverlay?.classList.remove('open');
    hamburger?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger?.addEventListener('click', () => {
    const isOpen = sidebar?.classList.contains('open');
    isOpen ? closeSidebar() : openSidebar();
  });

  sidebarOverlay?.addEventListener('click', closeSidebar);
  sidebarClose?.addEventListener('click', closeSidebar);

  // Close sidebar on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSidebar();
  });

  // Close sidebar when a link inside is clicked
  sidebar?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeSidebar);
  });

  /* ── Swipe to close sidebar (touch) ──────────────────────── */
  let touchStartX = 0;
  sidebar?.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });
  sidebar?.addEventListener('touchend', (e) => {
    const dx = touchStartX - e.changedTouches[0].clientX;
    if (dx > 60) closeSidebar();
  }, { passive: true });

  /* ── Active nav link ──────────────────────────────────────── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('a[data-nav]').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ── Scroll reveal (IntersectionObserver) ─────────────────── */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ── Lazy images ──────────────────────────────────────────── */
  const lazyImages = document.querySelectorAll('img[data-src]');
  if (lazyImages.length > 0) {
    const imgObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            if (img.dataset.srcset) img.srcset = img.dataset.srcset;
            img.removeAttribute('data-src');
            imgObserver.unobserve(img);
          }
        });
      },
      { rootMargin: '200px' }
    );
    lazyImages.forEach(img => imgObserver.observe(img));
  }

  /* ── Smooth scroll for anchor links ──────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const headerHeight = header?.offsetHeight || 80;
        const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ── Contact form validation & submission ─────────────────── */
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      // Clear previous errors
      contactForm.querySelectorAll('.form-error').forEach(el => el.remove());
      contactForm.querySelectorAll('.form-input, .form-select, .form-textarea').forEach(el => {
        el.style.borderColor = '';
        el.style.boxShadow = '';
      });

      // Validate required fields
      contactForm.querySelectorAll('[required]').forEach(field => {
        const value = field.value.trim();
        if (!value) {
          showFieldError(field, 'Ce champ est requis.');
          valid = false;
        }
      });

      // Validate email format
      const emailField = contactForm.querySelector('input[type="email"]');
      if (emailField && emailField.value.trim()) {
        const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRe.test(emailField.value.trim())) {
          showFieldError(emailField, 'Adresse email invalide.');
          valid = false;
        }
      }

      // Validate phone format if filled
      const phoneField = contactForm.querySelector('input[type="tel"]');
      if (phoneField && phoneField.value.trim()) {
        const phoneRe = /^[\d\s+\-().]{8,}$/;
        if (!phoneRe.test(phoneField.value.trim())) {
          showFieldError(phoneField, 'Numéro de téléphone invalide.');
          valid = false;
        }
      }

      // Validate RGPD checkbox
      const rgpdCheck = contactForm.querySelector('input[name="rgpd"]');
      if (rgpdCheck && !rgpdCheck.checked) {
        showFieldError(rgpdCheck, 'Veuillez accepter la politique de confidentialité.');
        valid = false;
      }

      if (valid) {
        // Simulate form submission
        const submitBtn = contactForm.querySelector('[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = 'Envoi en cours…';
        submitBtn.disabled = true;

        setTimeout(() => {
          contactForm.reset();
          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;
          if (formSuccess) {
            formSuccess.style.display = 'block';
            setTimeout(() => { formSuccess.style.display = 'none'; }, 6000);
          }
        }, 1200);
      }
    });

    function showFieldError(field, message) {
      field.style.borderColor = '#EF4444';
      field.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.15)';
      const error = document.createElement('span');
      error.className = 'form-error';
      error.style.cssText = 'display:block;font-size:0.75rem;color:#EF4444;margin-top:0.25rem;font-weight:500;';
      error.textContent = message;
      field.parentNode.appendChild(error);
    }
  }

  /* ── Nav dropdown keyboard accessibility ──────────────────── */
  document.querySelectorAll('.nav-dropdown').forEach(dropdown => {
    const trigger = dropdown.querySelector('a');
    const menu = dropdown.querySelector('.nav-dropdown-menu');
    if (!trigger || !menu) return;

    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const isOpen = menu.style.opacity === '1';
        menu.style.opacity = isOpen ? '0' : '1';
        menu.style.visibility = isOpen ? 'hidden' : 'visible';
        menu.style.transform = isOpen ? 'translateX(-50%) translateY(6px)' : 'translateX(-50%) translateY(0)';
      }
      if (e.key === 'Escape') {
        menu.style.opacity = '0';
        menu.style.visibility = 'hidden';
      }
    });
  });

  /* ── Staggered reveal for grid items ─────────────────────── */
  document.querySelectorAll('.services-bento, .features-grid, .values-grid, .sub-services, .steps-grid').forEach(grid => {
    const children = Array.from(grid.children);
    children.forEach((child, i) => {
      child.classList.add('reveal');
      if (i % 4 === 1) child.classList.add('reveal-delay-1');
      if (i % 4 === 2) child.classList.add('reveal-delay-2');
      if (i % 4 === 3) child.classList.add('reveal-delay-3');
      revealObserver.observe(child);
    });
  });

})();
