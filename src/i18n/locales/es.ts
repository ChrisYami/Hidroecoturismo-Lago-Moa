/**
 * Español (idioma base).
 * El texto estático en español se toma directamente de index.html al iniciar
 * (ver harvestDefaults en ../index.ts). Aquí solo van los textos que genera
 * JavaScript: tarjetas, botones dinámicos, mensajes del formulario y WhatsApp.
 */
import type { Dict } from '../index';

export const esUi: Dict = {
  'lang.choose': 'Cambiar idioma',
  'nav.open': 'Abrir menú',
  'nav.close': 'Cerrar menú',

  // Biodiversidad
  'bio.more': 'Ver todas las especies ({n})',
  'bio.less': 'Ver menos especies',
  'bio.habitat': 'Hábitat:',
  'bio.threat': 'Amenaza:',
  'bio.photo': 'Foto:',
  // Ficha ampliada de especie
  'modal.close': 'Cerrar',
  'modal.open': 'Ver ficha de {name}',
  'modal.zoom': 'Ampliar',
  'status.CR': 'Peligro Crítico',
  'status.EN': 'En Peligro',
  'status.VU': 'Vulnerable',
  'status.NT': 'Casi Amenazado',
  'status.LC': 'Preocupación Menor',

  // Rutas y paquetes (mapa de tours)
  'tours.play': 'Reproducir',
  'tours.pause': 'Pausar',
  'tours.reset': 'Reiniciar',
  'tours.speed': 'Velocidad',
  'tours.progress': 'Progreso del recorrido',
  'tours.mode.car': 'Vehículo',
  'tours.mode.walk': 'A pie',
  'tours.mode.boat': 'Bote',
  'tours.mode.stay': 'Estadía',
  'tours.book': 'Reservar o consultar {name}',
  'tours.basin': 'Cuenca Laguna Moa',
  'tours.lake': 'Lago Moa',
  'tours.map.error': 'No se pudo cargar el mapa. Revisa tu conexión a internet.',

  // Formulario
  'form.sending': 'Enviando solicitud...',
  'form.success': '¡Muchas gracias, {name}! Tu solicitud ha sido registrada en el sistema de reservas del Lago Moa. Te contactaremos a {email}.',
  'form.received': 'Solicitud recibida correctamente.',
  'form.waPrompt': '¿Deseas una confirmación inmediata?',
  'form.waLink': 'Haz clic aquí para chatear directamente por WhatsApp con el coordinador',

  // Mensajes de WhatsApp
  'wa.direct': 'Hola, me interesa conocer más sobre el proyecto HidroEcoTurismo Lago Moa y consultar sobre el {package}.',
  'wa.title': 'Hola, deseo reservar / consultar sobre el proyecto HidroEcoTurismo Lago Moa (TCO Tacana)',
  'wa.package': 'Paquete de Interés',
  'wa.name': 'Nombre',
  'wa.email': 'Correo',
  'wa.phone': 'Teléfono',
  'wa.people': 'N° de Personas',
  'wa.date': 'Fecha Tentativa',
  'wa.message': 'Mensaje / Consultas',
  'wa.notSpecified': 'No especificado',
  'wa.toArrange': 'A coordinar',
  'wa.none': 'Ninguno',
  'wa.sentFrom': 'Enviado desde el portal web oficial'
};
