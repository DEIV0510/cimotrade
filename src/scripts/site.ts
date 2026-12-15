// Interacciones del sitio. Sin dependencias.
const html = document.documentElement;
html.classList.add('js');

/* ── Cabecera: se esconde al bajar y vuelve al subir ── */
const header = document.querySelector<HTMLElement>('[data-header]');
if (header) {
  let lastY = scrollY;
  let ticking = false;
  const update = () => {
    ticking = false;
    const y = scrollY;
    if (y < 480 || y < lastY - 4) header.dataset.hidden = 'false';
    else if (y > lastY + 4 && !document.querySelector('dialog[open]')) header.dataset.hidden = 'true';
    lastY = y;
  };
  addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  }, { passive: true });
  header.addEventListener('focusin', () => (header.dataset.hidden = 'false'));
}

/* ── Menú móvil ── */
const menu = document.getElementById('mobile-menu') as HTMLDialogElement | null;
document.addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  if (t.closest('[data-menu-open]') && menu && !menu.open) {
    menu.showModal();
    html.classList.add('menu-open');
  }
  if (t.closest('[data-menu-close]') && menu?.open) menu.close();
});
menu?.addEventListener('close', () => html.classList.remove('menu-open'));

/* ── Cambio de idioma: conserva la sección en la que se está (#cpo, #contact…) ── */
document.querySelectorAll<HTMLAnchorElement>('[data-lang-link]').forEach((a) => {
  a.addEventListener('click', () => (a.hash = location.hash));
});

/* ── Entradas al hacer scroll ── */
const io = new IntersectionObserver(
  (entries) => {
    for (const en of entries) {
      if (!en.isIntersecting) continue;
      const el = en.target as HTMLElement;
      if (el.dataset.delay) el.style.setProperty('--d', `${el.dataset.delay}ms`);
      el.classList.add('is-in');
      io.unobserve(el);
    }
  },
  { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
);
document.querySelectorAll('.reveal, [data-map]').forEach((el) => io.observe(el));

/* ── WhatsApp fijo: ni sobre la portada ni sobre el formulario ── */
const waFloat = document.querySelector<HTMLElement>('[data-wa-float]');
if (waFloat) {
  const tapan = new Set<Element>();
  const ver = new IntersectionObserver(
    (entries) => {
      for (const en of entries) {
        if (en.isIntersecting) tapan.add(en.target);
        else tapan.delete(en.target);
      }
      waFloat.dataset.oculto = String(tapan.size > 0);
    },
    { rootMargin: '0px 0px -30% 0px' }
  );
  document.querySelectorAll('[data-hero], .contact__form').forEach((el) => ver.observe(el));
}

/* ── Productos en el celular: cada uno se despliega al tocarlo ── */
const prods = [...document.querySelectorAll<HTMLElement>('.prod')];
if (prods.length) {
  const ancho = matchMedia('(min-width: 1000px)');
  const boton = (p: HTMLElement) => p.querySelector<HTMLButtonElement>('[data-prod-btn]')!;
  const abrir = (p: HTMLElement, si: boolean) => {
    p.dataset.open = String(si);
    boton(p).setAttribute('aria-expanded', String(si));
  };
  const ajustar = () =>
    prods.forEach((p) => {
      // En PC el texto siempre se ve: el botón solo hace de título.
      boton(p).disabled = ancho.matches;
      if (ancho.matches) boton(p).removeAttribute('aria-expanded');
      else abrir(p, p.dataset.open === 'true' || `#${p.id}` === location.hash);
    });
  ajustar();
  ancho.addEventListener('change', ajustar);
  prods.forEach((p) => boton(p).addEventListener('click', () => abrir(p, p.dataset.open !== 'true')));
  addEventListener('hashchange', () => {
    const p = prods.find((x) => `#${x.id}` === location.hash);
    if (p && !ancho.matches) abrir(p, true);
  });
}

/* ── Formulario: prepara el mensaje y abre WhatsApp o el correo ── */
const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
if (form) {
  const status = form.querySelector<HTMLElement>('[data-form-status]')!;
  const nota = status.textContent ?? '';
  const done = form.parentElement!.querySelector<HTMLElement>('[data-form-done]')!;
  const prod = form.querySelector<HTMLSelectElement>('[data-producto]')!;

  // «Solicitar cotización» en un producto lo deja elegido en el formulario.
  document.querySelectorAll<HTMLElement>('[data-pedir]').forEach((a) =>
    a.addEventListener('click', () => {
      const opt = [...prod.options].find((o) => o.dataset.id === a.dataset.pedir);
      if (opt) prod.value = opt.value;
      form.hidden = false;
      done.hidden = true;
    })
  );

  form.addEventListener('input', (e) => {
    const f = e.target as HTMLInputElement;
    if (f.getAttribute('aria-invalid') === 'true' && f.checkValidity()) f.removeAttribute('aria-invalid');
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const malos = [...form.querySelectorAll<HTMLInputElement>('input, textarea, select')].filter((f) => {
      const ok = f.checkValidity();
      if (ok) f.removeAttribute('aria-invalid');
      else f.setAttribute('aria-invalid', 'true');
      return !ok;
    });
    status.textContent = malos.length ? form.dataset.error! : nota;
    status.dataset.kind = malos.length ? 'error' : 'info';
    if (malos.length) return malos[0].focus();

    const datos = [...form.querySelectorAll<HTMLInputElement>('[data-l]')]
      .filter((f) => f.value.trim())
      .map((f) => `${f.dataset.l}: ${f.value.trim()}`);
    const msg = form.querySelector<HTMLTextAreaElement>('[name="mensaje"]')!.value.trim();
    const texto = [form.dataset.saludo!, '', ...datos, ...(msg ? ['', msg] : [])].join('\n');

    if ((e.submitter as HTMLButtonElement | null)?.value === 'mail') {
      const asunto = `${form.dataset.asunto} — ${prod.value}`;
      location.href = `mailto:${form.dataset.mail}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(texto.replace(/\n/g, '\r\n'))}`;
    } else {
      const url = `https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(texto)}`;
      // Sin «noopener» en el tercer argumento: con él window.open devuelve null siempre
      // y no se sabría si se abrió. Se corta el vínculo a mano.
      const w = window.open(url, '_blank');
      if (w) w.opener = null;
      else location.href = url;
    }
    form.hidden = true;
    done.hidden = false;
    done.focus();
  });

  done.querySelector('[data-form-again]')!.addEventListener('click', () => {
    form.reset();
    form.hidden = false;
    done.hidden = true;
    form.querySelector<HTMLInputElement>('input')?.focus();
  });
}
