# Publicar ivimex.com en Vercel

## 1. Importar el sitio
1. Entra a https://vercel.com/new con tu cuenta.
2. En "Import Git Repository" elige `ivimex-sitio` (si no aparece, da clic en "Adjust GitHub App Permissions" y dale acceso a ese repositorio).
3. No cambies nada (Framework Preset: Other) y da clic en **Deploy**.
4. Vercel te da una dirección `ivimex-sitio.vercel.app` para revisar.

## 2. Activar el asesor AI
1. Saca una API key en https://console.anthropic.com (agrega método de pago y pon un límite mensual, por ejemplo 10 USD).
2. En Vercel: tu proyecto > **Settings** > **Environment Variables** > nombre `ANTHROPIC_API_KEY`, valor tu key > Save.
3. **Deployments** > los tres puntos del último > **Redeploy**.

Sin la key el asesor funciona con respuestas básicas del catálogo.

## 3. Conectar ivimex.com sin tocar el correo
1. En Vercel: proyecto > **Settings** > **Domains** > escribe `ivimex.com` > Add. Acepta la opción recomendada (redirigir www a ivimex.com).
2. Vercel te muestra los registros. Normalmente son:

| Tipo  | Host | Valor                 |
|-------|------|-----------------------|
| A     | @    | 76.76.21.21           |
| CNAME | www  | cname.vercel-dns.com  |

   Si Vercel muestra otros valores, usa los que te muestre Vercel.
3. En **Squarespace Domains** (Domains > ivimex.com > DNS > Custom records) agrega esos dos registros.

**No borres ni cambies:** los registros **MX** de Google, el **TXT** de SPF (`v=spf1 include:_spf.google.com ~all`), el de verificación de Google ni el **DKIM** (`google._domainkey`). Son los del correo ventas@ivimex.com.

Si ya hay un registro A o CNAME en `@` o `www` de Squarespace (los "Squarespace Defaults" del sitio web), quita solo esos.

En minutos o unas horas Vercel marca el dominio como "Valid Configuration" y activa el HTTPS solo.

## 4. Revisión
- Abre https://ivimex.com y https://www.ivimex.com.
- Prueba el asesor, la cotización y el botón de WhatsApp.
- Manda un correo de prueba a ventas@ivimex.com.

## Nota sobre el plan
El plan gratuito de Vercel (Hobby) es para uso personal no comercial. Para un sitio de empresa Vercel pide el plan Pro (20 USD al mes). Puedes empezar en Hobby para probar y cambiar a Pro antes de anunciarlo.
