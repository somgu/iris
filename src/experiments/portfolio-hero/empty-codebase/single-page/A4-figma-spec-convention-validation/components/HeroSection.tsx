import type { PortfolioCopy } from "../data/content";
import { PrimaryButton } from "../ui/PrimaryButton";
import { SectionShell } from "../ui/SectionShell";
import { HeroArtwork } from "./HeroArtwork";
import { SkillList } from "./SkillList";
import { IconButton } from "../ui/IconButton";

type HeroSectionProps = {
  copy: PortfolioCopy;
};

export function HeroSection({ copy }: HeroSectionProps) {
  const handleProjectsClick = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <SectionShell className="grid min-h-[calc(100vh-64px)] grid-cols-1 items-center gap-16 py-20 lg:grid-cols-2" id="top">
      <div className="flex flex-col items-start gap-8">
        <div className="flex flex-col items-start gap-6">
          <p className="rounded-full bg-violet-500/10 px-4 py-1.5 text-xs font-bold tracking-[0.6px] text-violet-500">
            {copy.role}
          </p>
          <h1 className="max-w-[640px] text-5xl font-black leading-tight text-slate-950 sm:text-6xl">
            {copy.headline.beforeName} <span className="text-violet-500">{copy.name}</span>
            {copy.headline.afterName}
          </h1>
          <p className="max-w-[512px] text-lg font-medium leading-8 text-slate-500">{copy.description}</p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <PrimaryButton aria-controls="projects" onClick={handleProjectsClick}>
            {copy.primaryActionLabel} <span aria-hidden="true">→</span>
          </PrimaryButton>
          <div className="flex gap-3">
            {copy.socialItems.map((item) => (
              <IconButton href={item.href} key={item.label} label={item.label}>
                {item.symbol}
              </IconButton>
            ))}
          </div>
        </div>

        <SkillList items={copy.skills} />
      </div>
      <HeroArtwork />
    </SectionShell>
  );
}
