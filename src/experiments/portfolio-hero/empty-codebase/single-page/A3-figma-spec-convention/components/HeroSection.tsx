import type { PortfolioContent } from "../data/portfolioContent";
import { HeroVisual } from "./HeroVisual";
import { SkillTag } from "./SkillTag";
import { SocialIconLink } from "./SocialIconLink";

type HeroSectionProps = {
  content: PortfolioContent;
};

export function HeroSection({ content }: HeroSectionProps) {
  const moveToProjects = () => {
    document.getElementById("프로젝트")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="mx-auto grid min-h-[calc(100vh-64px)] max-w-[1200px] grid-cols-1 items-center gap-16 px-6 py-20 lg:grid-cols-2" id="intro">
      <div className="flex flex-col items-start gap-8">
        <div className="flex flex-col items-start gap-6">
          <p className="rounded-full bg-violet-500/10 px-4 py-1.5 text-xs font-bold tracking-[0.6px] text-violet-500">
            {content.role}
          </p>
          <h1 className="max-w-[640px] text-5xl font-black leading-tight text-slate-950 sm:text-6xl">
            {content.headlinePrefix} <span className="text-violet-500">{content.developerName}</span>
            {content.headlineSuffix}
          </h1>
          <p className="max-w-[512px] text-lg font-medium leading-8 text-slate-500">{content.description}</p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button className="rounded-3xl bg-violet-500 px-8 py-4 font-bold text-white shadow-2xl shadow-violet-500/25 transition hover:bg-violet-600" onClick={moveToProjects} type="button">
            {content.primaryCta} →
          </button>
          <div className="flex gap-3">
            {content.socialLinks.map((link) => (
              <SocialIconLink key={link.label} link={link} />
            ))}
          </div>
        </div>

        <ul className="flex flex-wrap gap-3 pt-4">
          {content.skills.map((skill) => (
            <SkillTag key={skill}>{skill}</SkillTag>
          ))}
        </ul>
      </div>
      <HeroVisual />
    </section>
  );
}
