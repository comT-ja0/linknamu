import LinkCard from "@/components/LinkCard";
import { getLinks } from "@/lib/links";

export default async function LinkList() {
  const links = await getLinks();

  if (links.length === 0) {
    return <p className="mt-10 text-center text-sm text-slate-400">아직 등록된 링크가 없어요.</p>;
  }

  return (
    <ul className="mt-10 flex list-none flex-col gap-3" aria-label="링크 목록">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard link={link} />
        </li>
      ))}
    </ul>
  );
}
