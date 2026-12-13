"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/types/link";

type Counts = Record<string, number>;

/**
 * 링크 카드 목록 + 클릭 수.
 * - 페이지가 열리면 /api/clicks 에서 최신 클릭 수를 받아 카드에 보여 줍니다.
 * - 카드를 누르면 숫자를 바로 1 올리고, 서버가 돌려준 실제 값으로 맞춥니다.
 */
export default function LinkCards({ links }: { links: LinkItem[] }) {
  const [counts, setCounts] = useState<Counts>({});

  useEffect(() => {
    let cancelled = false;
    fetch("/api/clicks", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : { counts: {} }))
      .then((data: { counts: Counts }) => {
        if (!cancelled) setCounts(data.counts ?? {});
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  function handleClick(link: LinkItem) {
    // DB에 없는 링크(예: local-1)는 집계하지 않습니다.
    if (counts[link.id] === undefined) return;

    setCounts((prev) => ({ ...prev, [link.id]: (prev[link.id] ?? 0) + 1 }));

    // 새 탭이 열리거나 메일 앱이 열려도 요청이 끊기지 않도록 keepalive 사용
    fetch(`/api/links/${encodeURIComponent(link.id)}/click`, { method: "POST", keepalive: true })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { clicks?: number } | null) => {
        if (typeof data?.clicks === "number") {
          setCounts((prev) => ({ ...prev, [link.id]: data.clicks! }));
        }
      })
      .catch(() => {});
  }

  return (
    <ul className="mt-10 flex list-none flex-col gap-3" aria-label="링크 목록">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard link={link} clicks={counts[link.id]} onClick={handleClick} />
        </li>
      ))}
    </ul>
  );
}
