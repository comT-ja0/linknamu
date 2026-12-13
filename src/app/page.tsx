import Footer from "@/components/Footer";
import LinkList from "@/components/LinkList";
import ProfileHeader from "@/components/ProfileHeader";
import { profile } from "@/data/profile";

/* ──────────────────────────────────────────────
 * 프로필: src/data/profile.ts
 * 링크:   MongoDB `links` 컬렉션 (원본 목록은 src/data/links.json → npm run seed)
 *         DB가 연결되지 않았으면 links.json 내용을 그대로 보여 줍니다.
 * ────────────────────────────────────────────── */
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-[480px] flex-1 flex-col px-5 pt-14 pb-8 sm:pt-20">
      {/* ① 원형 프로필 사진 · ② 이름 · 한 줄 소개 · 관심 태그 */}
      <ProfileHeader profile={profile} />

      {/* ③ 링크 카드 (세로 배치) — 클릭하면 MongoDB에 클릭 수가 쌓입니다 */}
      <LinkList />

      {/* ⑤ 푸터 */}
      <Footer />
    </main>
  );
}
