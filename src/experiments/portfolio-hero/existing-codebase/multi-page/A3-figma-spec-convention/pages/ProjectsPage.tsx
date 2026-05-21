import type { Project } from "../data/portfolioContent";

type ProjectsPageProps = {
  projects: readonly Project[];
};

export function ProjectsPage({ projects }: ProjectsPageProps) {
  return (
    <section className="mx-auto min-h-[calc(100vh-64px)] max-w-[1200px] px-6 py-20">
      <p className="text-sm font-bold text-violet-500">Projects</p>
      <h1 className="mt-4 text-4xl font-black">프로젝트</h1>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {projects.map((project) => (
          <article className="rounded-[2rem] border border-slate-200 bg-white/85 p-6 shadow-[0_18px_60px_rgba(15,23,42,0.08)]" key={project.title}>
            <h2 className="text-xl font-bold">{project.title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-500">{project.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
