// src/data/links.json 의 링크를 MongoDB `links` 컬렉션에 넣거나 갱신합니다.
// - 같은 url 이 이미 있으면 제목·아이콘·순서만 고치고, 쌓인 클릭 수(clicks)는 그대로 둡니다.
// - 여러 번 실행해도 안전합니다.
// 실행: npm run seed   (.env.local 의 MONGODB_URI 사용)
import { readFile } from "node:fs/promises";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("MONGODB_URI 가 없습니다. .env.local 에 연결 문자열이 있는지 확인해 주세요.");
  process.exit(1);
}

const links = JSON.parse(await readFile(new URL("../src/data/links.json", import.meta.url), "utf8"));

const client = new MongoClient(uri);
try {
  await client.connect();
  const col = client.db(process.env.MONGODB_DB || "linknamu").collection("links");
  await col.createIndex({ url: 1 }, { unique: true });
  await col.createIndex({ order: 1 });

  for (const { title, url, icon, order } of links) {
    const result = await col.updateOne(
      { url },
      { $set: { title, icon, order }, $setOnInsert: { clicks: 0, createdAt: new Date() } },
      { upsert: true },
    );
    console.log(`${result.upsertedCount ? "추가" : "갱신"}: ${title} (${url})`);
  }

  const rows = await col.find({}, { projection: { _id: 0, title: 1, clicks: 1 } }).sort({ order: 1 }).toArray();
  console.table(rows);
} finally {
  await client.close();
}
