/**
 * Mapa interactivo de rutas y paquetes (sección #paquetes / #llegar).
 * Usa Leaflet (cargado desde CDN en index.html) con imágenes satelitales de Esri.
 * Los datos de cada tour están en src/data/tours.ts.
 */
import { GEO } from './data/lagoMoaGeo';
import { LUGARES, TOURS, type LatLng, type Modo, type Tour } from './data/tours';
import { loc, t } from './i18n';

// Leaflet se carga como script global desde index.html
declare const L: any;

const MODOS: Record<Modo, { icon: string; color: string; dash: string | null }> = {
  car: { icon: '🚙', color: '#f2b266', dash: null },
  walk: { icon: '🚶', color: '#d6b8ff', dash: '2 9' },
  boat: { icon: '🛶', color: '#6cc4ff', dash: '10 8' },
  stay: { icon: '⛺', color: '#86d6ab', dash: null }
};
const DURACION_S = 45;          // segundos que dura el recorrido completo a velocidad x1
const MIN_TRAMO: Record<Modo, number> = { car: 3000, walk: 3000, boat: 3000, stay: 6000 };

const $ = <T extends HTMLElement>(id: string): T | null => document.getElementById(id) as T | null;
const rad = (g: number): number => (g * Math.PI) / 180;

function dist(a: LatLng, b: LatLng): number {
  const dl = rad(b[0] - a[0]);
  const dn = rad(b[1] - a[1]);
  const h = Math.sin(dl / 2) ** 2 + Math.cos(rad(a[0])) * Math.cos(rad(b[0])) * Math.sin(dn / 2) ** 2;
  return 12742000 * Math.asin(Math.sqrt(h));
}

let map: any = null;
let placesLayer: any = null;
let routeLayer: any = null;
let progressLine: any = null;
let marker: any = null;
let basinLayer: any = null;
let lakeLayers: any[] = [];

let tourIdx = 0;
let lens: number[] = [];
let eff: number[] = [];
let cum: number[] = [0];
let total = 1;
let pos = 0;
let playing = false;
let last = 0;
let curStep = -1;

const tour = (): Tour => TOURS[tourIdx];

export function initTours(): void {
  const mapEl = $('tourMap');
  if (!mapEl) return;
  computeTimeline();
  renderTexts();
  bindControls();
  if (typeof L === 'undefined') {
    mapEl.textContent = t('tours.map.error');
    mapEl.classList.add('tour-map-error');
    return;
  }
  createMap(mapEl);
  selectTour(0);
}

/** Se llama al cambiar de idioma: actualiza textos sin reiniciar la animación. */
export function refreshTours(): void {
  renderTexts();
  if (!map) return;
  drawPlaces();
  basinLayer?.setTooltipContent(t('tours.basin'));
  lakeLayers.forEach(l => l.setTooltipContent(t('tours.lake')));
}

function createMap(el: HTMLElement): void {
  map = L.map(el, { scrollWheelZoom: false, dragging: !L.Browser.mobile, tap: false });
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    maxZoom: 18,
    attribution: 'Imágenes © Esri'
  }).addTo(map);

  basinLayer = L.polygon(GEO.cuenca, { color: '#e8a21a', weight: 2, fillColor: '#e8a21a', fillOpacity: 0.08, dashArray: '2 5' })
    .bindTooltip(t('tours.basin')).addTo(map);
  GEO.rios.forEach(r => L.polyline(r, { color: '#7fc4ff', weight: 1.5, opacity: 0.55, interactive: false }).addTo(map));
  lakeLayers = GEO.lago.map(r => L.polygon(r, { color: '#2b8cd6', weight: 1, fillColor: '#2b8cd6', fillOpacity: 0.45 })
    .bindTooltip(t('tours.lake')).addTo(map));

  placesLayer = L.layerGroup().addTo(map);
  routeLayer = L.layerGroup().addTo(map);
  progressLine = L.polyline([], { color: '#e8a21a', weight: 6, opacity: 0.95 }).addTo(map);
  drawPlaces();
  map.fitBounds(L.latLngBounds(LUGARES.map(p => p.pos)).pad(0.15));

  marker = L.marker(LUGARES[0].pos, {
    icon: L.divIcon({ className: '', html: '<div class="tour-pin" aria-hidden="true"></div>', iconSize: [38, 38], iconAnchor: [19, 19] }),
    zIndexOffset: 1000,
    keyboard: false
  }).addTo(map);

  // El mapa necesita recalcular su tamaño cuando cambia el diseño de la página
  new ResizeObserver(() => map.invalidateSize()).observe(el);
}

function drawPlaces(): void {
  placesLayer.clearLayers();
  LUGARES.forEach(p => {
    L.circleMarker(p.pos, { radius: 5, color: '#fff', weight: 2, fillColor: '#1f5a3a', fillOpacity: 1 })
      .bindTooltip(loc(p.nombre), { permanent: true, direction: 'right', className: 'tour-place' })
      .addTo(placesLayer);
  });
}

function computeTimeline(): void {
  lens = tour().tramos.map(s => {
    let l = 0;
    for (let k = 1; k < s.ruta.length; k++) l += dist(s.ruta[k - 1], s.ruta[k]);
    return l;
  });
  eff = tour().tramos.map((s, k) => Math.max(lens[k], MIN_TRAMO[s.modo]));
  cum = [0];
  eff.forEach(e => cum.push(cum[cum.length - 1] + e));
  total = cum[cum.length - 1];
}

function selectTour(i: number): void {
  tourIdx = i;
  playing = false;
  curStep = -1;
  computeTimeline();
  if (map) {
    routeLayer.clearLayers();
    tour().tramos.forEach(s => {
      if (s.modo === 'stay') return;
      const m = MODOS[s.modo];
      L.polyline(s.ruta, { color: m.color, weight: 4, opacity: 0.95, dashArray: m.dash, lineCap: 'round' }).addTo(routeLayer);
    });
    const all = tour().tramos.flatMap(s => s.ruta);
    map.fitBounds(L.latLngBounds(all).pad(0.12));
  }
  renderTexts();
  setPos(0);
}

function setPos(p: number): void {
  pos = Math.max(0, Math.min(total, p));
  const steps = tour().tramos;
  let k = cum.findIndex((_, j) => j < steps.length && pos < cum[j + 1]);
  if (k < 0) k = steps.length - 1;
  const s = steps[k];
  const f = Math.min(1, (pos - cum[k]) / eff[k]);
  const path = s.ruta;

  let pt: LatLng = path[0];
  const part: LatLng[] = [path[0]];
  if (lens[k] > 0) {
    const target = f * lens[k];
    let acc = 0;
    for (let j = 1; j < path.length; j++) {
      const dd = dist(path[j - 1], path[j]);
      if (acc + dd >= target) {
        const u = dd ? (target - acc) / dd : 0;
        pt = [path[j - 1][0] + (path[j][0] - path[j - 1][0]) * u, path[j - 1][1] + (path[j][1] - path[j - 1][1]) * u];
        part.push(pt);
        break;
      }
      acc += dd;
      part.push(path[j]);
      pt = path[j];
    }
  }

  if (map) {
    let done: LatLng[] = [];
    for (let j = 0; j < k; j++) if (steps[j].modo !== 'stay') done = done.concat(steps[j].ruta);
    if (s.modo !== 'stay') done = done.concat(part);
    progressLine.setLatLngs(done);
    marker.setLatLng(pt);
    const holder = marker.getElement()?.firstChild as HTMLElement | null;
    if (holder) holder.textContent = MODOS[s.modo].icon;
    if (k !== curStep && playing && s.modo !== 'stay') map.panTo(pt, { animate: true, duration: 0.8 });
  }
  if (k !== curStep) {
    curStep = k;
    markActiveDay();
  }
  const bar = $<HTMLInputElement>('tourBar');
  if (bar) bar.value = String(Math.round((pos / total) * 1000));
}

/** Resalta el tramo actual y lo desplaza dentro de la lista, sin mover la página. */
function markActiveDay(): void {
  const list = $('tourDays');
  if (!list) return;
  let active: HTMLElement | null = null;
  list.querySelectorAll<HTMLElement>('.tour-day').forEach((b, j) => {
    const on = j === curStep;
    b.classList.toggle('on', on);
    if (on) active = b;
  });
  if (active) {
    const el = active as HTMLElement;
    list.scrollTop = el.offsetTop - list.clientHeight / 2 + el.clientHeight / 2;
  }
}

function tick(now: number): void {
  if (!playing) return;
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  const speed = Number($<HTMLSelectElement>('tourSpeed')?.value || 1);
  setPos(pos + (dt * total / DURACION_S) * speed);
  if (pos >= total) {
    playing = false;
    updatePlayLabel();
    return;
  }
  requestAnimationFrame(tick);
}

function updatePlayLabel(): void {
  const b = $('tourPlay');
  if (b) b.textContent = t(playing ? 'tours.pause' : 'tours.play');
}

function togglePlay(): void {
  if (playing) {
    playing = false;
    updatePlayLabel();
    return;
  }
  if (pos >= total) setPos(0);
  playing = true;
  last = performance.now();
  updatePlayLabel();
  requestAnimationFrame(tick);
}

function renderTexts(): void {
  const tabs = $('tourTabs');
  if (tabs) {
    tabs.innerHTML = TOURS.map((tr, i) => `
      <button type="button" class="tour-tab" role="tab" data-i="${i}" aria-selected="${i === tourIdx}">
        <strong>${loc(tr.nombre)} · ${loc(tr.duracion)}</strong>
        <span>${loc(tr.tipo)}</span>
      </button>`).join('');
  }
  const summary = $('tourSummary');
  if (summary) summary.textContent = loc(tour().resumen);
  const days = $('tourDays');
  if (days) {
    days.innerHTML = tour().tramos.map((s, k) => `
      <li><button type="button" class="tour-day${k === curStep ? ' on' : ''}" data-k="${k}">
        <span class="tour-day-icon" aria-hidden="true">${MODOS[s.modo].icon}</span>
        <span class="tour-day-head">${loc(s.dia)} · ${t('tours.mode.' + s.modo)}</span>
        <span class="tour-day-text">${loc(s.texto)}</span>
      </button></li>`).join('');
  }
  updatePlayLabel();
  const reset = $('tourReset');
  if (reset) reset.textContent = t('tours.reset');
  $('tourSpeed')?.setAttribute('aria-label', t('tours.speed'));
  $('tourBar')?.setAttribute('aria-label', t('tours.progress'));
  const legend = $('tourLegend');
  if (legend) {
    legend.innerHTML = (['car', 'walk', 'boat', 'stay'] as Modo[])
      .map(m => `<span>${MODOS[m].icon} ${t('tours.mode.' + m)}</span>`).join('');
  }
  const book = $('tourBook');
  if (book) book.textContent = t('tours.book', { name: `${loc(tour().nombre)} (${loc(tour().duracion)})` });
}

function bindControls(): void {
  $('tourTabs')?.addEventListener('click', e => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('.tour-tab');
    if (b) selectTour(Number(b.dataset.i));
  });
  $('tourDays')?.addEventListener('click', e => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('.tour-day');
    if (!b) return;
    const k = Number(b.dataset.k);
    setPos(cum[k] + 1);
    const s = tour().tramos[k];
    if (map && s.modo !== 'stay') map.fitBounds(L.polyline(s.ruta).getBounds().pad(0.4));
  });
  $('tourPlay')?.addEventListener('click', togglePlay);
  $('tourReset')?.addEventListener('click', () => {
    playing = false;
    updatePlayLabel();
    setPos(0);
  });
  $('tourBar')?.addEventListener('input', e => setPos((Number((e.target as HTMLInputElement).value) / 1000) * total));
  $('tourBook')?.addEventListener('click', () => {
    const sel = $<HTMLSelectElement>('paqueteSelect');
    if (sel) sel.value = tour().id;
    $('reservas')?.scrollIntoView({ behavior: 'smooth' });
  });
}
