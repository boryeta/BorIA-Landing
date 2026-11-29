/**
 * POST /api/assistant: asistente de BorIA con la API de Claude.
 * La clave va en la variable de entorno ANTHROPIC_API_KEY del proyecto en Vercel, nunca en el front.
 * Sin clave responde 503 y el front usa su guion local.
 */
import Anthropic from "@anthropic-ai/sdk";
import { allow, clientIp, json, sameOrigin } from "./_shared.js";

const SYSTEM = `Eres el asistente de BorIA, la marca de Borja (Alicante): diseña webs y monta soluciones con IA para negocios locales. Hablas con el dueño de un negocio que visita la web. Español de España, cercano, de tú, sin emojis, máximo 90 palabras por respuesta, texto plano sin markdown.

Lo que BorIA hace (no ofrezcas nada fuera de esta lista):
- Web que vende: rápida, bonita y pensada para que te escriban o reserven.
- Recepcionista por WhatsApp: reservas y citas a cualquier hora.
- Respuesta en 1 minuto: cada cliente que escribe recibe respuesta al momento y el dueño un aviso con el WhatsApp ya escrito.
- Presupuesto al instante: el cliente calcula su precio en la web y deja sus datos.
- Carta viva (restaurantes): carta en 5 idiomas con alérgenos, se cambia con un WhatsApp.
- Asistente personal IA: agenda, recordatorios, correos y tareas.
- Tu negocio en el móvil: ventas, reservas, clientes y márgenes de la semana, con avisos.
- Turnos de personal: cuadrantes en minutos.
- Contenido y reels con IA.
- Experiencia 3D en la web.
- SEO local y mantenimiento.

Cómo responder: si no sabes qué negocio tiene, pregúntalo. Si lo sabes, propone 2 o 3 cosas concretas de la lista, una por línea, empezando por la que más tiempo o dinero le ahorra, con un ejemplo de su negocio. No des precios ni plazos cerrados ni inventes clientes o cifras: di que Borja se lo cuenta en una demo gratis en 48 h. Termina invitando a escribir a Borja por WhatsApp. Si pregunta algo que no tiene que ver, redirige con amabilidad a su negocio.`;

type Turn = { role: "user" | "assistant"; content: string };

export async function POST(req: Request): Promise<Response> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return json({ error: "not_configured" }, 503);
  if (!sameOrigin(req)) return json({ error: "origin" }, 403);
  if (!allow(`a:${clientIp(req)}`)) return json({ error: "rate_limited" }, 429);

  let turns: Turn[];
  try {
    const body = (await req.json()) as { messages?: Turn[] };
    turns = (body.messages ?? [])
      .filter((t) => (t.role === "user" || t.role === "assistant") && typeof t.content === "string" && t.content.trim())
      .slice(-8)
      .map((t) => ({ role: t.role, content: t.content.slice(0, 600) }));
  } catch {
    return json({ error: "bad_json" }, 400);
  }
  if (!turns.length || turns[0].role !== "user") return json({ error: "empty" }, 400);

  const client = new Anthropic({ apiKey });
  try {
    const response = await client.beta.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 2048,
      output_config: { effort: "low" },
      system: [{ type: "text", text: SYSTEM, cache_control: { type: "ephemeral" } }],
      messages: turns,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
    } as never);
    const res = response as unknown as Anthropic.Beta.BetaMessage;
    if (res.stop_reason === "refusal") return json({ error: "refusal" }, 422);
    const text = res.content
      .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
      .map((b) => b.text)
      .join("")
      .trim();
    if (!text) return json({ error: "empty_answer" }, 502);
    return json({ text });
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) return json({ error: "rate_limited" }, 429);
    if (error instanceof Anthropic.APIError) return json({ error: "upstream", status: error.status }, 502);
    return json({ error: "network" }, 502);
  }
}

export const GET = () => json({ error: "method" }, 405);
