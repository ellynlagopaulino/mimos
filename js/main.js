/* Mimos — Pet Care & Stay · interações da landing page */
(() => {
  'use strict';

  /* =====================================================================
     CONFIGURAÇÃO — preencher quando os dados reais estiverem definidos
     ===================================================================== */
  const CONFIG = {
    // Para onde vão as consultas do formulário (ex.: Formspree → 'https://formspree.io/f/abcd1234').
    // Vazio = modo demonstração: mostra a tela de "gracias" sem enviar nada.
    formEndpoint: '',
    // Link do Instagram (perfil: @mimos.petcare.rosario).
    instagram: 'https://www.instagram.com/mimos.petcare.rosario/',
  };

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const smooth = reduceMotion ? 'auto' : 'smooth';
  const debounce = (fn, ms = 150) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };

  /* ---------- Links e ano ---------- */
  if (CONFIG.instagram) {
    $$('[data-link="instagram"]').forEach((a) => { a.href = CONFIG.instagram; a.target = '_blank'; a.rel = 'noopener'; });
  }
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ---------- Header: sombra ao rolar ---------- */
  const header = $('[data-header]');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Menu mobile ---------- */
  const menu = $('[data-menu]');
  const openBtn = $('[data-menu-open]');
  const closeBtn = $('[data-menu-close]');
  const setMenu = (open, { restoreFocus = true } = {}) => {
    menu.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    openBtn.setAttribute('aria-expanded', String(open));
    if (open) closeBtn.focus();
    else if (restoreFocus) openBtn.focus({ preventScroll: true });
  };
  openBtn.addEventListener('click', () => setMenu(true));
  closeBtn.addEventListener('click', () => setMenu(false));
  $$('[data-menu-link]').forEach((a) => a.addEventListener('click', () => setMenu(false, { restoreFocus: false })));
  addEventListener('keydown', (e) => {
    if (!menu.classList.contains('is-open')) return;
    if (e.key === 'Escape') setMenu(false);
    if (e.key === 'Tab') { // mantém o foco dentro do menu
      const f = $$('a, button', menu);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  matchMedia('(min-width: 1100px)').addEventListener('change', (e) => {
    if (e.matches && menu.classList.contains('is-open')) setMenu(false, { restoreFocus: false });
  });

  /* ---------- Animações de entrada ---------- */
  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('is-in');
      revealIO.unobserve(en.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
  $$('[data-reveal]').forEach((el) => revealIO.observe(el));

  /* ---------- Link ativo no menu ---------- */
  const navLinks = $$('.nav a');
  const spyIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${en.target.id}`));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach((s) => spyIO.observe(s));

  /* ---------- Carrosséis ---------- */
  $$('[data-carousel]').forEach((carousel) => {
    const track = $('[data-track]', carousel);
    const prev = $('[data-prev]', carousel);
    const next = $('[data-next]', carousel);
    const dotsWrap = $('[data-dots]', carousel);
    const items = [...track.children];
    let dots = [];

    const stepSize = () => {
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return items[0].getBoundingClientRect().width + gap;
    };
    const update = () => {
      const max = track.scrollWidth - track.clientWidth - 2;
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = track.scrollLeft >= max;
      if (dots.length) {
        const i = track.scrollLeft >= max ? dots.length - 1 : Math.round(track.scrollLeft / stepSize());
        dots.forEach((d, k) => d.setAttribute('aria-current', String(k === Math.min(i, dots.length - 1))));
      }
    };
    const buildDots = () => {
      if (!dotsWrap) return;
      const visible = Math.max(1, Math.floor(track.clientWidth / stepSize() + 0.05));
      const count = Math.max(1, items.length - visible + 1);
      dotsWrap.innerHTML = '';
      dots = [];
      if (count <= 1) return;
      for (let k = 0; k < count; k++) {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', `Ir a la posición ${k + 1}`);
        b.addEventListener('click', () => track.scrollTo({ left: k * stepSize(), behavior: smooth }));
        dotsWrap.append(b);
        dots.push(b);
      }
    };

    prev?.addEventListener('click', () => track.scrollBy({ left: -stepSize(), behavior: smooth }));
    next?.addEventListener('click', () => track.scrollBy({ left: stepSize(), behavior: smooth }));
    track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    addEventListener('resize', debounce(() => { buildDots(); update(); }));
    buildDots();
    update();
  });

  /* ---------- Acordeões (FAQ e equipe) ---------- */
  const setOpen = (btn, open) => {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    btn.setAttribute('aria-expanded', String(open));
    btn.closest('.acc__item')?.classList.toggle('is-open', open);
    if (panel) panel.inert = !open;
  };
  $$('[data-accordion]').forEach((acc) => {
    const btns = $$('.acc__btn', acc);
    btns.forEach((b) => b.addEventListener('click', () => {
      const open = b.getAttribute('aria-expanded') !== 'true';
      btns.forEach((o) => { if (o !== b) setOpen(o, false); });
      setOpen(b, open);
    }));
  });
  $$('.member__toggle').forEach((b) => b.addEventListener('click', () => setOpen(b, b.getAttribute('aria-expanded') !== 'true')));

  /* ---------- Contadores ---------- */
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      countIO.unobserve(en.target);
      const el = en.target;
      const end = Number(el.dataset.count);
      const t0 = performance.now();
      const dur = 1400;
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.6 });
  if (!reduceMotion) $$('[data-count]').forEach((el) => { el.textContent = '0'; countIO.observe(el); });

  /* ---------- CTA flutuante ---------- */
  const floatCta = $('[data-float]');
  const watch = { hero: $('#inicio'), reserve: $('#reservar'), footer: $('.footer') };
  const state = { hero: true, reserve: false, footer: false };
  const floatIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      const key = Object.keys(watch).find((k) => watch[k] === en.target);
      state[key] = en.isIntersecting;
    });
    const visible = !state.hero && !state.reserve && !state.footer;
    floatCta.classList.toggle('is-visible', visible);
    floatCta.inert = !visible;
  });
  Object.values(watch).forEach((el) => el && floatIO.observe(el));
  floatCta.inert = true;

  /* =====================================================================
     FORMULÁRIO DE RESERVA
     ===================================================================== */
  const form = $('#reserva-form');
  const card = $('#form-card');
  const success = $('[data-form-success]');
  const errorBox = $('[data-form-error]');
  const f = {
    nombre: $('#f-nombre'),
    whatsapp: $('#f-whatsapp'),
    companero: $('#f-companero'),
    servicio: $('#f-servicio'),
    desde: $('#f-desde'),
    hasta: $('#f-hasta'),
    raza: $('#f-raza'),
    mensaje: $('#f-mensaje'),
  };
  // grupos de opções (checkbox): o erro fica no contêiner do grupo
  const groups = { animales: $('#f-animales'), tamano: $('#f-tamano') };
  const checked = (name) => $$(`input[name="${name}"]:checked`, form).map((i) => i.value);
  const animales = () => checked('animales');
  let submitted = false;

  // datas: não permitir datas passadas
  const today = (() => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); })();
  f.desde.min = today;
  f.hasta.min = today;
  f.desde.addEventListener('change', () => { f.hasta.min = f.desde.value || today; validate('hasta'); });

  const rules = {
    nombre: () => (f.nombre.value.trim().length >= 2 ? '' : 'Contanos tu nombre.'),
    whatsapp: () => {
      const digits = f.whatsapp.value.replace(/\D/g, '');
      return digits.length >= 8 && digits.length <= 15 ? '' : 'Dejanos un WhatsApp válido para poder escribirte.';
    },
    companero: () => (f.companero.value.trim() ? '' : '¿Cómo se llama? Así lo llamamos por su nombre.'),
    animales: () => (animales().length ? '' : 'Elegí al menos una opción.'),
    tamano: () => (checked('tamano').length ? '' : 'Elegí el tamaño.'),
    raza: () => (f.raza.value.trim() ? '' : 'Contanos la raza (si no tiene, poné “mestizo”).'),
    servicio: () => (f.servicio.value ? '' : 'Elegí un servicio (o “Todavía no sé”).'),
    hasta: () => (f.desde.value && f.hasta.value && f.hasta.value < f.desde.value ? 'La fecha de salida tiene que ser después de la llegada.' : ''),
    mensaje: () => (f.mensaje.value.trim().length >= 10 ? '' : 'Contanos un poco de tu compañero: edad, rutina, mañas, lo que necesite.'),
  };

  function validate(key) {
    const msg = rules[key]();
    const target = groups[key] || f[key];
    const err = $(`#e-${key}`);
    if (err) err.textContent = msg;
    target.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }

  // valida ao sair do campo (se já tiver algo) e corrige em tempo real depois do 1º envio
  Object.keys(rules).forEach((key) => {
    if (groups[key]) {
      groups[key].addEventListener('change', () => { if (submitted) validate(key); });
      return;
    }
    const el = f[key];
    el.addEventListener('blur', () => { if (submitted || el.value) validate(key); });
    el.addEventListener('input', () => { if (submitted || el.getAttribute('aria-invalid') === 'true') validate(key); });
    el.addEventListener('change', () => { if (submitted) validate(key); });
  });

  const flashForm = () => {
    card.classList.remove('flash');
    void card.offsetWidth;
    setTimeout(() => card.classList.add('flash'), 650);
  };
  const showForm = () => { if (!form.hidden) return; form.hidden = false; success.hidden = true; };

  // botões "Consultar" de cada serviço → já deixam o serviço selecionado
  $$('[data-service]').forEach((a) => a.addEventListener('click', () => {
    showForm();
    f.servicio.value = a.dataset.service;
    if (submitted) validate('servicio');
    flashForm();
  }));
  // cards de animais → marcam o tipo de animal
  $$('[data-animal]').forEach((a) => a.addEventListener('click', () => {
    showForm();
    const cb = $(`input[name="animales"][value="${a.dataset.animal}"]`, form);
    if (cb) cb.checked = true;
    if (submitted) validate('animales');
    flashForm();
  }));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    submitted = true;
    errorBox.hidden = true;

    const order = ['nombre', 'whatsapp', 'companero', 'animales', 'tamano', 'raza', 'servicio', 'hasta', 'mensaje'];
    const invalid = order.filter((k) => !validate(k));
    if (invalid.length) {
      const first = groups[invalid[0]] ? $(`input[name="${invalid[0]}"]`, form) : f[invalid[0]];
      first.focus();
      return;
    }

    const data = new FormData(form);
    const honeypot = data.get('_gotcha');
    data.delete('animales');
    data.set('animales', animales().join(', '));
    data.delete('tamano');
    data.set('tamano', checked('tamano').join(', '));
    data.set('_subject', `Nueva consulta Mimos — ${f.companero.value.trim()} (${f.servicio.value})`);

    card.classList.add('is-sending');
    try {
      if (honeypot) {
        // spam: finge sucesso sem enviar
      } else if (CONFIG.formEndpoint) {
        const res = await fetch(CONFIG.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
      } else {
        await new Promise((r) => setTimeout(r, 900));
        console.info('[Mimos] Modo demostración — configurá CONFIG.formEndpoint en js/main.js para recibir las consultas.', Object.fromEntries(data));
      }
      $('[data-out="nombre"]', success).textContent = f.nombre.value.trim().split(/\s+/)[0];
      $('[data-out="companero"]', success).textContent = f.companero.value.trim();
      form.hidden = true;
      success.hidden = false;
      success.focus({ preventScroll: true });
      card.scrollIntoView({ behavior: smooth, block: 'center' });
    } catch (err) {
      console.error('[Mimos] Error al enviar el formulario', err);
      errorBox.hidden = false;
    } finally {
      card.classList.remove('is-sending');
    }
  });

  $('[data-form-reset]').addEventListener('click', () => {
    form.reset();
    submitted = false;
    $$('[aria-invalid]', form).forEach((el) => el.setAttribute('aria-invalid', 'false'));
    $$('.err', form).forEach((el) => { el.textContent = ''; });
    f.hasta.min = today;
    showForm();
    f.nombre.focus();
  });
})();
