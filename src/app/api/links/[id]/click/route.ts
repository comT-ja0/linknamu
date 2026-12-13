import type { NextRequest } from "next/server";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongodb";

const OBJECT_ID = /^[a-f\d]{24}$/i;

/** POST /api/links/[id]/click — 해당 링크의 clicks 를 1 증가 */
export async function POST(_req: NextRequest, ctx: RouteContext<"/api/links/[id]/click">) {
  const { id } = await ctx.params;

  if (!OBJECT_ID.test(id)) {
    return Response.json({ ok: false, error: "잘못된 링크 ID입니다." }, { status: 400 });
  }

  try {
    const db = await getDb();
    if (!db) {
      return Response.json({ ok: false, error: "DB가 설정되지 않았습니다." }, { status: 503 });
    }

    const doc = await db
      .collection<{ clicks: number }>("links")
      .findOneAndUpdate(
        { _id: new ObjectId(id) },
        { $inc: { clicks: 1 } },
        { returnDocument: "after", projection: { clicks: 1 } },
      );

    if (!doc) {
      return Response.json({ ok: false, error: "링크를 찾을 수 없습니다." }, { status: 404 });
    }

    // 증가된 뒤의 클릭 수를 돌려줍니다 (카드에 바로 표시)
    return Response.json({ ok: true, clicks: doc.clicks });
  } catch (error) {
    console.error("[click] 클릭 수를 기록하지 못했습니다.", error);
    return Response.json({ ok: false, error: "클릭 기록에 실패했습니다." }, { status: 500 });
  }
}
