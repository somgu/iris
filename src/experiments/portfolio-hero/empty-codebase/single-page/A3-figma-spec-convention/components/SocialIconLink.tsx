import type { SocialLink } from "../data/portfolioContent";

type SocialIconLinkProps = {
  link: SocialLink;
};

export function SocialIconLink({ link }: SocialIconLinkProps) {
  return (
    <a aria-label={link.label} className="grid size-11 place-items-center rounded-full border border-violet-100 bg-white font-bold text-slate-500 transition hover:border-violet-300 hover:text-violet-500" href={link.href}>
      {link.icon}
    </a>
  );
}
