import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import ClickStats from "@/components/ClickStats";

export const metadata: Metadata = {
  title: "클릭 수 | 링크나무",
  robots: { index: false, follow: false }, // 검색 결과에 나오지 않게
};

export default function StatsPage() {
  return (
    <main className="mx-auto flex w-full max-w-[480px] flex-1 flex-col px-5 pt-14 pb-8">
      <h1 className="text-2xl font-bold tracking-tight">링크별 클릭 수</h1>
      <p className="mt-1 text-sm text-slate-500">MongoDB에 쌓인 누적 클릭 수예요. 새로고침하면 최신 값이 보여요.</p>

      <div className="mt-6">
        <Suspense fallback={<p className="text-sm text-slate-400">불러오는 중…</p>}>
          <ClickStats />
        </Suspense>
      </div>

      <Link href="/" className="mt-8 text-center text-sm text-accent hover:underline">
        ← 링크나무로 돌아가기
      </Link>
    </main>
  );
}
