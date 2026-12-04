(() => {
  const EMAIL = 'plewins2487@live.co.uk';

  // Mobile navigation toggle
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.getElementById('site-nav');

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const open = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.textContent = open ? 'CLOSE' : 'MENU';
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        if (siteNav.classList.contains('is-open')) {
          siteNav.classList.remove('is-open');
          navToggle.setAttribute('aria-expanded', 'false');
          navToggle.textContent = 'MENU';
        }
      });
    });
  }

  // Clipboard helper with fallback
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      document.execCommand('copy');
      return true;
    } catch {
      return false;
    } finally {
      document.body.removeChild(ta);
    }
  }

  // Copy email buttons
  document.querySelectorAll('.copy-chip').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy') || EMAIL;
      const original = btn.textContent;
      const ok = await copyText(value);
      btn.textContent = ok ? 'Copied!' : EMAIL;
      window.setTimeout(() => {
        btn.textContent = original;
      }, 1800);
    });
  });

  // Console brand filter
  const filterButtons = document.querySelectorAll('.filter-btn');
  const consoleCards = document.querySelectorAll('.console-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      consoleCards.forEach((card) => {
        const brand = card.getAttribute('data-brand');
        const show = filter === 'all' || brand === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  // Lightbox viewer for full-resolution board inspection
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = lightbox?.querySelector('.lightbox__close');
  const prevBtn = lightbox?.querySelector('.lightbox__nav--prev');
  const nextBtn = lightbox?.querySelector('.lightbox__nav--next');

  const triggers = Array.from(document.querySelectorAll('[data-lightbox-src]'));
  const items = [];
  const seenSrc = new Set();

  triggers.forEach((el) => {
    const src = el.getAttribute('data-lightbox-src');
    if (src && !seenSrc.has(src)) {
      seenSrc.add(src);
      items.push({
        src,
        title: el.getAttribute('data-lightbox-title') || '',
        caption: el.getAttribute('data-lightbox-caption') || '',
      });
    }
  });

  let currentIndex = 0;

  function renderLightbox(index) {
    if (!items.length || !lightboxImg) return;
    currentIndex = (index + items.length) % items.length;
    const item = items[currentIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    if (lightboxTitle) lightboxTitle.textContent = item.title;
    if (lightboxCaption) lightboxCaption.textContent = item.caption;
  }

  function openLightbox(src) {
    if (!lightbox) return;
    const idx = items.findIndex((item) => item.src === src);
    renderLightbox(idx >= 0 ? idx : 0);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  triggers.forEach((el) => {
    el.addEventListener('click', () => {
      openLightbox(el.getAttribute('data-lightbox-src'));
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(el.getAttribute('data-lightbox-src'));
      }
    });
  });

  // Hero showcase tab switcher + click-to-zoom
  const heroFrame = document.getElementById('hero-frame');
  const heroImg = document.getElementById('hero-img');
  const heroTag = document.getElementById('hero-tag');
  const heroTitle = document.getElementById('hero-title');
  const heroTabs = Array.from(document.querySelectorAll('.hero-tab'));
  let activeHeroSrc = heroImg?.getAttribute('src') || '';

  heroTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const src = tab.getAttribute('data-src');
      const tag = tab.getAttribute('data-tag');
      const tagClass = tab.getAttribute('data-tag-class') || 'tag--sega';
      const title = tab.getAttribute('data-title');

      heroTabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');

      if (heroImg && src) {
        heroImg.src = src;
        heroImg.alt = title || '';
        activeHeroSrc = src;
      }
      if (heroTag && tag) {
        heroTag.textContent = tag;
        heroTag.className = `tile-tag ${tagClass}`;
      }
      if (heroTitle && title) {
        heroTitle.textContent = title;
      }
    });
  });

  if (heroFrame) {
    heroFrame.addEventListener('click', () => openLightbox(activeHeroSrc));
    heroFrame.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(activeHeroSrc);
      }
    });
  }

  closeBtn?.addEventListener('click', closeLightbox);
  prevBtn?.addEventListener('click', () => renderLightbox(currentIndex - 1));
  nextBtn?.addEventListener('click', () => renderLightbox(currentIndex + 1));

  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox?.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderLightbox(currentIndex - 1);
    if (e.key === 'ArrowRight') renderLightbox(currentIndex + 1);
  });

  // Quick Enquiry Builder
  const enquiryForm = document.getElementById('enquiry-form');
  const copyEnquiryBtn = document.getElementById('copy-enquiry-btn');
  const feedbackEl = document.getElementById('enquiry-feedback');

  function buildEnquiryMessage() {
    const consoleName = document.getElementById('console-select')?.value || 'Retro Console';
    const service = document.getElementById('service-select')?.value || 'Repair';
    const delivery = document.getElementById('delivery-select')?.value || '';
    const notes = (document.getElementById('notes-input')?.value || '').trim();

    const subject = `${consoleName} — ${service} Enquiry`;
    const lines = [
      'Hi Peter,',
      '',
      `I have a ${consoleName} and I'm looking for: ${service}.`,
      `Drop-off / postage preference: ${delivery}.`,
    ];

    if (notes) {
      lines.push('', 'Details / symptoms:', notes);
    }

    lines.push('', 'Could you let me know if this is something you can take a look at? Thanks!');

    return { subject, body: lines.join('\n') };
  }

  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const { subject, body } = buildEnquiryMessage();
      const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      if (feedbackEl) {
        feedbackEl.textContent = 'Opening your email app with the details pre-filled...';
      }
    });
  }

  if (copyEnquiryBtn) {
    copyEnquiryBtn.addEventListener('click', async () => {
      const { body } = buildEnquiryMessage();
      const ok = await copyText(body);
      if (feedbackEl) {
        feedbackEl.textContent = ok
          ? "Message copied! Paste it into a message on Peter's Facebook page."
          : 'Could not auto-copy — please use "Open Pre-filled Email" or email directly.';
      }
    });
  }
})();
