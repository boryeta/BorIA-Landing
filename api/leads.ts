/** GET /api/leads?key=…: últimos 100 leads, solo con la clave LEADS_ADMIN_KEY. */
import { json, leadsConfigured, redis } from "./_shared.js";

export async function GET(req: Request): Promise<Response> {
  const key = new URL(req.url).searchParams.get("key");
  const admin = process.env.LEADS_ADMIN_KEY;
  if (!leadsConfigured() || !admin || key !== admin) return json({ error: "forbidden" }, 403);
  const keys: string[] = [];
  let cursor = "0";
  do {
    const [next, batch] = (await redis(["SCAN", cursor, "MATCH", "lead:*", "COUNT", 500])) as [string, string[]];
    keys.push(...batch);
    cursor = next;
  } while (cursor !== "0" && keys.length < 5000);
  const latest = keys.sort().reverse().slice(0, 100);
  const values = latest.length ? ((await redis(["MGET", ...latest])) as (string | null)[]) : [];
  return json({ total: keys.length, leads: values.filter(Boolean).map((v) => JSON.parse(v as string)) });
}
