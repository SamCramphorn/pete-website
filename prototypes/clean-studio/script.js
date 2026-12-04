(() => {
  const EMAIL = 'plewins2487@live.co.uk';

  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('s-nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.textContent = open ? 'Close' : 'Menu';
    });
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
      nav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.textContent = 'Menu';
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
      btn.textContent = ok ? 'Copied!' : EMAIL;
      setTimeout(() => { btn.textContent = orig; }, 1800);
    });
  });

  // Console tabs
  const tabs = document.querySelectorAll('.s-tab');
  const items = document.querySelectorAll('.dir-item');
  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.getAttribute('data-filter');
      tabs.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      items.forEach((el) => {
        el.classList.toggle('is-hidden', !(f === 'all' || el.getAttribute('data-brand') === f));
      });
    });
  });

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbTitle = document.getElementById('lightbox-title');
  const lbCap = document.getElementById('lightbox-caption');
  const triggers = Array.from(document.querySelectorAll('[data-lightbox-src]'));
  const gallery = [];
  const seen = new Set();

  triggers.forEach((el) => {
    const src = el.getAttribute('data-lightbox-src');
    if (src && !seen.has(src)) {
      seen.add(src);
      gallery.push({
        src,
        title: el.getAttribute('data-lightbox-title') || '',
        caption: el.getAttribute('data-lightbox-caption') || '',
      });
    }
  });

  let idx = 0;
  function show(i) {
    if (!gallery.length || !lbImg) return;
    idx = (i + gallery.length) % gallery.length;
    lbImg.src = gallery[idx].src;
    lbImg.alt = gallery[idx].title;
    if (lbTitle) lbTitle.textContent = gallery[idx].title;
    if (lbCap) lbCap.textContent = gallery[idx].caption;
  }

  function openLb(src) {
    if (!lightbox) return;
    const found = gallery.findIndex((x) => x.src === src);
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

  // Enquiry Helper
  const form = document.getElementById('enquiry-form');
  const copyBtn = document.getElementById('copy-enquiry-btn');
  const feedback = document.getElementById('enquiry-feedback');

  function buildMsg() {
    const c = document.getElementById('console-select')?.value || 'Retro Console';
    const s = document.getElementById('service-select')?.value || 'Repair';
    const d = document.getElementById('delivery-select')?.value || '';
    const n = (document.getElementById('notes-input')?.value || '').trim();
    const subject = `${c} — ${s} Enquiry`;
    const lines = ['Hi Peter,', '', `I have a ${c} and I'm looking for: ${s}.`, `Drop-off / postage: ${d}.`];
    if (n) lines.push('', 'Details:', n);
    lines.push('', 'Could you let me know if this is something you can help with? Thanks!');
    return { subject, body: lines.join('\n') };
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const { subject, body } = buildMsg();
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    if (feedback) feedback.textContent = 'Opening your email app with the details pre-filled...';
  });

  copyBtn?.addEventListener('click', async () => {
    const { body } = buildMsg();
    const ok = await copyText(body);
    if (feedback) {
      feedback.textContent = ok
        ? "Message copied! Paste it into a message on Peter's Facebook page."
        : 'Could not auto-copy — please use Open Pre-Filled Email.';
    }
  });
})();
