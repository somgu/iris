import { Link, useParams } from "@tanstack/react-router";

import { getPortfolioHeroExperiment } from "@/experiments/portfolio-hero/registry";

export function PortfolioHeroExperimentPage() {
  const { experimentId } = useParams({ from: "/experiments/$experimentId" });
  const experiment = getPortfolioHeroExperiment(experimentId);

  if (!experiment) {
    return (
      <section className="rounded-lg border border-slate-200 bg-white p-8">
        <p className="text-sm font-semibold tracking-[0.24em] text-slate-500 uppercase">Not found</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-950">실험을 찾을 수 없습니다.</h1>
        <Link className="mt-6 inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white" to="/">
          Back to experiments
        </Link>
      </section>
    );
  }

  const ExperimentComponent = experiment.Component;

  return (
    <section className="min-h-screen bg-white">
      <div className="fixed left-1/2 -translate-x-1/2 top-4 z-[100] flex max-w-[calc(100vw-2rem)] items-center gap-3 rounded-full border border-slate-200 bg-white/90 px-3 py-2 text-sm shadow-lg shadow-slate-900/10 backdrop-blur">
        <Link className="rounded-full bg-slate-950 px-3 py-1.5 font-semibold text-white" to="/">
          Back
        </Link>
        <span className="hidden max-w-[42vw] truncate font-semibold text-slate-700 sm:inline">{experiment.title}</span>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
          {experiment.variant}
        </span>
      </div>
      <ExperimentComponent />
    </section>
  );
}
