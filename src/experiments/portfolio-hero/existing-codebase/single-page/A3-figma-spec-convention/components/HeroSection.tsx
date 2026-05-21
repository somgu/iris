import type { PortfolioContent } from "../data/portfolioContent";
import { HeroVisual } from "./HeroVisual";
import { SkillTags } from "./SkillTags";
import { SocialLinks } from "./SocialLinks";

type HeroSectionProps = {
  content: PortfolioContent;
};

export function HeroSection({ content }: HeroSectionProps) {
  const handleProjectClick = () => {
    document.getElementById("프로젝트")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="mx-auto grid min-h-[calc(100vh-64px)] max-w-[1200px] grid-cols-1 items-center gap-16 px-6 py-20 lg:grid-cols-2" id="top">
      <div className="flex flex-col items-start gap-8">
        <div className="space-y-6">
          <p className="inline-flex rounded-full bg-violet-500/10 px-4 py-1.5 text-xs font-bold tracking-wide text-violet-500">{content.role}</p>
          <h1 className="max-w-2xl text-5xl font-black leading-tight sm:text-6xl">
            안녕하세요, <span className="text-violet-500">{content.name}</span>입니다.
            <br />
            {content.headline}
          </h1>
          <p className="max-w-xl text-lg font-medium leading-8 text-slate-500">{content.description}</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <button className="rounded-3xl bg-violet-500 px-8 py-4 font-bold text-white shadow-2xl shadow-violet-500/25 transition hover:bg-violet-600" onClick={handleProjectClick} type="button">
            프로젝트 보기 -&gt;
          </button>
          <SocialLinks links={content.socialLinks} />
        </div>
        <SkillTags skills={content.skills} />
      </div>
      <HeroVisual />
    </section>
  );
}
