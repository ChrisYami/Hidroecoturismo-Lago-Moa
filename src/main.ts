// Los estilos se enlazan desde index.html (<link rel="stylesheet">) para evitar el parpadeo sin estilos.
import { ESPECIES_LAGO_MOA, Especie } from './data/especies';
import { initTours, refreshTours } from './toursMap';
import { FormService, ReservaFormData, WHATSAPP_COORDINADOR } from './services/formService';
import { LANGUAGES, getLang, initI18n, loc, onLangChange, setLang, t } from './i18n';

// Marca de tiempo al cargar la página para validación Time-gate anti-bot
const pageLoadTime = Date.now();

// Cantidad de especies visibles antes de pulsar "Ver todas"
const SPECIES_PREVIEW = 8;
let speciesFilter = 'todos';
let speciesExpanded = false;

document.addEventListener('DOMContentLoaded', () => {
  initI18n();
  initLangSwitch();
  initMobileMenu();
  initNavMore();
  animateHeroTitle();
  initCountUp();
  initSpeciesFilters();
  renderSpecies();
  initSpeciesModal();
  initTours();
  initFormHandler();
  initWhatsAppDirectButton();

  // Al cambiar de idioma se vuelven a dibujar las partes generadas por JavaScript
  onLangChange(() => {
    renderSpecies();
    refreshSpeciesModal();
    refreshTours();
    animateHeroTitle();
  });
});

const svgIcon = (id: string): string => `<svg class="icon" aria-hidden="true"><use href="#${id}"/></svg>`;

/**
 * Selector de idioma: se construye a partir de LANGUAGES (src/i18n/index.ts),
 * así que un idioma nuevo aparece aquí automáticamente.
 */
function initLangSwitch(): void {
  const wrap = document.getElementById('langSwitch');
  const btn = document.getElementById('langBtn');
  const menu = document.getElementById('langMenu');
  const label = document.getElementById('langCurrent');
  if (!wrap || !btn || !menu || !label) return;

  const render = (): void => {
    label.textContent = LANGUAGES[getLang()].short;
    menu.innerHTML = Object.entries(LANGUAGES).map(([code, def]) => `
      <li role="none">
        <button type="button" role="menuitemradio" class="lang-option${code === getLang() ? ' active' : ''}"
          aria-checked="${code === getLang()}" data-lang="${code}" lang="${def.htmlLang}">
          <span class="lang-code">${def.short}</span> ${def.label}
        </button>
      </li>`).join('');
  };

  const setOpen = (open: boolean): void => {
    wrap.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  };

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    setOpen(!wrap.classList.contains('open'));
  });

  menu.addEventListener('click', (e) => {
    const option = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-lang]');
    if (!option) return;
    setLang(option.dataset.lang!);
    setOpen(false);
    btn.focus();
  });

  document.addEventListener('click', (e) => {
    if (!wrap.contains(e.target as Node)) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });

  render();
  onLangChange(render);
}

const prefersReducedMotion = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Submenú "Más" del navbar: se abre con clic (táctil/teclado) y con hover en escritorio (CSS)
 */
function initNavMore(): void {
  const wrap = document.getElementById('navMore');
  const btn = document.getElementById('navMoreBtn');
  if (!wrap || !btn) return;

  const setOpen = (open: boolean): void => {
    wrap.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  };

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    setOpen(!wrap.classList.contains('open'));
  });
  wrap.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('click', (e) => {
    if (!wrap.contains(e.target as Node)) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });
}

/**
 * Animación del título del hero: cada letra aparece de izquierda a derecha y
 * las tres líneas se animan EN PARALELO, así el efecto dura ~1.3 s aunque el
 * título sea largo. Se vuelve a ejecutar al cambiar de idioma.
 */
const CHAR_STEP_MS = 28;   // retraso entre letras de una misma línea
const LINE_STAGGER_MS = 90; // pequeño desfase entre líneas
const HIGHLIGHT_FROM = [212, 163, 115]; // #d4a373
const HIGHLIGHT_TO = [250, 237, 205];   // #faedcd

const escapeHtml = (ch: string): string =>
  ch.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function animateHeroTitle(): void {
  const title = document.querySelector<HTMLElement>('.hero-title');
  if (!title) return;
  const lines = Array.from(title.querySelectorAll<HTMLElement>(':scope > span'));
  const texts = lines.map(line => (line.textContent ?? '').trim().replace(/\s+/g, ' '));

  // Los lectores de pantalla leen el título completo, no letra por letra
  title.setAttribute('aria-label', texts.join(' '));
  if (prefersReducedMotion()) return;

  let lastLineEnd = 0;
  lines.forEach((line, li) => {
    const text = texts[li];
    const isHighlight = line.classList.contains('highlight');
    const letters = text.replace(/\s/g, '').length;
    let i = 0;

    line.setAttribute('aria-hidden', 'true');
    line.innerHTML = text.split(' ').map(word =>
      `<span class="tw-word">${Array.from(word).map(ch => {
        const idx = i++;
        let color = '';
        if (isHighlight) {
          // Reproduce el degradado arena → crema letra por letra
          const k = letters > 1 ? idx / (letters - 1) : 0;
          const rgb = HIGHLIGHT_FROM.map((from, c) => Math.round(from + (HIGHLIGHT_TO[c] - from) * k));
          color = `color: rgb(${rgb.join(',')});`;
        }
        return `<span class="tw-char" style="--d:${li * LINE_STAGGER_MS + idx * CHAR_STEP_MS}ms;${color}">${escapeHtml(ch)}</span>`;
      }).join('')}</span>`
    ).join(' ');

    lastLineEnd = Math.max(lastLineEnd, li * LINE_STAGGER_MS + letters * CHAR_STEP_MS);
  });

  // Cursor de máquina de escribir al final de la última línea
  const lastWord = lines[lines.length - 1]?.querySelector('.tw-word:last-child');
  lastWord?.insertAdjacentHTML('beforeend', `<span class="tw-caret" style="--d:${lastLineEnd}ms"></span>`);

  // Reinicia las animaciones CSS
  title.classList.remove('is-typing');
  void title.offsetWidth;
  title.classList.add('is-typing');
}

/**
 * Contador incremental para cifras como "16 km²", "800 km²", "45+" o "2,900+".
 * Usa easing de salida (rápido al inicio, suave al final) y arranca cuando la
 * cifra entra en pantalla. Se activa con el atributo data-countup.
 */
const COUNT_DURATION_MS = 1600;

function initCountUp(): void {
  const els = document.querySelectorAll<HTMLElement>('[data-countup]');
  if (!els.length) return;

  const prepare = (el: HTMLElement): (() => void) | null => {
    const original = (el.textContent ?? '').trim();
    const match = original.match(/^([^\d]*)([\d.,]+)(.*)$/);
    if (!match) return null;
    const [, prefix, numText, suffix] = match;
    const useGrouping = numText.includes(',');
    const target = parseFloat(numText.replace(/,/g, ''));
    const format = (v: number): string =>
      prefix + (useGrouping ? Math.round(v).toLocaleString('en-US') : String(Math.round(v))) + suffix;

    if (prefersReducedMotion()) return null;
    el.textContent = format(0);

    return () => {
      const start = performance.now();
      const tick = (now: number): void => {
        const p = Math.min(1, (now - start) / COUNT_DURATION_MS);
        const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
        el.textContent = p < 1 ? format(target * eased) : original;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target as HTMLElement;
      observer.unobserve(el);
      const start = starters.get(el);
      // Pequeña espera para coincidir con la entrada (fundido) de las estadísticas
      if (start) window.setTimeout(start, Number(el.dataset.countupDelay ?? 0));
    });
  }, { threshold: 0.5 });

  const starters = new Map<HTMLElement, () => void>();
  els.forEach(el => {
    const start = prepare(el);
    if (!start) return;
    starters.set(el, start);
    observer.observe(el);
  });
}

/**
 * Menú Móvil
 */
function initMobileMenu(): void {
  const toggleBtn = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');

  if (toggleBtn && navMenu) {
    const setOpen = (open: boolean): void => {
      navMenu.classList.toggle('active', open);
      toggleBtn.classList.toggle('active', open);
      toggleBtn.setAttribute('aria-expanded', String(open));
      toggleBtn.setAttribute('aria-label', t(open ? 'nav.close' : 'nav.open'));
    };

    toggleBtn.addEventListener('click', () => {
      setOpen(!navMenu.classList.contains('active'));
    });

    // Cerrar al dar clic en cualquier enlace
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => setOpen(false));
    });
  }

  // Sombra en el header al hacer scroll
  const header = document.getElementById('siteHeader');
  if (header) {
    const onScroll = (): void => { header.classList.toggle('scrolled', window.scrollY > 10); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
}

/**
 * Catálogo de especies con fotografía, filtros y "Ver todas"
 */
const STATUS_CLASS: Record<string, string> = {
  CR: 'status-danger', EN: 'status-danger', VU: 'status-warning', NT: 'status-warning', LC: 'status-safe'
};

function speciesCard(esp: Especie, index: number): string {
  const status = esp.estado
    ? `<span class="species-status ${STATUS_CLASS[esp.estado]}" title="UICN / IUCN: ${esp.estado}">${t(`status.${esp.estado}`)}</span>`
    : '';
  const meta = esp.habitat || esp.amenaza ? `
        <div class="species-meta">
          ${esp.habitat ? `<p><strong>${t('bio.habitat')}</strong> ${loc(esp.habitat)}</p>` : ''}
          ${esp.amenaza ? `<p><strong>${t('bio.threat')}</strong> ${loc(esp.amenaza)}</p>` : ''}
        </div>` : '';

  return `
      <article class="species-card" style="animation-delay: ${Math.min(index % SPECIES_PREVIEW, 8) * 40}ms">
        <figure class="species-photo">
          <img src="images/fauna/${esp.id}.webp" alt="${loc(esp.nombre)} (${esp.cientifico})" loading="lazy" decoding="async" width="480" height="320" />
          ${status}
          <span class="species-zoom" aria-hidden="true">${svgIcon('i-zoom')}</span>
        </figure>
        <!-- Botón que cubre toda la tarjeta: abre la ficha ampliada -->
        <button type="button" class="species-open" data-id="${esp.id}" aria-label="${t('modal.open', { name: loc(esp.nombre) })}"></button>
        <div class="species-body">
          <h4>${loc(esp.nombre)}</h4>
          <p class="species-scientific">${esp.cientifico}</p>
          <p class="species-desc">${loc(esp.descripcion)}</p>
          ${meta}
          <p class="species-credit">${t('bio.photo')} ${esp.fuente}</p>
        </div>
      </article>`;
}

function renderSpecies(): void {
  const container = document.getElementById('speciesContainer');
  const moreBtn = document.getElementById('speciesMore') as HTMLButtonElement | null;
  if (!container) return;

  // Las especies emblemáticas van primero; el resto conserva el orden del inventario
  const filtered = ESPECIES_LAGO_MOA
    .filter(e => speciesFilter === 'todos' || e.categoria === speciesFilter)
    .sort((a, b) => Number(!!b.destacada) - Number(!!a.destacada));

  const visible = speciesExpanded ? filtered : filtered.slice(0, SPECIES_PREVIEW);
  container.innerHTML = visible.map(speciesCard).join('');

  if (moreBtn) {
    const hasMore = filtered.length > SPECIES_PREVIEW;
    moreBtn.hidden = !hasMore;
    moreBtn.textContent = speciesExpanded ? t('bio.less') : t('bio.more', { n: filtered.length });
    moreBtn.setAttribute('aria-expanded', String(speciesExpanded));
  }
}

/**
 * Ficha ampliada de especie: foto a la izquierda (arriba en móvil) y texto a la derecha.
 * Usa <dialog> nativo: Esc, foco atrapado y fondo inerte vienen incluidos.
 */
const CATEGORY_INFO: Record<string, { icon: string; key: string }> = {
  mamiferos: { icon: 'i-paw', key: 'bio.f.mammals' },
  aves: { icon: 'i-bird', key: 'bio.f.birds' },
  peces: { icon: 'i-fish', key: 'bio.f.fish' },
  reptiles: { icon: 'i-turtle', key: 'bio.f.reptiles' }
};
let openSpeciesId: string | null = null;

function fillSpeciesModal(esp: Especie): void {
  const img = document.getElementById('speciesModalImg') as HTMLImageElement | null;
  const bg = document.getElementById('speciesModalBg') as HTMLImageElement | null;
  const body = document.getElementById('speciesModalBody');
  if (!img || !bg || !body) return;

  const src = `images/fauna/${esp.id}.webp`;
  img.src = src;
  bg.src = src;
  img.alt = `${loc(esp.nombre)} (${esp.cientifico})`;

  const cat = CATEGORY_INFO[esp.categoria];
  const status = esp.estado
    ? `<span class="species-status ${STATUS_CLASS[esp.estado]}" title="UICN / IUCN: ${esp.estado}">${t(`status.${esp.estado}`)}</span>`
    : '';
  body.innerHTML = `
    <div class="sm-tags">
      <span class="sm-kicker">${svgIcon(cat.icon)} ${t(cat.key)}</span>
      ${status}
    </div>
    <h3 id="speciesModalTitle">${loc(esp.nombre)}</h3>
    <p class="species-scientific">${esp.cientifico}</p>
    <p class="sm-desc">${loc(esp.descripcion)}</p>
    ${esp.habitat || esp.amenaza ? `
    <dl class="sm-facts">
      ${esp.habitat ? `<div><dt>${t('bio.habitat')}</dt><dd>${loc(esp.habitat)}</dd></div>` : ''}
      ${esp.amenaza ? `<div><dt>${t('bio.threat')}</dt><dd>${loc(esp.amenaza)}</dd></div>` : ''}
    </dl>` : ''}
    <p class="species-credit">${t('bio.photo')} ${esp.fuente}</p>`;
}

function refreshSpeciesModal(): void {
  const esp = ESPECIES_LAGO_MOA.find(e => e.id === openSpeciesId);
  if (esp) fillSpeciesModal(esp);
}

function initSpeciesModal(): void {
  const modal = document.getElementById('speciesModal') as HTMLDialogElement | null;
  const container = document.getElementById('speciesContainer');
  const closeBtn = document.getElementById('speciesModalClose');
  if (!modal || !container || typeof modal.showModal !== 'function') return;

  const close = (): void => modal.close();

  container.addEventListener('click', (e) => {
    const trigger = (e.target as HTMLElement).closest<HTMLButtonElement>('.species-open');
    const esp = ESPECIES_LAGO_MOA.find(x => x.id === trigger?.dataset.id);
    if (!esp) return;
    openSpeciesId = esp.id;
    fillSpeciesModal(esp);
    document.documentElement.classList.add('modal-open'); // evita que la página se desplace detrás
    modal.showModal();
    modal.querySelector<HTMLElement>('.sm-body')?.scrollTo(0, 0);
  });

  closeBtn?.addEventListener('click', close);

  // Clic fuera del cuadro (sobre el fondo oscuro) también cierra
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });

  modal.addEventListener('close', () => {
    document.documentElement.classList.remove('modal-open');
    // Devuelve el foco a la tarjeta que abrió la ficha
    container.querySelector<HTMLButtonElement>(`.species-open[data-id="${openSpeciesId}"]`)?.focus({ preventScroll: true });
    openSpeciesId = null;
  });
}

function initSpeciesFilters(): void {
  // Contador de especies por grupo en cada botón
  document.querySelectorAll<HTMLElement>('[data-count]').forEach(el => {
    const cat = el.dataset.count!;
    el.textContent = String(cat === 'todos'
      ? ESPECIES_LAGO_MOA.length
      : ESPECIES_LAGO_MOA.filter(e => e.categoria === cat).length);
  });

  const buttons = document.querySelectorAll<HTMLButtonElement>('.filter-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      speciesFilter = btn.getAttribute('data-filter') || 'todos';
      speciesExpanded = false;
      renderSpecies();
    });
  });

  const moreBtn = document.getElementById('speciesMore');
  moreBtn?.addEventListener('click', () => {
    const wasExpanded = speciesExpanded;
    speciesExpanded = !speciesExpanded;
    renderSpecies();
    // Al contraer, volver al inicio del catálogo para no quedar perdido más abajo
    if (wasExpanded) document.getElementById('biodiversidad')?.scrollIntoView({ behavior: 'smooth' });
  });
}

/**
 * Manejo del Formulario de Reserva (Google Sheets + Honeypot + Time-gate)
 */
function initFormHandler(): void {
  const form = document.getElementById('reservaForm') as HTMLFormElement | null;
  const feedback = document.getElementById('formFeedback');
  const btnSubmit = document.getElementById('btnSubmit') as HTMLButtonElement | null;
  const btnLabel = btnSubmit?.querySelector('span');

  if (!form || !feedback) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (btnSubmit) btnSubmit.disabled = true;
    if (btnLabel) btnLabel.textContent = t('form.sending');

    const selectPaquete = document.getElementById('paqueteSelect') as HTMLSelectElement;
    const selectedOption = selectPaquete.options[selectPaquete.selectedIndex];

    const formData: ReservaFormData = {
      nombre: (document.getElementById('formNombre') as HTMLInputElement).value,
      email: (document.getElementById('formEmail') as HTMLInputElement).value,
      telefono: (document.getElementById('formTelefono') as HTMLInputElement).value,
      paqueteId: selectPaquete.value,
      paqueteNombre: selectedOption ? selectedOption.text : selectPaquete.value,
      numeroPersonas: parseInt((document.getElementById('formPersonas') as HTMLInputElement).value, 10) || 1,
      fechaTentativa: (document.getElementById('formFecha') as HTMLInputElement).value,
      comentarios: (document.getElementById('formComentarios') as HTMLTextAreaElement).value,
      // Campo trampa Honeypot
      honeypot: (document.getElementById('formHoneypot') as HTMLInputElement).value,
      tiempoCargaMs: pageLoadTime
    };

    const resultado = await FormService.enviarAGoogleSheets(formData);

    // El mensaje incluye datos escritos por el usuario: se inserta como texto, no como HTML
    feedback.className = resultado.exito ? 'form-feedback success' : 'form-feedback error';
    feedback.innerHTML = '<p><strong></strong></p>';
    feedback.querySelector('strong')!.textContent = resultado.mensaje;
    if (resultado.whatsappUrl) {
      const p = document.createElement('p');
      p.className = 'feedback-wa';
      p.textContent = `${t('form.waPrompt')} `;
      const link = document.createElement('a');
      link.href = resultado.whatsappUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = t('form.waLink');
      p.append(link);
      feedback.append(p);
    }

    if (btnSubmit) btnSubmit.disabled = false;
    if (btnLabel) btnLabel.textContent = t('form.submit');

    if (resultado.exito) {
      form.reset();
    }
  });
}

/**
 * Botón Rápido de WhatsApp Flotante / Directo
 */
function initWhatsAppDirectButton(): void {
  const btn = document.getElementById('btnWhatsAppDirect');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const selectPaquete = document.getElementById('paqueteSelect') as HTMLSelectElement | null;
    const paquete = selectPaquete?.options[selectPaquete.selectedIndex]?.text || 'General';
    const text = t('wa.direct', { package: paquete });
    window.open(`https://wa.me/${WHATSAPP_COORDINADOR}?text=${encodeURIComponent(text)}`, '_blank');
  });
}
