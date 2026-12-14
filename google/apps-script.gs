// IVI · Registro de cotizaciones del sitio ivimex.com
// Pega este código en la hoja de Google Sheets: Extensiones > Apps Script.
// 1) Cambia la clave de abajo por una tuya (la misma va en Vercel como SHEETS_TOKEN).
// 2) Implementar > Nueva implementación > Aplicación web. Ejecutar como: Yo. Acceso: Cualquier persona.
// 3) Copia la URL que termina en /exec y ponla en Vercel como SHEETS_URL.
const TOKEN = "CAMBIA-ESTA-CLAVE";
const HOJA = "Cotizaciones";
const COLUMNAS = ["Fecha", "Tipo", "Nombre", "Teléfono", "Empresa", "Ciudad", "Productos", "Piezas", "Mensaje", "Página", "Estado"];

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return salida({ ok: false }); }
  if (d.token !== TOKEN) return salida({ ok: false });
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const libro = SpreadsheetApp.getActiveSpreadsheet();
    const hoja = libro.getSheetByName(HOJA) || libro.insertSheet(HOJA);
    if (hoja.getLastRow() === 0) {
      hoja.appendRow(COLUMNAS);
      hoja.getRange(1, 1, 1, COLUMNAS.length).setFontWeight("bold").setBackground("#0a5cff").setFontColor("#ffffff");
      hoja.setFrozenRows(1);
    }
    hoja.appendRow([new Date(), d.tipo, d.nombre, d.telefono, d.empresa, d.ciudad, d.productos, d.piezas, d.mensaje, d.origen, "Nueva"]);
  } finally { lock.releaseLock(); }
  return salida({ ok: true });
}

function salida(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

// Para probar desde el editor: selecciona "prueba" y pulsa Ejecutar.
function prueba() {
  doPost({ postData: { contents: JSON.stringify({ token: TOKEN, tipo: "Prueba", nombre: "Prueba IVI", telefono: "0000000000", productos: "1 x QO120", piezas: 1 }) } });
}
