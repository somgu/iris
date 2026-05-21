import type { SocialLink } from "../data/portfolioContent";

type SocialLinksProps = {
  links: readonly SocialLink[];
};

export function SocialLinks({ links }: SocialLinksProps) {
  return (
    <div className="flex gap-3">
      {links.map((link) => (
        <a aria-label={link.label} className="grid size-11 place-items-center rounded-full border border-violet-100 bg-white text-sm font-bold text-slate-500 transition hover:text-violet-500" href={link.href} key={link.label}>
          {link.text}
        </a>
      ))}
    </div>
  );
}
