// Registro de cotizaciones y contactos del sitio en Google Sheets.
// El navegador manda aquí la solicitud; esta función la reenvía al script de la hoja.
// Variables de entorno en Vercel: SHEETS_URL (URL de la aplicación web de Apps Script)
// y SHEETS_TOKEN (la misma clave que pusiste en el script).
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json" } });
// Evita que un texto empiece con = + - @ y Sheets lo trate como fórmula.
const clean = (v, n = 300) => { let s = String(v ?? "").replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000b-\u001f]/g, " ").trim().slice(0, n); return /^[=+\-@]/.test(s) ? "'" + s : s; };

export async function POST(req) {
  let b;
  try { b = await req.json(); } catch { return json({ ok: false, error: "bad json" }, 400); }
  if (b.web) return json({ ok: true }); // campo trampa: lo llenan robots, no personas
  const tipo = b.tipo === "contacto" ? "Contacto" : "Cotización";
  const items = Array.isArray(b.items) ? b.items.slice(0, 60) : [];
  const row = {
    token: process.env.SHEETS_TOKEN,
    tipo,
    nombre: clean(b.nombre, 120),
    telefono: clean(b.telefono, 40),
    empresa: clean(b.empresa, 160),
    ciudad: clean(b.ciudad, 120),
    productos: clean(items.map(i => `${Math.max(1, Math.min(9999, parseInt(i.n) || 1))} x ${String(i.id || "").slice(0, 40)}`).join("\n"), 3000),
    piezas: items.reduce((s, i) => s + Math.max(1, Math.min(9999, parseInt(i.n) || 1)), 0),
    mensaje: clean(b.mensaje, 2000),
    origen: clean(req.headers.get("referer") || "", 200),
  };
  if (!row.nombre || !row.telefono) return json({ ok: false, error: "faltan datos" }, 400);
  if (!process.env.SHEETS_URL || !process.env.SHEETS_TOKEN) return json({ ok: false, error: "sin configurar" }, 503);
  try {
    const r = await fetch(process.env.SHEETS_URL, { method: "POST", headers: { "content-type": "text/plain" }, body: JSON.stringify(row), redirect: "follow" });
    const t = await r.text();
    return json({ ok: r.ok && t.includes('"ok":true') }, r.ok ? 200 : 502);
  } catch { return json({ ok: false, error: "sheets" }, 502); }
}
