// main.js — Landing page interactions
(() => {
  'use strict';

  // ============================================
  // UTILITIES
  // ============================================
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  // ============================================
  // HEADER SCROLL EFFECT
  // ============================================
  const header = $('#header') || $('.header');
  if (header) {
    let lastScroll = 0;
    const onScroll = () => {
      const y = window.scrollY;
      header.classList.toggle('scrolled', y > 20);
      lastScroll = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ============================================
  // MOBILE NAV TOGGLE
  // ============================================
  const navToggle = $('.nav-toggle');
  const nav = $('.nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !expanded);
      nav.classList.toggle('open');
      document.body.style.overflow = expanded ? '' : 'hidden';
    });

    // Close on link click
    $$('.nav-link', nav).forEach(link => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    // Close on escape
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        navToggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('open');
        document.body.style.overflow = '';
        navToggle.focus();
      }
    });
  }

  // ============================================
  // INTERSECTION OBSERVER REVEAL
  // ============================================
  const revealElements = $$('[data-reveal]');
  if (revealElements.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = parseInt(el.dataset.delay || '0', 10);
          setTimeout(() => el.classList.add('is-visible'), delay);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(el => observer.observe(el));
  } else {
    // Fallback: show all immediately
    revealElements.forEach(el => el.classList.add('is-visible'));
  }

  // ============================================
  // HERO PARTICLES
  // ============================================
  const particlesContainer = $('#hero-particles');
  if (particlesContainer) {
    const particleCount = 30;
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
      const p = document.createElement('div');
      const size = Math.random() * 3 + 1;
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const duration = 15 + Math.random() * 20;
      const delay = Math.random() * 5;

      p.style.cssText = `
        position: absolute;
        left: ${x}%; top: ${y}%;
        width: ${size}px; height: ${size}px;
        background: radial-gradient(circle, var(--color-brand-400), transparent);
        border-radius: 50%;
        opacity: ${0.1 + Math.random() * 0.3};
        animation: float ${duration}s ease-in-out infinite;
        animation-delay: -${delay}s;
        pointer-events: none;
      `;
      particlesContainer.appendChild(p);
      particles.push(p);
    }

    // Parallax on mouse move (desktop only)
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      let mouseX = 50, mouseY = 50;
      document.addEventListener('mousemove', e => {
        mouseX = (e.clientX / window.innerWidth) * 100;
        mouseY = (e.clientY / window.innerHeight) * 100;
      });

      function animateParticles() {
        particles.forEach((p, i) => {
          const rect = p.getBoundingClientRect();
          const px = rect.left + rect.width / 2;
          const py = rect.top + rect.height / 2;
          const dx = (mouseX / 100 * window.innerWidth) - px;
          const dy = (mouseY / 100 * window.innerHeight) - py;
          const dist = Math.hypot(dx, dy);
          const maxDist = 300;
          if (dist < maxDist) {
            const force = (1 - dist / maxDist) * 20;
            const angle = Math.atan2(dy, dx);
            p.style.transform = `translate(${Math.cos(angle) * force}px, ${Math.sin(angle) * force}px)`;
          } else {
            p.style.transform = 'translate(0, 0)';
          }
        });
        requestAnimationFrame(animateParticles);
      }
      animateParticles();
    }
  }

  // ============================================
  // HERO CARD 3D TILT
  // ============================================
  const heroCards = $$('.hero-card');
  if (heroCards.length && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    heroCards.forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * 8;
        const rotateY = ((x - centerX) / centerX) * 8;
        const baseRotate = card.style.getPropertyValue('--card-rotate') || '0deg';
        card.style.transform = `rotate(${baseRotate}) perspective(1000px) rotateX(${-rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
      });
      card.addEventListener('mouseleave', () => {
        const baseRotate = card.style.getPropertyValue('--card-rotate') || '0deg';
        card.style.transform = `rotate(${baseRotate}) perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)`;
      });
    });
  }

  // ============================================
  // PROJECT FILTER TABS
  // ============================================
  const filterTabs = $$('.filter-tab');
  const projectCards = $$('.project-card:not(.project-card--skeleton)');
  if (filterTabs.length && projectCards.length) {
    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const filter = tab.dataset.filter;
        // Update tabs
        filterTabs.forEach(t => {
          t.classList.toggle('active', t === tab);
          t.setAttribute('aria-selected', t === tab);
        });
        // Filter cards
        projectCards.forEach(card => {
          const type = card.dataset.type;
          const show = filter === 'all' || type === filter;
          card.classList.toggle('hidden', !show);
          if (show) {
            card.style.animation = 'none';
            card.offsetHeight; // force reflow
            card.style.animation = 'slideUp 0.4s ease-out forwards';
          }
        });
      });
    });
  }

  // ============================================
  // PROJECT GRID SKELETON LOADING
  // ============================================
  const projectsGrid = $('.projects-grid');
  if (projectsGrid && projectsGrid.dataset.loading === 'true') {
    const skeletonCards = $$('.project-card--skeleton', projectsGrid);
    const realCards = $$('.project-card:not(.project-card--skeleton)', projectsGrid);

    if (skeletonCards.length) {
      const loadDelay = parseInt(projectsGrid.dataset.loadDelay || '900', 10);

      window.setTimeout(() => {
        skeletonCards.forEach(card => card.remove());
        projectsGrid.removeAttribute('data-loading');
        projectsGrid.removeAttribute('aria-busy');

        realCards.forEach(card => {
          const delay = parseInt(card.dataset.delay || '0', 10);
          window.setTimeout(() => card.classList.add('is-visible'), delay);
        });
      }, loadDelay);
    }
  }

  // ============================================
  // COUNTER ANIMATION (Hero Stats)
  // ============================================
  const statValues = $$('.stat-value[data-count]');
  if (statValues.length && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.count, 10);
          const duration = 2000;
          const start = performance.now();
          const isDecimal = target % 1 !== 0;

          function animate(now) {
            const progress = clamp((now - start) / duration, 0, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
            const current = target * eased;
            el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current).toLocaleString();
            if (progress < 1) requestAnimationFrame(animate);
            else el.textContent = isDecimal ? target.toFixed(1) : target.toLocaleString();
          }
          requestAnimationFrame(animate);
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    statValues.forEach(el => counterObserver.observe(el));
  }

  // ============================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ============================================
  $$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerHeight = header?.offsetHeight || 72;
        const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight;
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
        target.focus({ preventScroll: true });
      }
    });
  });

  // ============================================
  // CONTACT FORM HANDLING
  // ============================================
  const contactForm = $('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async e => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;

      // Basic validation
      const requiredFields = contactForm.querySelectorAll('[required]');
      let valid = true;
      requiredFields.forEach(field => {
        if (!field.value.trim()) {
          field.style.borderColor = 'var(--color-error)';
          valid = false;
        } else {
          field.style.borderColor = '';
        }
      });

      if (!valid) return;

      submitBtn.disabled = true;
      submitBtn.textContent = 'Đang gửi...';

      // Simulate API call
      await new Promise(r => setTimeout(r, 1500));

      // Show success (in real app, handle response)
      submitBtn.textContent = 'Đã gửi! ✓';
      submitBtn.style.background = 'var(--color-success)';
      contactForm.reset();

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        submitBtn.style.background = '';
      }, 3000);
    });

    // Clear error on input
    $$('input, select, textarea', contactForm).forEach(field => {
      field.addEventListener('input', () => {
        if (field.hasAttribute('required') && field.value.trim()) {
          field.style.borderColor = '';
        }
      });
    });
  }

  // ============================================
  // TEAM CARD HOVER ENHANCEMENT
  // ============================================
  const teamCards = $$('.team-card');
  if (teamCards.length && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    teamCards.forEach(card => {
      const avatar = $('.avatar-placeholder', card);
      if (!avatar) return;
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        avatar.style.transform = `translate(${x * 10}px, ${y * 10}px) scale(1.05)`;
      });
      card.addEventListener('mouseleave', () => {
        avatar.style.transform = 'translate(0, 0) scale(1)';
      });
    });
  }

  // ============================================
  // PROCESS FLOW ANIMATION (About section)
  // ============================================
  const processSteps = $$('.process-step');
  if (processSteps.length && 'IntersectionObserver' in window) {
    const stepObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, i * 150);
          stepObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    processSteps.forEach((step, i) => {
      step.style.opacity = '0';
      step.style.transform = 'translateY(20px)';
      step.style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
      stepObserver.observe(step);
    });
  }

  // ============================================
  // PERFORMANCE: PREFERS REDUCED MOTION
  // ============================================
  // Note: Per user requirement, we DON'T disable animations for prefers-reduced-motion
  // But we respect it for non-essential decorative animations
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (prefersReduced.matches) {
    document.documentElement.style.setProperty('--duration-fast', '0ms');
    document.documentElement.style.setProperty('--duration-normal', '0ms');
    document.documentElement.style.setProperty('--duration-slow', '0ms');
    document.documentElement.style.setProperty('--duration-slower', '0ms');
    // Reveal animations still work but instant
    $$('[data-reveal]').forEach(el => el.classList.add('is-visible'));
  }

  // ============================================
  // LAZY LOAD IMAGES (when real images added)
  // ============================================
  if ('loading' in HTMLImageElement.prototype) {
    // Native lazy loading supported
  } else {
    // Fallback IntersectionObserver for lazy loading
    const lazyImages = $$('img[loading="lazy"]');
    if (lazyImages.length) {
      const imgObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            img.removeAttribute('loading');
            imgObserver.unobserve(img);
          }
        });
      });
      lazyImages.forEach(img => imgObserver.observe(img));
    }
  }

  console.log('🌸 Nhóm Dịch Truyện landing page loaded');
})();