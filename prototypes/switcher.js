(() => {
  const script = document.currentScript;
  const current = script?.getAttribute('data-current') || '';

  const options = [
    { id: 'hardware-dark', num: '01', label: 'Hardware Dark', href: '../hardware-dark/index.html' },
    { id: 'service-manual', num: '02', label: 'Service Manual', href: '../service-manual/index.html' },
    { id: 'retro-90s', num: '03', label: '90s Retro Mag', href: '../retro-90s/index.html' },
    { id: 'clean-studio', num: '04', label: 'Clean Studio', href: '../clean-studio/index.html' },
  ];

  const host = document.createElement('div');
  host.setAttribute('data-prototype-switcher', 'true');
  const shadow = host.attachShadow({ mode: 'open' });

  shadow.innerHTML = `
    <style>
      :host {
        position: fixed;
        left: 50%;
        bottom: 16px;
        transform: translateX(-50%);
        z-index: 9999;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, sans-serif;
        max-width: calc(100vw - 24px);
      }
      .bar {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 6px 8px;
        background: rgba(15, 18, 24, 0.94);
        backdrop-filter: blur(12px);
        border: 1px solid rgba(255, 255, 255, 0.16);
        border-radius: 999px;
        box-shadow: 0 12px 34px rgba(0, 0, 0, 0.42);
        color: #f3f5f8;
        font-size: 12.5px;
        white-space: nowrap;
        overflow-x: auto;
        scrollbar-width: none;
      }
      .bar::-webkit-scrollbar { display: none; }
      .bar.is-collapsed { display: none; }
      .hub {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 6px 11px;
        border-radius: 999px;
        color: #c7d0dc;
        text-decoration: none;
        font-weight: 600;
        border-right: 1px solid rgba(255, 255, 255, 0.14);
        margin-right: 2px;
        border-top-right-radius: 0;
        border-bottom-right-radius: 0;
      }
      .hub:hover { color: #ffffff; }
      .link {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 6px 11px;
        border-radius: 999px;
        color: #cbd4e1;
        text-decoration: none;
        font-weight: 500;
        transition: background-color 0.15s ease, color 0.15s ease;
      }
      .link:hover {
        background: rgba(255, 255, 255, 0.1);
        color: #ffffff;
      }
      .link.is-active {
        background: #dfb254;
        color: #0e1116;
        font-weight: 700;
      }
      .num {
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        font-size: 11px;
        opacity: 0.78;
      }
      .link.is-active .num { opacity: 1; }
      .hide-btn {
        background: transparent;
        border: 0;
        color: #9aa7b8;
        width: 28px;
        height: 28px;
        border-radius: 999px;
        cursor: pointer;
        font-size: 16px;
        line-height: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .hide-btn:hover {
        background: rgba(255, 255, 255, 0.12);
        color: #ffffff;
      }
      .reopen {
        display: none;
        padding: 7px 13px;
        border-radius: 999px;
        background: rgba(15, 18, 24, 0.92);
        border: 1px solid rgba(255, 255, 255, 0.18);
        color: #f3f5f8;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
      }
      .reopen.is-visible { display: inline-flex; align-items: center; gap: 6px; }
      @media (max-width: 640px) {
        :host { bottom: 10px; }
        .label-text { display: none; }
        .link.is-active .label-text { display: inline; }
      }
    </style>
    <nav class="bar" aria-label="Design prototype switcher">
      <a class="hub" href="../../index.html" title="Back to all 4 design concepts">&larr; All</a>
      ${options.map((opt) => `
        <a class="link ${opt.id === current ? 'is-active' : ''}" href="${opt.href}">
          <span class="num">${opt.num}</span>
          <span class="label-text">${opt.label}</span>
        </a>
      `).join('')}
      <button class="hide-btn" type="button" title="Hide concept switcher" aria-label="Hide concept switcher">&times;</button>
    </nav>
    <button class="reopen" type="button">Designs (4)</button>
  `;

  const bar = shadow.querySelector('.bar');
  const hideBtn = shadow.querySelector('.hide-btn');
  const reopenBtn = shadow.querySelector('.reopen');

  hideBtn.addEventListener('click', () => {
    bar.classList.add('is-collapsed');
    reopenBtn.classList.add('is-visible');
  });

  reopenBtn.addEventListener('click', () => {
    bar.classList.remove('is-collapsed');
    reopenBtn.classList.remove('is-visible');
  });

  document.body.appendChild(host);
})();
