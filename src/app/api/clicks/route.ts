import { getClickStats } from "@/lib/stats";

/** GET /api/clicks — 링크별 현재 클릭 수 { counts: { [linkId]: number } } (캐시하지 않음) */
export async function GET() {
  const result = await getClickStats();
  const counts: Record<string, number> = {};
  if (result.status === "ok") {
    for (const s of result.stats) counts[s.id] = s.clicks;
  }
  return Response.json({ counts }, { headers: { "Cache-Control": "no-store" } });
}
