// Utilidades comunes de las funciones de Vercel (equivalen al antiguo worker de Cloudflare).
export const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

/** Solo se aceptan llamadas desde la propia web. */
export function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === new URL(req.url).host;
  } catch {
    return false;
  }
}

export const clientIp = (req: Request) =>
  (req.headers.get("x-forwarded-for") ?? "anon").split(",")[0].trim();

/** Límite sencillo por IP (por instancia). Vercel no tiene el binding de Rate Limiting de Cloudflare. */
const hits = new Map<string, { n: number; t: number }>();
export function allow(key: string, max = 20, windowMs = 60_000): boolean {
  const now = Date.now();
  const h = hits.get(key);
  if (!h || now - h.t > windowMs) {
    hits.set(key, { n: 1, t: now });
    return true;
  }
  h.n += 1;
  return h.n <= max;
}

/**
 * Almacén de leads: Upstash Redis (integración «Upstash for Redis» del Marketplace de Vercel),
 * que crea KV_REST_API_URL y KV_REST_API_TOKEN. Sin esas variables, las rutas de leads responden 503.
 */
export async function redis(command: (string | number)[]): Promise<unknown> {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) throw new Error("not_configured");
  const r = await fetch(url, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify(command),
  });
  if (!r.ok) throw new Error(`redis_${r.status}`);
  return ((await r.json()) as { result: unknown }).result;
}
export const leadsConfigured = () => Boolean(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN);
