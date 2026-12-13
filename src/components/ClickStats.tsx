import { getClickStats } from "@/lib/stats";

export default async function ClickStats() {
  const result = await getClickStats();

  if (result.status === "no-db") {
    return (
      <p className="rounded-2xl bg-white/80 p-5 text-sm text-slate-500">
        MongoDB가 아직 연결되지 않았어요. <code>MONGODB_URI</code> 환경 변수를 설정해 주세요.
      </p>
    );
  }
  if (result.status === "error") {
    return (
      <p className="rounded-2xl bg-white/80 p-5 text-sm text-red-500">
        클릭 수를 불러오지 못했어요. MongoDB 연결 정보와 네트워크 접근 설정을 확인해 주세요.
      </p>
    );
  }
  if (result.stats.length === 0) {
    return (
      <p className="rounded-2xl bg-white/80 p-5 text-sm text-slate-500">
        DB에 링크가 없어요. <code>npm run seed</code>로 링크를 넣어 주세요.
      </p>
    );
  }

  const total = result.stats.reduce((sum, s) => sum + s.clicks, 0);

  return (
    <div className="overflow-hidden rounded-2xl border border-pink-100 bg-white/80 shadow-sm">
      <ul className="list-none divide-y divide-pink-50">
        {result.stats.map((s) => (
          <li key={s.id} className="flex items-center gap-3 px-5 py-4">
            <span aria-hidden="true" className="text-lg">
              {s.icon}
            </span>
            <span className="flex-1 font-semibold">{s.title}</span>
            <span className="tabular-nums text-lg font-bold text-accent">{s.clicks.toLocaleString("ko-KR")}</span>
            <span className="text-sm text-slate-400">회</span>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between bg-pink-50/70 px-5 py-3 text-sm">
        <span className="text-slate-500">합계</span>
        <span className="font-bold tabular-nums">{total.toLocaleString("ko-KR")}회</span>
      </div>
    </div>
  );
}
