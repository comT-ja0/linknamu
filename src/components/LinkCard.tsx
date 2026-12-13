"use client";

import type { LinkItem } from "@/types/link";

/** 클릭을 서버에 기록합니다. 실패해도 링크 이동은 막지 않습니다. */
function recordClick(id: string) {
  const endpoint = `/api/links/${encodeURIComponent(id)}/click`;
  try {
    if (navigator.sendBeacon?.(endpoint)) return;
    void fetch(endpoint, { method: "POST", keepalive: true }).catch(() => {});
  } catch {
    // 기록 실패는 무시
  }
}

export default function LinkCard({ link }: { link: LinkItem }) {
  // 웹 주소(http/https)는 새 탭으로, mailto: 같은 링크는 현재 창에서 메일 앱을 엽니다.
  const isWeb = /^https?:\/\//i.test(link.url);

  return (
    <a
      href={link.url}
      target={isWeb ? "_blank" : undefined}
      rel={isWeb ? "noopener noreferrer" : undefined}
      onClick={() => recordClick(link.id)}
      className="group flex min-h-14 items-center gap-4 rounded-2xl border border-pink-100 bg-white/80 px-4 py-3 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md hover:shadow-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <span
        aria-hidden="true"
        className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-pink-50 text-lg"
      >
        {link.icon ?? link.title.charAt(0)}
      </span>
      <span className="flex-1 truncate text-base font-semibold">{link.title}</span>
      <span
        aria-hidden="true"
        className="text-xl text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-accent motion-reduce:transition-none"
      >
        ›
      </span>
      {isWeb && <span className="sr-only">(새 탭에서 열림)</span>}
    </a>
  );
}
