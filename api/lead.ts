/** POST /api/lead: guarda la petición de demo (nombre, negocio, teléfono) en Upstash Redis. */
import { allow, clientIp, json, leadsConfigured, redis, sameOrigin } from "./_shared.js";

export async function POST(req: Request): Promise<Response> {
  if (!leadsConfigured()) return json({ error: "not_configured" }, 503);
  if (!sameOrigin(req)) return json({ error: "origin" }, 403);
  if (!allow(`l:${clientIp(req)}`, 5)) return json({ error: "rate_limited" }, 429);
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return json({ error: "bad_json" }, 400);
  }
  const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const data = {
    nombre: clean(body.nombre, 80),
    negocio: clean(body.negocio, 60),
    telefono: clean(body.telefono, 20),
    createdAt: new Date().toISOString(),
  };
  if (!data.nombre || !data.negocio || !/^[+\d][\d\s-]{6,18}$/.test(data.telefono)) return json({ error: "invalid" }, 400);
  const key = `lead:${data.createdAt}:${crypto.randomUUID().slice(0, 8)}`;
  try {
    await redis(["SET", key, JSON.stringify(data), "EX", 60 * 60 * 24 * 365]);
  } catch {
    return json({ error: "storage" }, 502);
  }
  return json({ ok: true });
}

export const GET = () => json({ error: "method" }, 405);
