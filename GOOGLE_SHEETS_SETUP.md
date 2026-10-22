# Guía de Conexión a Google Sheets (Cero Mantenimiento)
## Proyecto HidroEcoTurismo Lago Moa

Esta solución permite que cualquier persona que llene el formulario de reserva en la página web envíe los datos **directamente a una Hoja de Cálculo en tu Google Drive** (`florestromer768@gmail.com`), sin necesidad de base de datos en los servidores de la universidad ni costos de mantenimiento.

---

### Paso 1: Crear la Hoja de Cálculo en Google Drive
1. Entra a [Google Sheets](https://sheets.new) con tu cuenta de correo (`florestromer768@gmail.com`).
2. Nombra el documento: **`Reservas - HidroEcoTurismo Lago Moa`**.
3. En la primera fila (Fila 1), coloca estos encabezados en cada columna:
   - **A1:** `Fecha de Registro`
   - **B1:** `Nombre Completo`
   - **C1:** `Correo Electrónico`
   - **D1:** `Teléfono / WhatsApp`
   - **E1:** `Paquete Seleccionado`
   - **F1:** `N° Personas`
   - **G1:** `Fecha Tentativa`
   - **H1:** `Comentarios`

---

### Paso 2: Crear el Script de Recepción (Google Apps Script)
1. En el menú superior de la hoja, haz clic en **Extensiones** > **Apps Script**.
2. Borra todo el código que aparezca y pega exactamente lo siguiente:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var p = e.parameter;
    
    // Insertar nueva fila al final
    sheet.appendRow([
      new Date().toLocaleString('es-BO', { timeZone: 'America/La_Paz' }),
      p.nombre || '',
      p.email || '',
      p.telefono || '',
      p.paquete || '',
      p.personas || '',
      p.fecha || '',
      p.comentarios || ''
    ]);
    
    // Opcional: Notificar por correo a los administradores
    var adminEmail = "florestromer768@gmail.com";
    var asunto = "🌿 Nueva Solicitud de Reserva: " + (p.nombre || 'Interesado');
    var mensaje = "Se ha recibido una nueva solicitud en el portal HidroEcoTurismo Lago Moa:\n\n" +
                  "Nombre: " + p.nombre + "\n" +
                  "Email: " + p.email + "\n" +
                  "Teléfono: " + p.telefono + "\n" +
                  "Paquete: " + p.paquete + "\n" +
                  "Personas: " + p.personas + "\n" +
                  "Fecha tentativa: " + p.fecha + "\n" +
                  "Comentarios: " + p.comentarios + "\n\n" +
                  "Revisa la hoja de cálculo para más detalles.";
                  
    MailApp.sendEmail(adminEmail, asunto, mensaje);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

3. Haz clic en el ícono de **Guardar** (Ctrl + S).

---

### Paso 3: Publicar como Aplicación Web (Web App)
1. En la esquina superior derecha, haz clic en **Implementar (Deploy)** > **Nueva implementación**.
2. Haz clic en el ícono de engranaje ⚙️ junto a "Seleccionar tipo" y elige **Aplicación web**.
3. Configura las opciones:
   - **Descripción:** Receptor Formulario Hidroecoturismo
   - **Ejecutar como:** *Yo (tu cuenta de Google)*
   - **Quién tiene acceso:** *Cualquier usuario (Anyone)* *(Importante para que la web pueda enviar datos)*.
4. Haz clic en **Implementar**.
5. Google te pedirá autorizar permisos una sola vez. Concédelos.
6. Copia la **URL de la aplicación web** generada (termina en `/exec`).

---

### Paso 4: Conectar la URL con la Página Web
En `src/services/formService.ts` o en tu archivo `index.html` antes de compilar, puedes asignar:
```html
<script>
  window.GOOGLE_SHEETS_ENDPOINT = "TU_URL_DE_APPS_SCRIPT_AQUI";
</script>
```

¡Listo! Cada vez que alguien complete el formulario:
1. Se guardará de inmediato en tu Google Sheet sin tocar el servidor de la universidad.
2. Recibirás un correo de alerta en `florestromer768@gmail.com`.
3. El usuario recibirá un botón adicional para abrir WhatsApp directo si desea confirmación express.
4. Cualquier bot que intente enviar spam quedará neutralizado por el campo Honeypot y Time-gate.
