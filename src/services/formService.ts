import { t } from '../i18n';

export interface ReservaFormData {
  nombre: string;
  email: string;
  telefono: string;
  paqueteId: string;
  paqueteNombre: string;
  numeroPersonas: number;
  fechaTentativa: string;
  comentarios: string;
  // Campos de protección anti-spam
  honeypot: string; // Campo oculto: si tiene valor, es un bot
  tiempoCargaMs: number; // Marca temporal de carga para detectar bots hiperrápidos
}

export interface FormSubmitResult {
  exito: boolean;
  mensaje: string;
  whatsappUrl?: string;
  esSpam?: boolean;
}

// URL del WebApp de Google Apps Script (configurable en GOOGLE_SHEETS_SETUP.md)
// Por defecto puede apuntar a la variable de entorno o fallback
const GOOGLE_SCRIPT_WEBAPP_URL = (window as unknown as { GOOGLE_SHEETS_ENDPOINT?: string }).GOOGLE_SHEETS_ENDPOINT || '';

// Correo de administración y pruebas
export const ADMIN_EMAIL = 'florestromer768@gmail.com';
export const UMSA_EMAIL = 'acalizaya@umsa.bo';
export const WHATSAPP_COORDINADOR = '59170000000'; // Número boliviano de referencia

export class FormService {
  /**
   * Valida protección contra bots (Honeypot + Time-gate)
   */
  static validarAntiSpam(honeypotValue: string, tiempoCarga: number): { esValido: boolean; motivo?: string } {
    // 1. Detección de campo Honeypot: los humanos nunca lo ven ni lo llenan
    if (honeypotValue && honeypotValue.trim().length > 0) {
      console.warn('[Anti-Spam] Honeypot activado por script automatizado.');
      return { esValido: false, motivo: 'Detección de bot por campo trampa' };
    }

    // 2. Detección por Time-gate: ningún humano llena un formulario en menos de 2.2 segundos
    const duracion = Date.now() - tiempoCarga;
    if (duracion < 2200) {
      console.warn(`[Anti-Spam] Envío sospechosamente veloz: ${duracion}ms.`);
      return { esValido: false, motivo: 'Envío instantáneo automatizado' };
    }

    return { esValido: true };
  }

  /**
   * Genera el enlace directo a WhatsApp con los datos formateados
   */
  static generarEnlaceWhatsApp(data: ReservaFormData): string {
    // El mensaje se redacta en el idioma que el visitante tiene seleccionado
    const texto = `👋 *${t('wa.title')}*\n\n` +
      `📌 *${t('wa.package')}:* ${data.paqueteNombre}\n` +
      `👤 *${t('wa.name')}:* ${data.nombre}\n` +
      `📧 *${t('wa.email')}:* ${data.email}\n` +
      `📱 *${t('wa.phone')}:* ${data.telefono || t('wa.notSpecified')}\n` +
      `👥 *${t('wa.people')}:* ${data.numeroPersonas}\n` +
      `📅 *${t('wa.date')}:* ${data.fechaTentativa || t('wa.toArrange')}\n` +
      `💬 *${t('wa.message')}:* ${data.comentarios || t('wa.none')}\n\n` +
      `_${t('wa.sentFrom')} hidroecoturismo.umsa.bo_`;

    return `https://wa.me/${WHATSAPP_COORDINADOR}?text=${encodeURIComponent(texto)}`;
  }

  /**
   * Envía los datos a Google Sheets vía Google Apps Script (Cero base de datos en servidor)
   */
  static async enviarAGoogleSheets(data: ReservaFormData): Promise<FormSubmitResult> {
    const antiSpam = this.validarAntiSpam(data.honeypot, data.tiempoCargaMs);
    
    // Si es un bot, simulamos éxito para despistar al script atacante sin registrar basura
    if (!antiSpam.esValido) {
      return {
        exito: true,
        mensaje: t('form.received'),
        esSpam: true
      };
    }

    const whatsappUrl = this.generarEnlaceWhatsApp(data);

    // Si hay un endpoint de Google Apps Script configurado, hacemos el POST directo
    if (GOOGLE_SCRIPT_WEBAPP_URL) {
      try {
        const payload = new URLSearchParams();
        payload.append('nombre', data.nombre);
        payload.append('email', data.email);
        payload.append('telefono', data.telefono);
        payload.append('paquete', data.paqueteNombre);
        payload.append('personas', String(data.numeroPersonas));
        payload.append('fecha', data.fechaTentativa);
        payload.append('comentarios', data.comentarios);
        payload.append('fechaEnvio', new Date().toISOString());
        payload.append('adminNotif', ADMIN_EMAIL);

        await fetch(GOOGLE_SCRIPT_WEBAPP_URL, {
          method: 'POST',
          mode: 'no-cors', // Evita problemas de CORS con Google Scripts
          body: payload
        });
      } catch (err) {
        console.error('Error enviando a Google Sheets:', err);
      }
    } else {
      // Si aún no han pegado la URL de su Google Script, guardamos localmente en memoria y ofrecemos WhatsApp
      console.log('Registro listo para Google Sheets:', {
        ...data,
        notificarA: ADMIN_EMAIL,
        registradoEn: new Date().toLocaleString('es-BO')
      });
    }

    return {
      exito: true,
      mensaje: t('form.success', { name: data.nombre, email: data.email }),
      whatsappUrl
    };
  }
}
