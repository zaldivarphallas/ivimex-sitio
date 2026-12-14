# Registro de cotizaciones en Google Sheets (pasos para Isaac)

Cada vez que alguien pide cotización o llena el formulario de contacto en ivimex.com, se agrega una fila a tu hoja de Google con fecha, nombre, teléfono, empresa, productos y mensaje. WhatsApp sigue funcionando igual.

Tiempo: unos 10 minutos. Hazlo con tu cuenta de ivimex.com.

## 1. Crea la hoja
1. Entra a https://sheets.new con tu cuenta @ivimex.com.
2. Ponle de nombre: **IVI · Cotizaciones del sitio**.

## 2. Pega el script
1. En la hoja: menú **Extensiones > Apps Script**.
2. Borra lo que aparezca y pega todo el contenido de `google/apps-script.gs` (te lo mando también en el hilo).
3. En la línea `const TOKEN = "CAMBIA-ESTA-CLAVE";` cambia el texto por una clave tuya, larga y sin espacios (por ejemplo, 20 letras y números al azar). Guárdala, la usarás en el paso 4.
4. Pulsa el ícono de disquete para guardar.
5. Prueba: arriba elige la función **prueba** y pulsa **Ejecutar**. Google te pedirá permisos: acepta con tu cuenta (si sale "Google no verificó esta app", entra a *Configuración avanzada > Ir a…*; es tu propio script). Revisa que en la hoja aparezca la pestaña **Cotizaciones** con una fila de prueba. Puedes borrar esa fila.

## 3. Publícalo como aplicación web
1. Botón azul **Implementar > Nueva implementación**.
2. En el engrane, elige **Aplicación web**.
3. Ejecutar como: **Yo**. Quién tiene acceso: **Cualquier persona**. (Nadie puede leer tu hoja con esto: solo agregar filas, y solo si conoce la clave.)
4. **Implementar** y copia la **URL de la aplicación web** (termina en `/exec`).

## 4. Pon los datos en Vercel
1. Vercel > proyecto **ivimex-sitio** > **Settings > Environment Variables**.
2. Agrega dos variables (marca Production y Preview):
   - `SHEETS_URL` = la URL que termina en `/exec`
   - `SHEETS_TOKEN` = la misma clave del paso 2
3. Guarda y avísame. Yo vuelvo a publicar el sitio y hago una cotización de prueba.

## Si algún día cambias el script
En Apps Script usa **Implementar > Administrar implementaciones > Editar (lápiz) > Versión: Nueva versión**. Así la URL no cambia.

## Uso diario
La última columna, **Estado**, empieza en "Nueva". Cámbiala a "Cotizada", "Ganada" o "Perdida" para llevar el seguimiento.
