import type { PortfolioContent } from "../data/content";
import { IconLink } from "../ui/IconLink";
import { PrimaryButton } from "../ui/PrimaryButton";
import { SectionShell } from "../ui/SectionShell";
import { HeroArtwork } from "./HeroArtwork";
import { SkillTags } from "./SkillTags";

type HeroSectionProps = {
  content: PortfolioContent;
};

export function HeroSection({ content }: HeroSectionProps) {
  const handleProjectClick = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <SectionShell className="grid min-h-[calc(100vh-64px)] grid-cols-1 items-center gap-16 py-20 lg:grid-cols-2" id="top" labelledBy="portfolio-title">
      <div className="flex flex-col items-start gap-8">
        <div className="space-y-6">
          <p className="inline-flex rounded-full bg-violet-500/10 px-4 py-1.5 text-xs font-bold tracking-wide text-violet-500">{content.role}</p>
          <h1 className="max-w-2xl text-5xl font-black leading-tight sm:text-6xl" id="portfolio-title">
            안녕하세요, <span className="text-violet-500">{content.name}</span>입니다.
            <br />
            {content.headline}
          </h1>
          <p className="max-w-xl text-lg font-medium leading-8 text-slate-500">{content.description}</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <PrimaryButton aria-controls="projects" onClick={handleProjectClick}>
            {content.primaryCta} -&gt;
          </PrimaryButton>
          <div className="flex gap-3">
            {content.socialLinks.map((link) => (
              <IconLink href={link.href} key={link.label} label={link.label}>
                {link.text}
              </IconLink>
            ))}
          </div>
        </div>
        <SkillTags skills={content.skills} />
      </div>
      <HeroArtwork />
    </SectionShell>
  );
}
