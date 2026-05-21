type HomePageProps = {
  onOpenProjects: () => void;
};

const skills = ["React", "TypeScript", "Tailwind CSS", "UI/UX 디자인", "성능 최적화", "반응형 웹"] as const;

export function HomePage({ onOpenProjects }: HomePageProps) {
  return (
    <section className="mx-auto grid min-h-[calc(100vh-64px)] max-w-[1200px] grid-cols-1 items-center gap-16 px-6 py-20 lg:grid-cols-2">
      <div className="flex flex-col items-start gap-8">
        <div className="space-y-6">
          <p className="inline-flex rounded-full bg-violet-500/10 px-4 py-1.5 text-xs font-bold tracking-wide text-violet-500">프론트엔드 개발자</p>
          <h1 className="max-w-2xl text-5xl font-black leading-tight sm:text-6xl">
            안녕하세요, <span className="text-violet-500">조다솜</span>입니다.
            <br />더 나은 사용자 경험을 만듭니다.
          </h1>
          <p className="max-w-xl text-lg font-medium leading-8 text-slate-500">
            React와 TypeScript를 활용해 확장성 있는 웹 애플리케이션을 개발합니다. 단순한 코딩을 넘어 사용자의 관점에서 고민하고 문제를 해결하는 것을 즐깁니다.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <button className="rounded-3xl bg-violet-500 px-8 py-4 font-bold text-white shadow-2xl shadow-violet-500/25 transition hover:bg-violet-600" onClick={onOpenProjects} type="button">프로젝트 보기 -&gt;</button>
          <a aria-label="GitHub" className="grid size-11 place-items-center rounded-full border border-violet-100 bg-white text-sm font-bold text-slate-500" href="https://github.com">GH</a>
          <a aria-label="LinkedIn" className="grid size-11 place-items-center rounded-full border border-violet-100 bg-white text-sm font-bold text-slate-500" href="https://linkedin.com">in</a>
          <a aria-label="Email" className="grid size-11 place-items-center rounded-full border border-violet-100 bg-white text-sm font-bold text-slate-500" href="mailto:hello@example.com">@</a>
        </div>
        <ul className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <li className="rounded-2xl border border-violet-100 bg-white px-4 py-2 text-sm font-bold text-slate-600 shadow-xl shadow-violet-500/10" key={skill}>{skill}</li>
          ))}
        </ul>
      </div>
      <div className="relative hidden min-h-[520px] justify-end lg:flex">
        <div className="absolute right-0 top-12 size-32 rounded-full border-[12px] border-violet-500/10" />
        <div className="relative aspect-[4/5] w-full max-w-[450px] overflow-hidden rounded-[40px] border-8 border-white bg-violet-50 shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_25%,rgba(139,92,246,0.18),transparent_34%)]" />
          <div className="absolute bottom-8 left-8 right-[-74px] h-[206px] rounded-3xl border border-white/40 bg-white/80 backdrop-blur-xl" />
        </div>
      </div>
    </section>
  );
}
