import type { LinkItem } from "@/types/link";

/**
 * MONGODB_URI 가 없을 때(처음 실행, DB 연결 전) 보여 주는 예시 링크입니다.
 * 이 링크들은 클릭 수가 저장되지 않습니다.
 * 실제 링크는 MongoDB `links` 컬렉션에 넣으세요 (`npm run seed` 참고).
 */
export const sampleLinks: LinkItem[] = [
  { id: "sample-1", title: "블로그", url: "https://example.com/blog", icon: "📝", order: 1 },
  { id: "sample-2", title: "유튜브 채널", url: "https://example.com/youtube", icon: "🎬", order: 2 },
  { id: "sample-3", title: "인스타그램", url: "https://example.com/instagram", icon: "📷", order: 3 },
  { id: "sample-4", title: "수업 자료실", url: "https://example.com/class", icon: "📚", order: 4 },
];
