import { Link } from "@tanstack/react-router";

import { portfolioHeroExperiments } from "@/experiments/portfolio-hero/registry";

const groups = ["Empty codebase", "Existing codebase"] as const;

export function HomePage() {
  return (
    <section className="space-y-8">
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <div>
          <p className="text-sm font-semibold tracking-[0.26em] text-slate-500 uppercase">
            Portfolio hero experiments
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl">
            16개 포트폴리오 히어로 실험 실행 허브
          </h1>
        </div>
        <p className="max-w-2xl text-base leading-7 text-slate-600 lg:justify-self-end">
          각 카드에서 생성 조건별 결과물을 바로 열 수 있습니다. Multi page 실험은 컴포넌트 내부
          내비게이션을 그대로 사용합니다.
        </p>
      </div>

      <div className="grid gap-8">
        {groups.map((group) => (
          <section className="space-y-4" key={group}>
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-3">
              <h2 className="text-xl font-semibold text-slate-950">{group}</h2>
              <span className="text-sm text-slate-500">
                {portfolioHeroExperiments.filter((experiment) => experiment.group === group).length} experiments
              </span>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {portfolioHeroExperiments
                .filter((experiment) => experiment.group === group)
                .map((experiment) => (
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
        ))}
      </div>
    </section>
  );
}
