import { HeroCard } from "../components/HeroCard";
import { SocialLinks } from "../components/SocialLinks";
import type { PageId, PortfolioData } from "../data/portfolioData";

type HomePageProps = {
  data: PortfolioData;
  onNavigate: (page: PageId) => void;
};

export function HomePage({ data, onNavigate }: HomePageProps) {
  return (
    <section className="mx-auto grid min-h-[calc(100vh-64px)] max-w-[1200px] grid-cols-1 items-center gap-16 px-6 py-20 lg:grid-cols-2">
      <div className="flex flex-col items-start gap-8">
        <div className="space-y-6">
          <p className="inline-flex rounded-full bg-violet-500/10 px-4 py-1.5 text-xs font-bold tracking-wide text-violet-500">{data.role}</p>
          <h1 className="max-w-2xl text-5xl font-black leading-tight text-slate-950 sm:text-6xl">
            안녕하세요, <span className="text-violet-500">{data.name}</span>입니다.
            <br />
            {data.headline}
          </h1>
          <p className="max-w-xl text-lg font-medium leading-8 text-slate-500">{data.description}</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <button className="rounded-3xl bg-violet-500 px-8 py-4 font-bold text-white shadow-2xl shadow-violet-500/25 transition hover:bg-violet-600" onClick={() => onNavigate("projects")} type="button">
            프로젝트 보기 -&gt;
          </button>
          <SocialLinks links={data.socialLinks} />
        </div>
        <ul className="flex flex-wrap gap-3">
          {data.skills.map((skill) => (
            <li className="rounded-2xl border border-violet-100 bg-white px-4 py-2 text-sm font-bold text-slate-600 shadow-xl shadow-violet-500/10" key={skill}>{skill}</li>
          ))}
        </ul>
      </div>
      <HeroCard />
    </section>
  );
}
