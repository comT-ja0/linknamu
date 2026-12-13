import { getLinks } from "@/lib/links";

/** GET /api/links — 링크 목록을 order 순으로 반환 */
export async function GET() {
  const links = await getLinks();
  return Response.json({ links });
}
