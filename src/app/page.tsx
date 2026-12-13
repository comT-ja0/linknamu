import Footer from "@/components/Footer";
import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { profile } from "@/data/profile";
import type { LinkItem } from "@/types/link";

/* ──────────────────────────────────────────────
 * 프로필은 src/data/profile.ts (자기소개 페이지 내용)에서 가져옵니다.
 * 링크는 아직 임시 값입니다. MongoDB 연결 후 <LinkList /> 로 바꾸세요.
 * ────────────────────────────────────────────── */

// 내 링크 목록 (MongoDB 연결 전까지 여기서 관리)
const dummyLinks: LinkItem[] = [
  { id: "dummy-github", title: "GitHub", url: "https://github.com/comT-ja0", icon: "💻", order: 1 },
  { id: "dummy-instagram", title: "Instagram", url: "https://www.instagram.com/comt_ja0", icon: "📷", order: 2 },
  { id: "dummy-email", title: "Email", url: "mailto:islet82@naver.com", icon: "✉️", order: 3 },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-[480px] flex-1 flex-col px-5 pt-14 pb-8 sm:pt-20">
      {/* ① 원형 프로필 사진 · ② 이름 · 한 줄 소개 · 관심 태그 */}
      <ProfileHeader profile={profile} />

      {/* ③ 링크 카드 (세로 배치) */}
      <ul className="mt-10 flex list-none flex-col gap-3" aria-label="링크 목록">
        {dummyLinks.map((link) => (
          <li key={link.id}>
            <LinkCard link={link} />
          </li>
        ))}
      </ul>

      {/* ⑤ 푸터 */}
      <Footer />
    </main>
  );
}
