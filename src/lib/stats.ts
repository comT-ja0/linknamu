import { connection } from "next/server";
import { getDb } from "@/lib/mongodb";
import type { LinkDoc } from "@/types/link";

export type ClickStat = { id: string; title: string; icon?: string; clicks: number };

export type ClickStatsResult =
  | { status: "ok"; stats: ClickStat[] }
  | { status: "no-db" }
  | { status: "error" };

/** 링크별 누적 클릭 수. 요청마다 새로 읽습니다 (캐시하지 않음). */
export async function getClickStats(): Promise<ClickStatsResult> {
  await connection(); // 미리 렌더링하지 않고 요청 시점의 값을 읽습니다.

  try {
    const db = await getDb();
    if (!db) return { status: "no-db" };

    const docs = await db
      .collection<LinkDoc>("links")
      .find({}, { projection: { title: 1, icon: 1, clicks: 1, order: 1 } })
      .sort({ order: 1 })
      .toArray();

    return {
      status: "ok",
      stats: docs.map((d) => ({ id: d._id.toHexString(), title: d.title, icon: d.icon, clicks: d.clicks ?? 0 })),
    };
  } catch (error) {
    console.error("[stats] 클릭 수를 불러오지 못했습니다.", error);
    return { status: "error" };
  }
}
