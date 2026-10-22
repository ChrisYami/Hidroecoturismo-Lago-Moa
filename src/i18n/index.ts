/**
 * Motor de idiomas (i18n) ligero, sin dependencias.
 *
 * ── Cómo funciona ──────────────────────────────────────────────────────────
 * • El texto en ESPAÑOL vive directamente en index.html (es el idioma base y
 *   lo que ven buscadores y usuarios sin JavaScript). Al iniciar, el motor
 *   "cosecha" ese texto de los elementos marcados con data-i18n.
 * • Los demás idiomas son diccionarios { clave: texto } en ./locales/*.ts.
 *   Si a un idioma le falta una clave, se muestra el texto en español.
 * • Los datos dinámicos (especies, paquetes) usan objetos Localized
 *   { es: '...', en: '...' } y la función loc().
 *
 * ── Marcadores en el HTML ──────────────────────────────────────────────────
 *   data-i18n="clave"            → reemplaza el texto (textContent)
 *   data-i18n-html="clave"       → reemplaza el HTML (para <strong>, <br>, etc.)
 *   data-i18n-attr="placeholder:clave; aria-label:clave2"  → atributos
 *
 * ── Para AGREGAR un idioma (ej. portugués) ─────────────────────────────────
 *   1. Copiar src/i18n/locales/en.ts como pt.ts y traducir los valores.
 *   2. Registrarlo abajo en LANGUAGES: pt: { label: 'Português', short: 'PT', htmlLang: 'pt', dict: pt }
 *   3. (Opcional) Agregar `pt: '...'` en los datos de especies/paquetes;
 *      donde falte, se usa el español.
 *   El selector de idioma del menú se genera solo a partir de esta lista.
 */
import { en } from './locales/en';
import { esUi } from './locales/es';

export type Dict = Record<string, string>;

interface LanguageDef {
  label: string;     // Nombre visible en el selector
  short: string;     // Código corto para el botón
  htmlLang: string;  // Valor para <html lang="">
  dict: Dict;
}

export const DEFAULT_LANG = 'es';

export const LANGUAGES: Record<string, LanguageDef> = {
  es: { label: 'Español', short: 'ES', htmlLang: 'es', dict: esUi },
  en: { label: 'English', short: 'EN', htmlLang: 'en', dict: en }
};

export type LangCode = keyof typeof LANGUAGES & string;

/** Texto con variantes por idioma; `es` es obligatorio y sirve de respaldo. */
export type Localized = { es: string } & Partial<Record<string, string>>;

const STORAGE_KEY = 'lagomoa-lang';
const listeners: Array<(lang: string) => void> = [];
let current: string = DEFAULT_LANG;

/** Elige el idioma: preferencia guardada → idioma del navegador → español */
function detectLang(): string {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && LANGUAGES[saved]) return saved;
  } catch { /* almacenamiento no disponible (modo privado) */ }
  const nav = (navigator.languages?.[0] || navigator.language || '').slice(0, 2).toLowerCase();
  return LANGUAGES[nav] ? nav : DEFAULT_LANG;
}

export function getLang(): string {
  return current;
}

/** Traduce una clave. `vars` reemplaza marcadores {nombre} en el texto. */
export function t(key: string, vars?: Record<string, string | number>): string {
  let text = LANGUAGES[current]?.dict[key] ?? LANGUAGES[DEFAULT_LANG].dict[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) text = text.split(`{${k}}`).join(String(v));
  }
  return text;
}

/** Devuelve la variante del idioma actual de un texto localizado (o español). */
export function loc(value: Localized | undefined): string {
  if (!value) return '';
  return value[current] ?? value.es;
}

/** Guarda el texto español original del HTML como diccionario base. */
function harvestDefaults(): void {
  const base = LANGUAGES[DEFAULT_LANG].dict;
  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n!;
    if (!(key in base)) base[key] = el.textContent?.trim() ?? '';
  });
  document.querySelectorAll<HTMLElement>('[data-i18n-html]').forEach(el => {
    const key = el.dataset.i18nHtml!;
    if (!(key in base)) base[key] = el.innerHTML.trim();
  });
  document.querySelectorAll<HTMLElement>('[data-i18n-attr]').forEach(el => {
    parseAttrSpec(el.dataset.i18nAttr!).forEach(([attr, key]) => {
      if (!(key in base)) base[key] = el.getAttribute(attr) ?? '';
    });
  });
  const desc = document.querySelector('meta[name="description"]');
  base['meta.title'] ??= document.title;
  base['meta.description'] ??= desc?.getAttribute('content') ?? '';
}

function parseAttrSpec(spec: string): Array<[string, string]> {
  return spec.split(';')
    .map(part => part.split(':').map(s => s.trim()))
    .filter((pair): pair is [string, string] => pair.length === 2 && !!pair[0] && !!pair[1]);
}

/** Aplica el idioma actual a todo el texto estático marcado en el HTML. */
function applyStatic(): void {
  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n!);
  });
  document.querySelectorAll<HTMLElement>('[data-i18n-html]').forEach(el => {
    el.innerHTML = t(el.dataset.i18nHtml!);
  });
  document.querySelectorAll<HTMLElement>('[data-i18n-attr]').forEach(el => {
    parseAttrSpec(el.dataset.i18nAttr!).forEach(([attr, key]) => el.setAttribute(attr, t(key)));
  });
  document.documentElement.lang = LANGUAGES[current].htmlLang;
  document.title = t('meta.title');
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'));
}

export function setLang(lang: string): void {
  if (!LANGUAGES[lang]) return;
  current = lang;
  try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* sin almacenamiento */ }
  applyStatic();
  listeners.forEach(fn => fn(lang));
}

/** Registra una función que se ejecuta cada vez que cambia el idioma. */
export function onLangChange(fn: (lang: string) => void): void {
  listeners.push(fn);
}

/** Inicializa: cosecha el español del HTML y aplica el idioma detectado. */
export function initI18n(): void {
  harvestDefaults();
  current = detectLang();
  if (current !== DEFAULT_LANG) applyStatic();
  else document.documentElement.lang = LANGUAGES[current].htmlLang;
}
