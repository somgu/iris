import type { Project } from "../data/content";
import { Section } from "../ui/Section";

type ProjectsPageProps = {
  projects: readonly Project[];
};

export function ProjectsPage({ projects }: ProjectsPageProps) {
  return (
    <Section labelledBy="projects-title">
      <p className="text-sm font-bold text-violet-500">Projects</p>
      <h1 className="mt-4 text-4xl font-black" id="projects-title">프로젝트</h1>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {projects.map((project) => (
          <article className="rounded-[2rem] border border-slate-200 bg-white/85 p-6 shadow-[0_18px_60px_rgba(15,23,42,0.08)]" key={project.title}>
            <h2 className="text-xl font-bold">{project.title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-500">{project.summary}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
