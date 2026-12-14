// Asesor IVI en Vercel: recibe la conversación del sitio y responde con Claude.
// Requiere la variable de entorno ANTHROPIC_API_KEY (Vercel > Project > Settings > Environment Variables).
const MODEL = process.env.IVI_MODEL || "claude-haiku-5-5";
const GUARD = "Eres el asesor de ventas en línea de IVI. Solo hablas de material eléctrico industrial, de los productos del catálogo de IVI y de cómo cotizar. Si te piden otra cosa, regresa amablemente al tema.";
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json" } });

export async function POST(req) {
  let body;
  try { body = await req.json(); } catch { return json({ error: "bad json" }, 400); }
  const system = typeof body.system === "string" ? body.system.slice(0, 120000) : "";
  const messages = Array.isArray(body.messages) ? body.messages.slice(-12)
    .filter(m => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map(m => ({ role: m.role, content: m.content.slice(0, 2000) })) : [];
  if (!messages.length || messages[0].role !== "user") return json({ error: "no messages" }, 400);
  if (!process.env.ANTHROPIC_API_KEY) return json({ error: "missing key" }, 500);

  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
    },
    // Razonamiento adaptativo con esfuerzo bajo: rápido, pero calcula bien.
    body: JSON.stringify({ model: MODEL, max_tokens: 6000, output_config: { effort: "low" }, system: GUARD + "\n\n" + system, messages }),
  });
  if (!r.ok) return json({ error: "upstream " + r.status }, 502);
  const data = await r.json();
  const text = (data.content || []).filter(b => b.type === "text").map(b => b.text).join("").trim();
  if (!text) return json({ error: "empty", stop_reason: data.stop_reason }, 502);
  return json({ text });
}
