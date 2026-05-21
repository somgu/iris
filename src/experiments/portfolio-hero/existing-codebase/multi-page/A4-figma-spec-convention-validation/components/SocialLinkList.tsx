import type { SocialLink } from "../data/content";

type SocialLinkListProps = {
  links: readonly SocialLink[];
};

export function SocialLinkList({ links }: SocialLinkListProps) {
  return (
    <div className="flex gap-3">
      {links.map((link) => (
        <a
          aria-label={link.label}
          className="grid size-11 place-items-center rounded-full border border-violet-100 bg-white text-sm font-bold text-slate-500 transition hover:border-violet-300 hover:text-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
          href={link.href}
          key={link.label}
        >
          {link.text}
        </a>
      ))}
    </div>
  );
}
