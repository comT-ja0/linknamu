import type { LinkItem } from "@/types/link";
import links from "./links.json";

/**
 * 내 링크 목록의 원본은 `src/data/links.json` 입니다.
 * - `npm run seed` 를 실행하면 이 목록이 MongoDB `links` 컬렉션에 들어갑니다.
 * - MONGODB_URI 가 없거나 DB 연결에 실패하면 이 목록을 그대로 보여 줍니다.
 *   (이때는 클릭 수가 저장되지 않습니다.)
 */
export const sampleLinks: LinkItem[] = links.map((link) => ({
  id: `local-${link.order}`,
  ...link,
}));
