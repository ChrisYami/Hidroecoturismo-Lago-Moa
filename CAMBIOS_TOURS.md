# Cambios: rutas y paquetes con mapa interactivo

Reemplaza las secciones "Paquetes" y "Cómo llegar" por una sola sección (`#paquetes`, con el ancla `#llegar` dentro) que muestra los 4 tours en un mapa satelital animado.

Archivos nuevos
- `src/toursMap.ts`: mapa Leaflet, selector de tours, animación (vehículo / a pie / bote), lista de días.
- `src/data/tours.ts`: los 4 tours (textos en español e inglés) y sus recorridos.
- `src/data/lagoMoaGeo.ts`: cuenca, lago y ríos de los KMZ, y el trazo del río Beni.

Archivos modificados
- `index.html`: nueva sección, Leaflet por CDN, opciones del formulario con los 4 tours y FAQ de visitas científicas.
- `src/main.ts`: usa `initTours()` / `refreshTours()` en lugar de `renderPackages()`.
- `src/i18n/locales/es.ts` y `en.ts`: textos del mapa, nombres de tours en el formulario.
- `src/styles/main.css`: estilos del bloque de tours (al final del archivo).

Archivo eliminado
- `src/data/paquetes.ts` (paquetes Jochi, Capibara y Jaguar).

Notas
- Leaflet se carga desde CDN (cdnjs), así que no cambian `package.json` ni `pnpm-lock.yaml`.
- Los recorridos son aproximados; para afinarlos, edita las coordenadas en `src/data/tours.ts` y `src/data/lagoMoaGeo.ts`.
