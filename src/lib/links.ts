import { cacheLife } from "next/cache";
import { sampleLinks } from "@/data/sample-links";
import { getDb } from "@/lib/mongodb";
import type { LinkDoc, LinkItem } from "@/types/link";

/**
 * 링크 목록을 order 순으로 가져옵니다.
 * - MONGODB_URI 가 없으면 예시 링크를 돌려줍니다.
 * - 링크는 자주 바뀌지 않으므로 몇 분 동안 캐시합니다 (Cache Components `use cache`).
 */
export async function getLinks(): Promise<LinkItem[]> {
  "use cache";
  cacheLife("minutes");

  try {
    const db = await getDb();
    if (!db) return sampleLinks;

    const docs = await db
      .collection<LinkDoc>("links")
      .find({}, { projection: { title: 1, url: 1, icon: 1, order: 1 } })
      .sort({ order: 1 })
      .toArray();

    return docs.map((doc) => ({
      id: doc._id.toHexString(),
      title: doc.title,
      url: doc.url,
      icon: doc.icon,
      order: doc.order,
    }));
  } catch (error) {
    console.error("[links] MongoDB에서 링크를 불러오지 못했습니다. 예시 링크를 보여 줍니다.", error);
    return sampleLinks;
  }
}
