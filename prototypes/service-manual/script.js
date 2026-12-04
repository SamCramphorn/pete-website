(() => {
  const EMAIL = 'plewins2487@live.co.uk';

  // Mobile nav
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('manual-nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.textContent = open ? 'CLOSE' : 'INDEX';
    });
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
      nav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.textContent = 'INDEX';
    }));
  }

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
    try { document.execCommand('copy'); return true; }
    catch { return false; }
    finally { document.body.removeChild(ta); }
  }

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.getAttribute('data-copy') || EMAIL;
      const orig = btn.textContent;
      const ok = await copyText(val);
      btn.textContent = ok ? 'COPIED' : EMAIL;
      setTimeout(() => { btn.textContent = orig; }, 1800);
    });
  });

  // Matrix filter
  const filterTabs = document.querySelectorAll('.filter-tab');
  const rows = document.querySelectorAll('.matrix-row[data-brand]');
  filterTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterTabs.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      rows.forEach((row) => {
        const brand = row.getAttribute('data-brand');
        row.classList.toggle('is-hidden', !(filter === 'all' || brand === filter));
      });
    });
  });

  // Pre-select console when clicking "Enquire ->" in matrix
  const consoleSelect = document.getElementById('console-select');
  document.querySelectorAll('.ticket-link').forEach((link) => {
    link.addEventListener('click', () => {
      const target = link.getAttribute('data-console');
      if (consoleSelect && target) consoleSelect.value = target;
    });
  });

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbTitle = document.getElementById('lightbox-title');
  const lbCap = document.getElementById('lightbox-caption');
  const triggers = Array.from(document.querySelectorAll('[data-lightbox-src]'));
  const items = [];
  const seen = new Set();

  triggers.forEach((el) => {
    const src = el.getAttribute('data-lightbox-src');
    if (src && !seen.has(src)) {
      seen.add(src);
      items.push({
        src,
        title: el.getAttribute('data-lightbox-title') || '',
        caption: el.getAttribute('data-lightbox-caption') || '',
      });
    }
  });

  let idx = 0;
  function show(i) {
    if (!items.length || !lbImg) return;
    idx = (i + items.length) % items.length;
    lbImg.src = items[idx].src;
    lbImg.alt = items[idx].title;
    if (lbTitle) lbTitle.textContent = items[idx].title;
    if (lbCap) lbCap.textContent = items[idx].caption;
  }

  function openLb(src) {
    if (!lightbox) return;
    const found = items.findIndex((x) => x.src === src);
    show(found >= 0 ? found : 0);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLb() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  triggers.forEach((el) => {
    el.addEventListener('click', () => openLb(el.getAttribute('data-lightbox-src')));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLb(el.getAttribute('data-lightbox-src'));
      }
    });
  });

  // Hero figure tabs
  const heroFrame = document.getElementById('hero-frame');
  const heroImg = document.getElementById('hero-img');
  const figCode = document.getElementById('fig-code');
  const figTitle = document.getElementById('fig-title');
  const figCaption = document.getElementById('fig-caption');
  let activeSrc = heroImg?.getAttribute('src') || '';

  document.querySelectorAll('.fig-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.fig-tab').forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      activeSrc = tab.getAttribute('data-src') || activeSrc;
      if (heroImg) {
        heroImg.src = activeSrc;
        heroImg.classList.toggle('pos-n64', activeSrc.includes('n64-rgb'));
      }
      if (figCode) figCode.textContent = tab.getAttribute('data-code') || '';
      if (figTitle) figTitle.textContent = tab.getAttribute('data-title') || '';
      if (figCaption) figCaption.textContent = tab.getAttribute('data-caption') || '';
    });
  });

  heroFrame?.addEventListener('click', () => openLb(activeSrc));
  heroFrame?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(activeSrc); }
  });

  lightbox?.querySelector('.lightbox__close')?.addEventListener('click', closeLb);
  lightbox?.querySelector('.lightbox__nav--prev')?.addEventListener('click', () => show(idx - 1));
  lightbox?.querySelector('.lightbox__nav--next')?.addEventListener('click', () => show(idx + 1));
  lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) closeLb(); });
  document.addEventListener('keydown', (e) => {
    if (!lightbox?.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });

  // Enquiry Form
  const form = document.getElementById('enquiry-form');
  const copyBtn = document.getElementById('copy-enquiry-btn');
  const feedback = document.getElementById('enquiry-feedback');

  function buildMsg() {
    const c = document.getElementById('console-select')?.value || 'Retro Console';
    const s = document.getElementById('service-select')?.value || 'Repair';
    const d = document.getElementById('delivery-select')?.value || '';
    const n = (document.getElementById('notes-input')?.value || '').trim();
    const subject = `${c} — ${s} Enquiry`;
    const lines = ['Hi Peter,', '', `Console: ${c}`, `Work needed: ${s}`, `Handover: ${d}`];
    if (n) lines.push('', 'Notes / symptoms:', n);
    lines.push('', 'Could you let me know if this is something you can look at? Thanks!');
    return { subject, body: lines.join('\n') };
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const { subject, body } = buildMsg();
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    if (feedback) feedback.textContent = 'Opening email client with pre-filled job sheet...';
  });

  copyBtn?.addEventListener('click', async () => {
    const { body } = buildMsg();
    const ok = await copyText(body);
    if (feedback) {
      feedback.textContent = ok
        ? "Job sheet copied — paste straight into Peter's Facebook Messenger."
        : 'Copy unavailable — please use Open Pre-Filled Email.';
    }
  });
})();
