import { MongoClient, type Db } from "mongodb";

declare global {
  // 개발 중 핫 리로드 때마다 새 연결을 만들지 않도록 전역에 보관합니다.
  var _linknamuMongo: Promise<MongoClient> | undefined;
}

/** MONGODB_URI 가 설정되어 있으면 DB를, 없으면 null 을 돌려줍니다. */
export async function getDb(): Promise<Db | null> {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  if (!globalThis._linknamuMongo) {
    globalThis._linknamuMongo = new MongoClient(uri).connect().catch((error) => {
      globalThis._linknamuMongo = undefined; // 다음 요청에서 다시 시도
      throw error;
    });
  }

  const client = await globalThis._linknamuMongo;
  return client.db(process.env.MONGODB_DB || "linknamu");
}
