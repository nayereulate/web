// =========================================================================
// NAYER | EULATE — UI global (todas las páginas)
//   · toast(msg, icon)        notificaciones breves
//   · copyText(text)          copiar con respaldo para navegadores viejos
//   · Paleta de comandos      Ctrl/⌘+K o "/" — navegar, redes y acciones
//   · Efectos CRT on/off      se recuerda en este navegador
//   · Código Konami           ↑↑↓↓←→←→BA
// =========================================================================
(function () {
  const root = document.documentElement;
  const icon = window.icon || function () { return ''; };
  const WHATSAPP = 'https://wa.me/59168518643';

  // ---------------- Toasts ----------------
  const toastWrap = document.createElement('div');
  toastWrap.className = 'toasts';
  toastWrap.setAttribute('role', 'status');
  toastWrap.setAttribute('aria-live', 'polite');
  document.body.appendChild(toastWrap);

  window.toast = function (msg, iconName) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = icon(iconName || 'check') + '<span></span>';
    t.querySelector('span').textContent = msg;
    toastWrap.appendChild(t);
    requestAnimationFrame(() => t.classList.add('show'));
    setTimeout(() => {
      t.classList.remove('show');
      setTimeout(() => t.remove(), 300);
    }, 2600);
  };

  // ---------------- Copiar ----------------
  window.copyText = async function (text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const tmp = document.createElement('textarea');
      tmp.value = text;
      tmp.setAttribute('readonly', '');
      tmp.style.position = 'fixed';
      tmp.style.opacity = '0';
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand('copy');
      tmp.remove();
    }
  };

  function sharePage() {
    const data = { title: document.title, url: location.href.split('#')[0] };
    if (navigator.share) {
      navigator.share(data).catch(() => {});
    } else {
      window.copyText(data.url).then(() => window.toast('Enlace copiado', 'link'));
    }
  }
  window.sharePage = sharePage;

  // ---------------- Efectos CRT ----------------
  function fxOn() { return !root.classList.contains('fx-off'); }
  function syncFxButtons() {
    document.querySelectorAll('[data-fx-toggle]').forEach((b) => {
      b.setAttribute('aria-pressed', fxOn() ? 'true' : 'false');
      const label = b.querySelector('[data-fx-label]');
      if (label) label.textContent = fxOn() ? 'EFECTOS: ON' : 'EFECTOS: OFF';
    });
  }
  function setFx(on) {
    root.classList.toggle('fx-off', !on);
    try { localStorage.setItem('ne-fx', on ? 'on' : 'off'); } catch (e) { /* sin almacenamiento */ }
    syncFxButtons();
    window.dispatchEvent(new CustomEvent('fxchange', { detail: on }));
    window.toast(on ? 'Efectos retro activados' : 'Modo ligero: efectos desactivados', 'sliders');
  }
  document.querySelectorAll('[data-fx-toggle]').forEach((b) => b.addEventListener('click', () => setFx(!fxOn())));
  syncFxButtons();

  // ---------------- Paleta de comandos ----------------
  // Rutas relativas a la raíz del sitio: las páginas de /studio declaran data-root="../"
  const ROOT = root.getAttribute('data-root') || '';
  const STUDIO = root.getAttribute('data-experience') === 'studio';

  const SOCIAL = [
    { g: 'Redes', label: 'YouTube', icon: 'youtube', href: 'https://www.youtube.com/@nayerdev', ext: true },
    { g: 'Redes', label: 'Twitch', icon: 'twitch', href: 'https://www.twitch.tv/nayer_eulate_m', ext: true, k: 'stream directo' },
    { g: 'Redes', label: 'TikTok', icon: 'tiktok', href: 'https://www.tiktok.com/@nayer.dev', ext: true },
    { g: 'Redes', label: 'GitHub', icon: 'github', href: 'https://github.com/nayereulate', ext: true, k: 'codigo repos' },
    { g: 'Redes', label: 'Discord', icon: 'discord', href: 'https://discord.gg/3p7HU2fUN', ext: true, k: 'comunidad' }
  ];
  const COMMON = [
    { g: 'Acciones', label: 'Compartir esta página', icon: 'share', run: sharePage, k: 'copiar enlace link' },
    { g: 'Acciones', label: 'Volver arriba', icon: 'arrow-up', run: () => window.scrollTo({ top: 0, behavior: 'smooth' }), k: 'top inicio' }
  ];

  // Experiencia de seguidores (estilo retro)
  const FAN_COMMANDS = [
    { g: 'Comunidad', label: 'Inicio', icon: 'gamepad', href: 'index.html', k: 'home portal' },
    { g: 'Comunidad', label: 'Mis redes', icon: 'link', href: 'landing.html#redes', k: 'youtube twitch tiktok instagram' },
    { g: 'Comunidad', label: 'Sobre mí', icon: 'user', href: 'landing.html#sobre-nayer', k: 'about biografia historia umss' },
    { g: 'Comunidad', label: 'Lo que construyo', icon: 'folder', href: 'landing.html#creaciones', k: 'creaciones proyectos portafolio apps' },
    { g: 'Comunidad', label: 'Releases y descargas', icon: 'download', href: 'landing.html#releases', k: 'descargar apk exe versiones' },
    { g: 'Comunidad', label: 'Apps: todas mis apps', icon: 'phone', href: 'apps/', k: 'tienda store descargar android' },
    { g: 'Comunidad', label: 'DigitalBook: cuaderno con IA', icon: 'book', href: 'digitalbook/', k: 'app android tablet notas apuntes ia tutor' },
    { g: 'Comunidad', label: 'DigitalBook: ser tester (3 meses de Pro gratis)', icon: 'gamepad', href: 'digitalbook/probar.html', k: 'tester prueba beta gratis pro' },
    { g: 'Comunidad', label: 'DigitalBook: política de privacidad', icon: 'shield', href: 'digitalbook/privacidad.html', k: 'privacidad datos borrar cuenta' },
    { g: 'Comunidad', label: 'DigitalBook: términos y condiciones', icon: 'book', href: 'digitalbook/terminos.html', k: 'terminos condiciones creditos suscripcion pro reembolso' },
    { g: 'Comunidad', label: 'Apoyar el proyecto', icon: 'heart', href: 'landing.html#apoyar', k: 'donar donacion qr' },
    { g: 'Nayer Studio', label: 'Ir a Nayer Studio (clientes)', icon: 'briefcase', href: 'studio/index.html', k: 'servicios contratar agencia cotizar' }
  ].concat(SOCIAL, [
    { g: 'Acciones', label: 'Activar / desactivar efectos', icon: 'sliders', run: () => setFx(!fxOn()), k: 'crt animaciones rendimiento ligero' }
  ], COMMON);

  // Experiencia de clientes (Nayer Studio)
  const STUDIO_COMMANDS = [
    { g: 'Nayer Studio', label: 'Inicio del estudio', icon: 'briefcase', href: 'studio/index.html', k: 'home servicios' },
    { g: 'Nayer Studio', label: 'Desarrollo de software', icon: 'code', href: 'studio/software.html', k: 'web apps android escritorio automatizacion bots' },
    { g: 'Nayer Studio', label: 'Planes de software', icon: 'layers', href: 'studio/software.html#planes', k: 'niveles paquetes precio' },
    { g: 'Nayer Studio', label: 'Casos de proyecto', icon: 'folder', href: 'studio/software.html#casos', k: 'portafolio nayercontrol nayervr digitalbook' },
    { g: 'Nayer Studio', label: 'Contenido y marcas', icon: 'video', href: 'studio/contenido.html', k: 'edicion stream obs colaboracion patrocinio' },
    { g: 'Nayer Studio', label: 'Cotizar un proyecto', icon: 'calculator', href: 'studio/cotizar.html', k: 'presupuesto estimar precio tiempo brief' },
    { g: 'Nayer Studio', label: 'Contacto', icon: 'chat', href: 'studio/contacto.html', k: 'whatsapp telegram mensaje' },
    { g: 'Contacto', label: 'Escribir por WhatsApp', icon: 'whatsapp', href: WHATSAPP, ext: true, k: 'mensaje chat' },
    { g: 'Contacto', label: 'Escribir por Telegram', icon: 'send', href: (window.NS_CONFIG && window.NS_CONFIG.telegram) || 'https://t.me/+59168518643', ext: true, k: 'mensaje chat' },
    { g: 'Comunidad', label: 'Ir a la comunidad (seguidores)', icon: 'gamepad', href: 'landing.html', k: 'redes proyectos fan' }
  ].concat(COMMON);

  const COMMANDS = (STUDIO ? STUDIO_COMMANDS : FAN_COMMANDS).map((c) =>
    c.href && !c.ext ? Object.assign({}, c, { href: ROOT + c.href }) : c);

  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  const pal = document.createElement('div');
  pal.className = 'cmdk';
  pal.hidden = true;
  pal.innerHTML =
    '<div class="cmdk__backdrop" data-close></div>' +
    '<div class="cmdk__panel" role="dialog" aria-modal="true" aria-label="Buscador del sitio">' +
      '<div class="cmdk__search">' + icon('search') +
        '<input type="text" class="cmdk__input" placeholder="Busca una página, red o acción..." aria-label="Buscar" ' +
        'role="combobox" aria-expanded="true" aria-controls="cmdkList" autocomplete="off" spellcheck="false">' +
        '<kbd>ESC</kbd></div>' +
      '<ul class="cmdk__list" id="cmdkList" role="listbox"></ul>' +
      '<div class="cmdk__foot"><span><kbd>↑</kbd><kbd>↓</kbd> navegar</span><span><kbd>↵</kbd> abrir</span><span><kbd>Ctrl</kbd><kbd>K</kbd> abrir/cerrar</span></div>' +
    '</div>';
  document.body.appendChild(pal);

  const input = pal.querySelector('.cmdk__input');
  const list = pal.querySelector('.cmdk__list');
  let results = [];
  let active = 0;
  let lastFocus = null;

  function render() {
    const q = norm(input.value.trim());
    results = COMMANDS.filter((c) => !q || norm(c.label + ' ' + c.g + ' ' + (c.k || '')).includes(q));
    active = Math.min(active, Math.max(results.length - 1, 0));
    list.innerHTML = '';
    if (!results.length) {
      list.innerHTML = '<li class="cmdk__empty">Sin resultados. Prueba con "software", "stream" o "descargar".</li>';
      input.removeAttribute('aria-activedescendant');
      return;
    }
    let group = '';
    results.forEach((c, i) => {
      if (c.g !== group) {
        group = c.g;
        const h = document.createElement('li');
        h.className = 'cmdk__group';
        h.setAttribute('role', 'presentation');
        h.textContent = group;
        list.appendChild(h);
      }
      const li = document.createElement('li');
      li.className = 'cmdk__item' + (i === active ? ' is-active' : '');
      li.id = 'cmdk-opt-' + i;
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', i === active ? 'true' : 'false');
      li.innerHTML = icon(c.icon) + '<span></span>' + (c.ext ? icon('external', 'cmdk__ext') : '');
      li.querySelector('span').textContent = c.label;
      li.addEventListener('mousemove', () => { if (active !== i) { active = i; highlight(); } });
      li.addEventListener('click', () => exec(c));
      list.appendChild(li);
    });
    input.setAttribute('aria-activedescendant', 'cmdk-opt-' + active);
  }

  function highlight() {
    list.querySelectorAll('.cmdk__item').forEach((el) => {
      const on = el.id === 'cmdk-opt-' + active;
      el.classList.toggle('is-active', on);
      el.setAttribute('aria-selected', on ? 'true' : 'false');
      if (on) el.scrollIntoView({ block: 'nearest' });
    });
    input.setAttribute('aria-activedescendant', 'cmdk-opt-' + active);
  }

  function exec(c) {
    close();
    if (c.run) { c.run(); return; }
    if (c.ext) { window.open(c.href, '_blank', 'noopener'); return; }
    window.location.href = c.href;
  }

  function open() {
    if (!pal.hidden) return;
    lastFocus = document.activeElement;
    pal.hidden = false;
    input.value = '';
    active = 0;
    render();
    document.body.classList.add('cmdk-open');
    requestAnimationFrame(() => { pal.classList.add('show'); input.focus(); });
  }
  function close() {
    if (pal.hidden) return;
    pal.classList.remove('show');
    document.body.classList.remove('cmdk-open');
    pal.hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  window.openPalette = open;

  input.addEventListener('input', () => { active = 0; render(); });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); active = (active + 1) % Math.max(results.length, 1); highlight(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); active = (active - 1 + results.length) % Math.max(results.length, 1); highlight(); }
    else if (e.key === 'Enter') { e.preventDefault(); if (results[active]) exec(results[active]); }
    else if (e.key === 'Tab') { e.preventDefault(); } // el foco se queda en el buscador
  });
  pal.addEventListener('click', (e) => { if (e.target.hasAttribute('data-close')) close(); });
  document.querySelectorAll('[data-cmdk]').forEach((b) => b.addEventListener('click', open));

  function typingInField(el) {
    return el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
  }

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      pal.hidden ? open() : close();
    } else if (e.key === '/' && pal.hidden && !typingInField(document.activeElement)) {
      e.preventDefault();
      open();
    } else if (e.key === 'Escape' && !pal.hidden) {
      close();
    }
  });

  // Etiqueta del atajo según sistema
  if (/Mac|iPhone|iPad/.test(navigator.platform || '')) {
    document.querySelectorAll('[data-mod-key]').forEach((k) => { k.textContent = '⌘'; });
  }

  // ---------------- Código Konami ----------------
  const KONAMI = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];
  let kPos = 0;
  window.addEventListener('keydown', (e) => {
    const key = (e.key || '').toLowerCase();
    kPos = key === KONAMI[kPos] ? kPos + 1 : (key === KONAMI[0] ? 1 : 0);
    if (kPos === KONAMI.length) { kPos = 0; godMode(); }
  });

  function godMode() {
    window.toast('GOD MODE ACTIVADO · +30 vidas', 'invader');
    root.classList.add('god-mode');
    setTimeout(() => root.classList.remove('god-mode'), 6000);
    if (root.classList.contains('fx-off') || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = ['#00f0ff', '#ff2bd6', '#ffe66d', '#39ff88', '#a239ff'];
    const layer = document.createElement('div');
    layer.className = 'pixel-rain';
    layer.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 90; i++) {
      const p = document.createElement('i');
      p.style.left = Math.random() * 100 + 'vw';
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = (Math.random() * 1.2).toFixed(2) + 's';
      p.style.animationDuration = (1.6 + Math.random() * 1.6).toFixed(2) + 's';
      const size = 4 + Math.round(Math.random() * 3) * 2;
      p.style.width = p.style.height = size + 'px';
      layer.appendChild(p);
    }
    document.body.appendChild(layer);
    setTimeout(() => layer.remove(), 4000);
  }
})();
