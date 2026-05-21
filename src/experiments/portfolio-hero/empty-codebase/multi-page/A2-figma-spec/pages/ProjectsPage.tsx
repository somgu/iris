export function ProjectsPage() {
  return (
    <section className="mx-auto min-h-[calc(100vh-64px)] max-w-[1200px] px-6 py-20">
      <p className="text-sm font-bold text-violet-500">Projects</p>
      <h1 className="mt-4 text-4xl font-black text-slate-950">프로젝트</h1>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {["Portfolio UI", "Dashboard", "Design System"].map((project) => (
          <article className="rounded-2xl border border-violet-100 bg-white p-6 shadow-xl shadow-violet-500/10" key={project}>
            <h2 className="text-xl font-bold">{project}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-500">React와 TypeScript 기반 작업물입니다.</p>
          </article>
        ))}
      </div>
    </section>
  );
}
