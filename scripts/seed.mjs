// MongoDB `links` 컬렉션에 예시 링크를 넣습니다. (컬렉션이 비어 있을 때만)
// 실행: npm run seed   (.env.local 의 MONGODB_URI 사용)
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("MONGODB_URI 가 없습니다. .env.local 에 연결 문자열을 넣어 주세요.");
  process.exit(1);
}

const links = [
  { title: "블로그", url: "https://example.com/blog", icon: "📝", order: 1 },
  { title: "유튜브 채널", url: "https://example.com/youtube", icon: "🎬", order: 2 },
  { title: "인스타그램", url: "https://example.com/instagram", icon: "📷", order: 3 },
  { title: "수업 자료실", url: "https://example.com/class", icon: "📚", order: 4 },
];

const client = new MongoClient(uri);
try {
  await client.connect();
  const col = client.db(process.env.MONGODB_DB || "linknamu").collection("links");

  if ((await col.countDocuments()) > 0) {
    console.log("links 컬렉션에 이미 데이터가 있어 건너뜁니다.");
  } else {
    const now = new Date();
    await col.insertMany(links.map((l) => ({ ...l, clicks: 0, createdAt: now })));
    await col.createIndex({ order: 1 });
    console.log(`예시 링크 ${links.length}개를 넣었습니다.`);
  }
} finally {
  await client.close();
}
