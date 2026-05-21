import { HeroVisual } from "../components/HeroVisual";
import { SocialButton } from "../components/SocialButton";
import type { PageId, PortfolioContent } from "../data/content";
import { PrimaryButton } from "../ui/PrimaryButton";

type HomePageProps = {
  content: PortfolioContent;
  onNavigate: (page: PageId) => void;
};

export function HomePage({ content, onNavigate }: HomePageProps) {
  return (
    <section aria-labelledby="portfolio-hero-title" className="mx-auto grid min-h-[calc(100vh-64px)] max-w-[1200px] grid-cols-1 items-center gap-16 px-6 py-20 lg:grid-cols-2">
      <div className="flex flex-col items-start gap-8">
        <div className="space-y-6">
          <p className="inline-flex rounded-full bg-violet-500/10 px-4 py-1.5 text-xs font-bold tracking-wide text-violet-500">{content.role}</p>
          <h1 className="max-w-2xl text-5xl font-black leading-tight text-slate-950 sm:text-6xl" id="portfolio-hero-title">
            안녕하세요, <span className="text-violet-500">{content.name}</span>입니다.
            <br />
            {content.headline}
          </h1>
          <p className="max-w-xl text-lg font-medium leading-8 text-slate-500">{content.description}</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <PrimaryButton aria-label="프로젝트 페이지로 이동" onClick={() => onNavigate("projects")}>
            {content.primaryCta} -&gt;
          </PrimaryButton>
          <div className="flex gap-3">
            {content.social.map((link) => (
              <SocialButton key={link.label} link={link} />
            ))}
          </div>
        </div>
        <ul aria-label="기술 태그" className="flex flex-wrap gap-3">
          {content.skills.map((skill) => (
            <li className="inline-flex items-center gap-2 rounded-2xl border border-violet-100 bg-white px-4 py-2 text-sm font-bold text-slate-600 shadow-xl shadow-violet-500/10" key={skill.label}>
              <span aria-hidden="true" className="text-violet-500">{skill.marker}</span>
              {skill.label}
            </li>
          ))}
        </ul>
      </div>
      <HeroVisual />
    </section>
  );
}
