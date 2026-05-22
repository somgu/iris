import { Link } from "@tanstack/react-router";

import { portfolioHeroExperiments, type PortfolioHeroExperiment } from "@/experiments/portfolio-hero/registry";

const groups = [
  { spec: "Full spec", group: "Empty codebase" },
  { spec: "Full spec", group: "Existing codebase" },
  { spec: "Reduced spec", group: "Empty codebase" },
  { spec: "Reduced spec", group: "Existing codebase" },
] as const satisfies Array<Pick<PortfolioHeroExperiment, "spec" | "group">>;

export function HomePage() {
  return (
    <section className="space-y-8">
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <div>
          <p className="text-sm font-semibold tracking-[0.26em] text-slate-500 uppercase">
            Portfolio hero experiments
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl">
            32개 포트폴리오 히어로 실험 실행 허브
          </h1>
        </div>
        <p className="max-w-2xl text-base leading-7 text-slate-600 lg:justify-self-end">
          Full spec 결과와 이전 reduced spec 결과를 함께 열어볼 수 있습니다. Multi page 실험은
          컴포넌트 내부 내비게이션을 그대로 사용합니다.
        </p>
      </div>

      <div className="grid gap-8">
        {groups.map(({ spec, group }) => {
          const experiments = portfolioHeroExperiments.filter(
            (experiment) => experiment.spec === spec && experiment.group === group,
          );

          return (
            <section className="space-y-4" key={`${spec}-${group}`}>
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-3">
              <div>
                <p className="text-xs font-semibold tracking-[0.22em] text-slate-400 uppercase">{spec}</p>
                <h2 className="mt-1 text-xl font-semibold text-slate-950">{group}</h2>
              </div>
              <span className="text-sm text-slate-500">{experiments.length} experiments</span>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {experiments.map((experiment) => (
                  <Link
                    className="group rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-400 hover:shadow-md"
                    key={experiment.id}
                    params={{ experimentId: experiment.id }}
                    to="/experiments/$experimentId"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                        {experiment.pageMode}
                      </span>
                      <span className="text-sm font-semibold text-slate-400 group-hover:text-slate-900">
                        {experiment.variant}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-semibold text-slate-950">{experiment.title}</h3>
                    <p className="mt-2 min-h-10 text-sm leading-5 text-slate-600">{experiment.prompt}</p>
                    <span className="mt-5 inline-flex text-sm font-semibold text-slate-950">Open experiment</span>
                  </Link>
              ))}
            </div>
          </section>
          );
        })}
      </div>
    </section>
  );
}
