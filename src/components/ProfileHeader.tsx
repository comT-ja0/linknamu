import Image from "next/image";
import type { Profile } from "@/types/link";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      {profile.image ? (
        <Image
          src={profile.image}
          alt={`${profile.name} 프로필 사진`}
          width={96}
          height={96}
          priority
          unoptimized={profile.image.endsWith(".svg")}
          className="size-24 rounded-full object-cover ring-4 ring-white shadow-lg shadow-accent/20"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex size-24 items-center justify-center rounded-full bg-gradient-to-br from-pink-300 to-accent text-4xl font-bold text-white ring-4 ring-white shadow-lg shadow-accent/30"
        >
          {profile.name.charAt(0)}
        </div>
      )}

      <h1 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">{profile.name}</h1>
      <p className="mt-2 text-[15px] text-slate-500 sm:text-base">{profile.bio}</p>

      {profile.tags && profile.tags.length > 0 && (
        <ul className="mt-5 flex list-none flex-wrap justify-center gap-2" aria-label="관심사">
          {profile.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-accent/20 bg-accent/10 px-4 py-1.5 text-sm font-semibold text-accent transition-colors hover:border-accent hover:bg-accent hover:text-white motion-reduce:transition-none"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
