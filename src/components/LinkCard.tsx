"use client";

import type { LinkItem } from "@/types/link";

type Props = {
  link: LinkItem;
  /** 누적 클릭 수. undefined 면 표시하지 않습니다 (DB 미연결 등). */
  clicks?: number;
  onClick?: (link: LinkItem) => void;
};

export default function LinkCard({ link, clicks, onClick }: Props) {
  // 웹 주소(http/https)는 새 탭으로, mailto: 같은 링크는 현재 창에서 메일 앱을 엽니다.
  const isWeb = /^https?:\/\//i.test(link.url);

  return (
    <a
      href={link.url}
      target={isWeb ? "_blank" : undefined}
      rel={isWeb ? "noopener noreferrer" : undefined}
      onClick={() => onClick?.(link)}
      className="group flex min-h-14 items-center gap-4 rounded-2xl border border-pink-100 bg-white/80 px-4 py-3 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md hover:shadow-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <span
        aria-hidden="true"
        className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-pink-50 text-lg"
      >
        {link.icon ?? link.title.charAt(0)}
      </span>
      <span className="flex-1 truncate text-base font-semibold">{link.title}</span>
      {clicks !== undefined && (
        <span
          className="shrink-0 rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-accent"
          aria-label={`클릭 ${clicks}회`}
        >
          {clicks.toLocaleString("ko-KR")}회
        </span>
      )}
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
