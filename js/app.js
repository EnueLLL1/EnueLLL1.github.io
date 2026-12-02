(function () {
  'use strict';

  const PROFILE = window.PORTFOLIO_DATA.PROFILE;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rootEl = document.documentElement;

  /* Sincroniza links e textos públicos a partir de PROFILE */
  document.querySelectorAll('[data-profile-link="github"]').forEach(function (a) {
    a.href = PROFILE.github;
  });
  document.querySelectorAll('[data-profile-link="linkedin"]').forEach(function (a) {
    a.href = PROFILE.linkedin;
  });

  const heroCopyEmailText = document.getElementById('heroCopyEmailText');
  const footerEmailLabel = document.getElementById('footerEmailLabel');
  if (heroCopyEmailText) heroCopyEmailText.textContent = PROFILE.email;
  if (footerEmailLabel) footerEmailLabel.textContent = 'Copiar E-mail (' + PROFILE.email + ')';

  document.querySelectorAll('[data-cv-field="name"]').forEach(function (el) { el.textContent = PROFILE.name; });
  document.querySelectorAll('[data-cv-field="email"]').forEach(function (el) { el.textContent = PROFILE.email; });
  document.querySelectorAll('[data-cv-field="github"]').forEach(function (el) {
    el.textContent = PROFILE.github.replace(/^https?:\/\//, '');
  });
  document.querySelectorAll('[data-cv-field="linkedin"]').forEach(function (el) {
    el.textContent = PROFILE.linkedin.replace(/^https?:\/\/(www\.)?/, '');
  });

  function setSvgUse(svgEl, symbolId) {
    if (!svgEl) return;
    const useEl = svgEl.querySelector('use');
    if (useEl) useEl.setAttribute('href', symbolId);
  }

  /* ======================================================================
     1. SISTEMA DE TOAST DISCRETO E CÓPIA DE E-MAIL (COMPATÍVEL COM IFRAME)
     ====================================================================== */
  const toastRegion = document.getElementById('toastRegion');

  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast-item';
    toast.innerHTML =
      '<svg class="ico ico-xs" aria-hidden="true"><use href="#icon-check"></use></svg>' +
      '<span>' + message + '</span>';
    toastRegion.appendChild(toast);

    setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 180ms ease';
      setTimeout(function () { toast.remove(); }, 190);
    }, 2600);
  }

  function copyToClipboard(text) {
    let copied = false;
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.top = '-9999px';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      textarea.setSelectionRange(0, text.length);
      copied = document.execCommand('copy');
      document.body.removeChild(textarea);
    } catch (err) {
      copied = false;
    }

    if (!copied && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(function () {});
    }
    return true;
  }

  const heroCopyEmailBtn = document.getElementById('heroCopyEmailBtn');
  const heroCopyEmailIcon = document.getElementById('heroCopyEmailIcon');
  const footerCopyEmailBtn = document.getElementById('footerCopyEmailBtn');
  let copyResetTimer = null;

  function handleCopyEmail() {
    copyToClipboard(PROFILE.email);
    heroCopyEmailBtn.classList.add('is-copied');
    setSvgUse(heroCopyEmailIcon, '#icon-check');
    showToast('E-mail copiado: ' + PROFILE.email);

    if (copyResetTimer) clearTimeout(copyResetTimer);
    copyResetTimer = setTimeout(function () {
      heroCopyEmailBtn.classList.remove('is-copied');
      setSvgUse(heroCopyEmailIcon, '#icon-copy');
    }, 2200);
  }

  heroCopyEmailBtn.addEventListener('click', handleCopyEmail);
  footerCopyEmailBtn.addEventListener('click', handleCopyEmail);

  /* ======================================================================
     2. MODAIS ACESSÍVEIS (CURRÍCULO A4 & SPEC DE ÍCONES)
     ====================================================================== */
  const cvModal = document.getElementById('cvModal');
  const cvPrintBtn = document.getElementById('cvPrintBtn');
  const cvCloseBtn = document.getElementById('cvCloseBtn');
  const heroCvBtn = document.getElementById('heroCvBtn');
  const footerCvBtn = document.getElementById('footerCvBtn');

  const iconSpecModal = document.getElementById('iconSpecModal');
  const iconSpecGrid = document.getElementById('iconSpecGrid');
  const iconSpecCloseBtn = document.getElementById('iconSpecCloseBtn');
  const footerIconSpecBtn = document.getElementById('footerIconSpecBtn');
  const specThemeBtn = document.getElementById('specThemeBtn');
  const specThemeIcon = document.getElementById('specThemeIcon');

  function openModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.add('is-open');
    document.body.classList.add('modal-open');
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.remove('is-open');
    if (!document.querySelector('.modal-overlay.is-open')) {
      document.body.classList.remove('modal-open');
    }
  }

  [cvModal, iconSpecModal].forEach(function (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeModal(overlay);
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeModal(cvModal);
      closeModal(iconSpecModal);
    }
  });

  cvCloseBtn.addEventListener('click', function () { closeModal(cvModal); });
  cvPrintBtn.addEventListener('click', function () { window.print(); });
  iconSpecCloseBtn.addEventListener('click', function () { closeModal(iconSpecModal); });
  footerIconSpecBtn.addEventListener('click', function () { openModal(iconSpecModal); });

  /* Tenta verificar/baixar PROFILE.cvPath; se indisponível, abre o modal A4 imprimível */
  function handleCvAction() {
    const isHttp = window.location.protocol === 'http:' || window.location.protocol === 'https:';
    if (!isHttp) {
      openModal(cvModal);
      return;
    }

    fetch(PROFILE.cvPath, { method: 'HEAD' })
      .then(function (res) {
        const ct = (res.headers.get('content-type') || '').toLowerCase();
        if (res.ok && ct.indexOf('pdf') !== -1) {
          const link = document.createElement('a');
          link.href = PROFILE.cvPath;
          link.setAttribute('download', 'curriculo-emanuel-gomes-bispo.pdf');
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          showToast('Download do currículo PDF iniciado.');
        } else {
          openModal(cvModal);
        }
      })
      .catch(function () {
        openModal(cvModal);
      });
  }

  heroCvBtn.addEventListener('click', handleCvAction);
  footerCvBtn.addEventListener('click', handleCvAction);

  /* Popula a grade do modal Spec de Ícones automaticamente a partir do sprite */
  const spriteSymbols = Array.prototype.slice.call(document.querySelectorAll('svg symbol[id^="icon-"]'));
  if (iconSpecGrid) {
    iconSpecGrid.innerHTML = spriteSymbols.map(function (sym) {
      const id = sym.getAttribute('id');
      return (
        '<div class="spec-cell">' +
          '<svg class="ico ico-lg" aria-hidden="true"><use href="#' + id + '"></use></svg>' +
          '<span class="spec-cell-id">' + id + '</span>' +
        '</div>'
      );
    }).join('');
  }

  /* ======================================================================
     3. MOTOR DUAL DE CANVAS 2D (DARK: ASCII FLOW | LIGHT: DOT SCREEN)
     ====================================================================== */
  const ASCII_CHARS = ' .:-=+*#%@';
  const fxLabel = document.getElementById('fxLabel');
  const fxPauseBtn = document.getElementById('fxPauseBtn');
  const fxPauseIcon = document.getElementById('fxPauseIcon');
  const fxPauseText = document.getElementById('fxPauseText');
  let isFxPaused = prefersReducedMotion;

  function createDualShaderCanvas(canvasId, containerEl, densityScale) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return null;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    let width = 0;
    let height = 0;
    let isVisible = true;
    let time = 0;
    let rafId = null;

    const pointer = { x: -9999, y: -9999, strength: 0 };

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderFrame(time);
    }

    function updatePointer(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = clientX - rect.left;
      pointer.y = clientY - rect.top;
      pointer.strength = 1;
    }

    if (containerEl) {
      containerEl.addEventListener('pointermove', function (e) {
        updatePointer(e.clientX, e.clientY);
      }, { passive: true });
      containerEl.addEventListener('touchstart', function (e) {
        if (e.touches && e.touches[0]) {
          updatePointer(e.touches[0].clientX, e.touches[0].clientY);
        }
      }, { passive: true });
    }

    function sampleWave(nx, ny, t, px, py) {
      let v =
        Math.sin(nx * 4.2 + t * 0.9) * 0.35 +
        Math.cos(ny * 3.8 - t * 0.7) * 0.30 +
        Math.sin((nx * 2.6 + ny * 2.9) + t * 0.55) * 0.35;

      v = (v + 1) * 0.5;

      if (pointer.strength > 0.02) {
        const dx = px - pointer.x;
        const dy = py - pointer.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 170) {
          v += Math.sin(dist * 0.075 - t * 5.0) * (1 - dist / 170) * 0.32 * pointer.strength;
        }
      }

      return Math.max(0, Math.min(1, v));
    }

    function renderAsciiFlow(t) {
      const isMobile = width < 640;
      const cell = Math.round((isMobile ? 14 : 16) * densityScale);
      const cols = Math.ceil(width / cell);
      const rows = Math.ceil(height / cell);

      ctx.clearRect(0, 0, width, height);
      ctx.font = (isMobile ? 11 : 12.5) + 'px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let r = 0; r < rows; r++) {
        const py = r * cell + cell * 0.5;
        const ny = py / height;
        for (let c = 0; c < cols; c++) {
          const px = c * cell + cell * 0.5;
          const nx = px / width;
          const val = sampleWave(nx, ny, t, px, py);
          if (val < 0.24) continue;

          const idx = Math.min(ASCII_CHARS.length - 1, Math.floor(val * ASCII_CHARS.length));
          const ch = ASCII_CHARS[idx];
          if (ch === ' ') continue;

          if (val > 0.89) {
            ctx.fillStyle = 'rgba(242, 101, 34, 0.88)';
          } else if (val > 0.72) {
            ctx.fillStyle = 'rgba(104, 194, 150, 0.78)';
          } else if (val > 0.48) {
            ctx.fillStyle = 'rgba(126, 168, 150, 0.55)';
          } else {
            ctx.fillStyle = 'rgba(56, 80, 71, 0.74)';
          }

          ctx.fillText(ch, px, py);
        }
      }
    }

    function renderDotScreen(t) {
      const isMobile = width < 640;
      const spacing = Math.round((isMobile ? 15 : 17) * densityScale);
      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);
      const maxRadius = spacing * 0.41;

      ctx.clearRect(0, 0, width, height);

      for (let r = 0; r < rows; r++) {
        const py = r * spacing + spacing * 0.5;
        const ny = py / height;
        for (let c = 0; c < cols; c++) {
          const px = c * spacing + spacing * 0.5;
          const nx = px / width;
          const val = sampleWave(nx, ny, t, px, py);
          const radius = val * maxRadius;
          if (radius < 0.7) continue;

          if (val > 0.89) {
            ctx.fillStyle = 'rgba(242, 101, 34, 0.85)';
          } else if (val > 0.68) {
            ctx.fillStyle = 'rgba(22, 50, 43, 0.54)';
          } else {
            ctx.fillStyle = 'rgba(70, 153, 132, 0.42)';
          }

          ctx.beginPath();
          ctx.arc(px, py, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function renderFrame(t) {
      if (rootEl.getAttribute('data-theme') === 'light') {
        renderDotScreen(t);
      } else {
        renderAsciiFlow(t);
      }
    }

    function loop() {
      if (!isVisible || isFxPaused) {
        rafId = null;
        return;
      }
      time += 0.018;
      pointer.strength *= 0.94;
      renderFrame(time);
      rafId = requestAnimationFrame(loop);
    }

    function start() {
      if (!rafId && isVisible && !isFxPaused) {
        rafId = requestAnimationFrame(loop);
      }
    }

    function stop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          isVisible = entry.isIntersecting;
          if (isVisible && !isFxPaused) {
            start();
          } else {
            stop();
          }
        });
      }, { threshold: 0.02 });
      observer.observe(canvas);
    }

    window.addEventListener('resize', resize, { passive: true });
    resize();
    start();

    return {
      redraw: function () { renderFrame(time); },
      start: start,
      stop: stop
    };
  }

  const heroFx = createDualShaderCanvas('heroFxCanvas', document.getElementById('heroSection'), 1.0);
  const consoleFx = createDualShaderCanvas('consoleFxCanvas', document.getElementById('console'), 1.15);

  function syncFxUi() {
    const isLight = rootEl.getAttribute('data-theme') === 'light';
    fxLabel.textContent = isLight ? 'FX: DOT SCREEN' : 'FX: ASCII FLOW';
    fxPauseText.textContent = isFxPaused ? 'Reproduzir' : 'Pausar';
    setSvgUse(fxPauseIcon, isFxPaused ? '#icon-play' : '#icon-pause');

    if (isFxPaused) {
      if (heroFx) { heroFx.stop(); heroFx.redraw(); }
      if (consoleFx) { consoleFx.stop(); consoleFx.redraw(); }
    } else {
      if (heroFx) { heroFx.redraw(); heroFx.start(); }
      if (consoleFx) { consoleFx.redraw(); consoleFx.start(); }
    }
  }

  function toggleFxPause() {
    isFxPaused = !isFxPaused;
    syncFxUi();
  }

  fxPauseBtn.addEventListener('click', toggleFxPause);

  /* ======================================================================
     4. ALTERNÂNCIA DE TEMA COM PERSISTÊNCIA EM LOCALSTORAGE
     ====================================================================== */
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const themeLabel = document.getElementById('themeLabel');

  function getThemeLabelText(isLight) {
    const isNarrow = window.matchMedia('(max-width: 420px)').matches;
    if (isNarrow) return isLight ? 'LIGHT' : 'DARK';
    return isLight ? 'LIGHT · DOTS' : 'DARK · ASCII';
  }

  function applyTheme(mode) {
    const isLight = mode === 'light';
    if (isLight) {
      rootEl.setAttribute('data-theme', 'light');
      themeLabel.textContent = getThemeLabelText(true);
      setSvgUse(themeIcon, '#icon-sun');
      setSvgUse(specThemeIcon, '#icon-sun');
    } else {
      rootEl.removeAttribute('data-theme');
      themeLabel.textContent = getThemeLabelText(false);
      setSvgUse(themeIcon, '#icon-moon');
      setSvgUse(specThemeIcon, '#icon-moon');
    }

    try {
      localStorage.setItem('enuel_portfolio_theme', mode);
    } catch (err) {}

    syncFxUi();
  }

  window.addEventListener('resize', function () {
    const isLight = rootEl.getAttribute('data-theme') === 'light';
    themeLabel.textContent = getThemeLabelText(isLight);
  }, { passive: true });

  function toggleTheme() {
    const next = rootEl.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(next);
  }

  try {
    const saved = localStorage.getItem('enuel_portfolio_theme');
    applyTheme(saved === 'light' ? 'light' : 'dark');
  } catch (err) {
    applyTheme('dark');
  }

  themeToggle.addEventListener('click', toggleTheme);
  specThemeBtn.addEventListener('click', toggleTheme);

  /* ======================================================================
     5. BOOT SEQUENCE AO VIVO NO HERO
     ====================================================================== */
  const bootBody = document.getElementById('bootBody');
  const replayBootBtn = document.getElementById('replayBootBtn');
  let bootTimers = [];

  const bootLines = window.PORTFOLIO_DATA.BOOT_LINES;

  function runBoot() {
    bootTimers.forEach(clearTimeout);
    bootTimers = [];
    bootBody.innerHTML = '';

    if (prefersReducedMotion) {
      bootBody.innerHTML = bootLines.map(function (line) {
        return '<div class="boot-line">' + line + '</div>';
      }).join('');
      return;
    }

    bootLines.forEach(function (html, idx) {
      const timer = setTimeout(function () {
        const div = document.createElement('div');
        div.className = 'boot-line';
        div.innerHTML = html;
        bootBody.appendChild(div);
      }, idx * 190);
      bootTimers.push(timer);
    });
  }

  runBoot();
  replayBootBtn.addEventListener('click', runBoot);

  /* ======================================================================
     6. CONSOLE INTERATIVO: SPINNER BRAILLE + STREAMING JSON COLORIDO
     ====================================================================== */
  const consoleOutput = document.getElementById('consoleOutput');
  const consoleForm = document.getElementById('consoleForm');
  const consoleInput = document.getElementById('consoleInput');
  const routeBtns = document.querySelectorAll('.route-btn');
  const spinnerFrames = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
  const MAX_CONSOLE_ENTRIES = 6;
  const CMD_COOLDOWN_MS = 280;
  let isConsoleBusy = false;
  let lastCmdAt = 0;
  let spamHits = 0;

  const apiRoutes = window.PORTFOLIO_DATA.API_ROUTES;
  const easterEggs = window.PORTFOLIO_DATA.EASTER_EGGS || {};

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function colorizeJsonLine(line) {
    return escapeHtml(line).replace(
      /(&quot;(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\&])*&quot;(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
      function (tok) {
        let cls = 'tok-num';
        if (/^&quot;/.test(tok)) {
          cls = /:$/.test(tok) ? 'tok-key' : 'tok-str';
        } else if (/true|false|null/.test(tok)) {
          cls = 'tok-bool';
        }
        return '<span class="' + cls + '">' + tok + '</span>';
      }
    );
  }

  function trimConsoleHistory() {
    while (consoleOutput.children.length > MAX_CONSOLE_ENTRIES) {
      consoleOutput.removeChild(consoleOutput.firstElementChild);
    }
  }

  function streamOutput(cmdLabel, res, instant) {
    if (!instant) {
      isConsoleBusy = true;
    }

    const entry = document.createElement('div');
    entry.className = 'console-entry';

    const cmdEl = document.createElement('div');
    cmdEl.className = 'console-cmd';
    cmdEl.innerHTML = '<span class="console-cmd-prompt">$</span>' + escapeHtml(cmdLabel);
    entry.appendChild(cmdEl);

    const spinEl = document.createElement('div');
    spinEl.className = 'console-spinner';
    entry.appendChild(spinEl);

    consoleOutput.appendChild(entry);
    trimConsoleHistory();
    consoleOutput.scrollTop = consoleOutput.scrollHeight;

    const lines = JSON.stringify(res.payload, null, 2).split('\n');

    function renderPayload() {
      spinEl.remove();

      const statusEl = document.createElement('div');
      statusEl.className = res.ok ? 'console-status' : 'console-status is-error';
      statusEl.textContent = res.status;
      entry.appendChild(statusEl);

      const pre = document.createElement('pre');
      pre.className = 'json-output';
      entry.appendChild(pre);

      if (prefersReducedMotion || instant) {
        pre.innerHTML = lines.map(colorizeJsonLine).join('\n');
        consoleOutput.scrollTop = consoleOutput.scrollHeight;
        isConsoleBusy = false;
        return;
      }

      let i = 0;
      const timer = setInterval(function () {
        if (i < lines.length) {
          pre.innerHTML += (i > 0 ? '\n' : '') + colorizeJsonLine(lines[i]);
          i += 1;
          consoleOutput.scrollTop = consoleOutput.scrollHeight;
        } else {
          clearInterval(timer);
          isConsoleBusy = false;
        }
      }, 20);
    }

    if (prefersReducedMotion || instant) {
      renderPayload();
      return;
    }

    let f = 0;
    spinEl.textContent = spinnerFrames[0] + ' executando...';
    const spinTimer = setInterval(function () {
      f = (f + 1) % spinnerFrames.length;
      spinEl.textContent = spinnerFrames[f] + ' executando...';
    }, 55);

    setTimeout(function () {
      clearInterval(spinTimer);
      renderPayload();
    }, 230);
  }

  /* Carga inicial no console (remove skeleton de carregamento) */
  consoleOutput.innerHTML = '';
  streamOutput('curl -s https://emanuel.dev/v1/profile', apiRoutes['GET /v1/profile'], true);

  function executeCommand(raw) {
    const input = raw.trim();
    if (!input) return;
    const lower = input.toLowerCase();

    if (lower === 'clear') {
      consoleOutput.innerHTML = '';
      isConsoleBusy = false;
      return;
    }

    const now = Date.now();
    if (isConsoleBusy || (now - lastCmdAt) < CMD_COOLDOWN_MS) {
      spamHits += 1;
      if (spamHits === 3) {
        showToast('429 Too Many Requests — calma, o terminal está processando!');
        spamHits = 0;
      }
      return;
    }
    spamHits = 0;
    lastCmdAt = now;

    /* Easter eggs divertidos para quem testar/tentar quebrar o terminal */
    if (lower.indexOf('sudo') === 0 && easterEggs.sudo) {
      streamOutput(input, easterEggs.sudo, false);
      return;
    }
    if (lower.indexOf('rm -rf') !== -1 && easterEggs.rmrf) {
      streamOutput(input, easterEggs.rmrf, false);
      return;
    }
    if (lower.indexOf('.env') !== -1 && easterEggs.env) {
      streamOutput(input, easterEggs.env, false);
      return;
    }
    if ((lower.indexOf('drop table') !== -1 || lower.indexOf('select *') !== -1 || lower.indexOf('1=1') !== -1) && easterEggs.sqli) {
      streamOutput(input, easterEggs.sqli, false);
      return;
    }
    if ((lower.indexOf('<script') !== -1 || lower.indexOf('alert(') !== -1) && easterEggs.xss) {
      streamOutput(input, easterEggs.xss, false);
      return;
    }
    if ((lower === 'coffee' || lower === 'cafe' || lower === 'café' || lower === '418') && easterEggs.coffee) {
      streamOutput(input, easterEggs.coffee, false);
      return;
    }
    if ((lower === 'hire' || lower === 'contratar' || lower === 'vaga') && easterEggs.hire) {
      streamOutput(input, easterEggs.hire, false);
      return;
    }
    if ((lower === 'vim' || lower === 'nano' || lower === ':q!') && easterEggs.vim) {
      streamOutput(input, easterEggs.vim, false);
      return;
    }
    if ((lower === 'whoami' || lower === 'ls' || lower === 'ping') && easterEggs[lower]) {
      streamOutput(input, easterEggs[lower], false);
      return;
    }

    if (lower === 'cv') {
      handleCvAction();
      streamOutput('cv --download', {
        status: 'HTTP/1.1 200 OK · local-explorer',
        ok: true,
        payload: {
          acao: 'Download do PDF verificado ou modal A4 imprimível aberto',
          caminho_configurado: PROFILE.cvPath
        }
      }, false);
      return;
    }

    if (lower === 'email') {
      handleCopyEmail();
      streamOutput('email --copy', {
        status: 'HTTP/1.1 200 OK · local-explorer',
        ok: true,
        payload: {
          email: PROFILE.email,
          area_transferencia: 'copiado'
        }
      }, false);
      return;
    }

    if (lower === 'theme') {
      toggleTheme();
      const isLight = rootEl.getAttribute('data-theme') === 'light';
      streamOutput('theme --toggle', {
        status: 'HTTP/1.1 200 OK · local-explorer',
        ok: true,
        payload: {
          tema: isLight ? 'LIGHT · DOTS' : 'DARK · ASCII',
          animacao: isLight ? 'Dot Screen' : 'ASCII Flow'
        }
      }, false);
      return;
    }

    if (lower === 'fx') {
      toggleFxPause();
      const isLight = rootEl.getAttribute('data-theme') === 'light';
      streamOutput('fx --toggle', {
        status: 'HTTP/1.1 200 OK · local-explorer',
        ok: true,
        payload: {
          animacao: isLight ? 'Dot Screen' : 'ASCII Flow',
          estado: isFxPaused ? 'pausado' : 'ativo'
        }
      }, false);
      return;
    }

    if (lower === 'icons' || lower === 'icones') {
      openModal(iconSpecModal);
      streamOutput('icons --spec', {
        status: 'HTTP/1.1 200 OK · local-explorer',
        ok: true,
        payload: {
          sistema: 'draw-icons (inline SVG sprite)',
          simbolos_registrados: spriteSymbols.length,
          modal: 'aberto'
        }
      }, false);
      return;
    }

    if (lower === 'github') {
      streamOutput('open ' + PROFILE.github, apiRoutes['GET /v1/contact'], false);
      window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
      return;
    }

    if (lower === 'linkedin') {
      streamOutput('open ' + PROFILE.linkedin, apiRoutes['GET /v1/contact'], false);
      window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
      return;
    }

    const aliases = {
      'health': 'GET /v1/health',
      '/v1/health': 'GET /v1/health',
      'get /v1/health': 'GET /v1/health',
      'profile': 'GET /v1/profile',
      '/v1/profile': 'GET /v1/profile',
      'get /v1/profile': 'GET /v1/profile',
      'stack': 'GET /v1/stack',
      '/v1/stack': 'GET /v1/stack',
      'get /v1/stack': 'GET /v1/stack',
      'projects': 'GET /v1/projects',
      'projetos': 'GET /v1/projects',
      '/v1/projects': 'GET /v1/projects',
      'get /v1/projects': 'GET /v1/projects',
      'contact': 'GET /v1/contact',
      'contato': 'GET /v1/contact',
      '/v1/contact': 'GET /v1/contact',
      'get /v1/contact': 'GET /v1/contact',
      'help': 'help',
      'ajuda': 'help'
    };

    const target = aliases[lower];
    if (target && apiRoutes[target]) {
      const label = target.indexOf('GET ') === 0
        ? 'curl -s https://emanuel.dev' + target.replace('GET ', '')
        : input;
      streamOutput(label, apiRoutes[target], false);
    } else {
      streamOutput(input, {
        status: 'HTTP/1.1 404 Not Found · local-explorer',
        ok: false,
        payload: {
          erro: 'Comando ou rota desconhecida',
          entrada: input,
          dica: 'Digite help para listar rotas (/v1/health, /v1/profile, /v1/stack, /v1/projects, /v1/contact) e comandos (cv, email, github, linkedin, fx, theme, icons, clear).'
        }
      }, false);
    }
  }

  routeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      executeCommand(btn.getAttribute('data-route'));
    });
  });

  consoleForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const val = consoleInput.value;
    consoleInput.value = '';
    executeCommand(val);
  });
})();
