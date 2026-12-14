# Publicar el sitio de IVI en ivimex.com

Recomendación: **Netlify, plan gratuito** (permite uso comercial). Vercel también funciona, pero su plan gratuito (Hobby) es solo para uso personal no comercial; para IVI habría que pagar Vercel Pro (20 USD al mes).

El paquete listo está en `sitio-ivi-deploy-ivimex.zip`: el sitio, las imágenes, el catálogo y la función del asesor AI (`netlify/functions/chat.mjs`).

## 1. Subir el sitio (10 minutos)

1. Crea una cuenta en https://app.netlify.com con ventas@ivimex.com.
2. Como el sitio lleva la función del asesor, súbelo con la CLI o desde GitHub, no con arrastrar y soltar (Netlify Drop no publica funciones):
   - CLI: `npm i -g netlify-cli`, `netlify login`, y dentro de la carpeta descomprimida `netlify deploy --prod`.
   - O crea un repositorio privado en GitHub con estos archivos y conéctalo en Netlify > Add new site > Import an existing project.
3. Netlify te da una dirección como `ivi-xxxx.netlify.app`. Revisa ahí que todo se vea bien.

## 2. Activar el asesor AI

1. Crea una cuenta en https://console.anthropic.com, agrega un método de pago y genera una API key.
   - Costo aproximado: con el modelo Claude Haiku cada conversación cuesta centavos de dólar. Pon un límite de gasto mensual en la consola (por ejemplo 10 USD).
2. En Netlify: Site configuration > Environment variables > Add variable:
   - Nombre: `ANTHROPIC_API_KEY`
   - Valor: tu API key
3. Vuelve a publicar (Deploys > Trigger deploy).

Sin la API key el asesor sigue funcionando con respuestas básicas del catálogo.

## 3. Conectar ivimex.com (sin tocar el correo)

En Netlify: Domain management > Add a domain > `ivimex.com`. Netlify te mostrará los valores exactos; normalmente son estos.

En **Squarespace Domains** (donde quedó el dominio comprado con Google Workspace): Domains > ivimex.com > DNS > Custom records.

| Tipo  | Host | Valor                          |
|-------|------|--------------------------------|
| A     | @    | 75.2.60.5                      |
| CNAME | www  | ivi-xxxx.netlify.app (el tuyo) |

**No borres ni cambies:**
- Los registros **MX** de Google (son los del correo ventas@ivimex.com).
- Los registros **TXT** de verificación de Google y SPF (`v=spf1 include:_spf.google.com ~all`).
- Cualquier registro **DKIM** (`google._domainkey`).

Si ya existe un registro A o CNAME en `@` o `www` que apunte a Squarespace (por ejemplo un "Squarespace Defaults" de sitio web), quita solo esos para que no choquen con los de Netlify.

Los cambios tardan de minutos a unas horas. Netlify activa el HTTPS (candado) solo, cuando ve los registros.

## 4. Revisión final

- Abre https://ivimex.com y https://www.ivimex.com (debe redirigir al primero).
- Prueba el asesor, el carrito de cotización y el botón de WhatsApp (771 191 4796).
- Manda un correo de prueba a ventas@ivimex.com para confirmar que el correo sigue funcionando.
- Da de alta el sitio en Google Search Console y en Google Business Profile con la dirección de Colima 49.
