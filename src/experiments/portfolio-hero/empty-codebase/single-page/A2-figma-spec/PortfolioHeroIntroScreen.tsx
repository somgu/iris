const skills = ["React", "TypeScript", "Tailwind CSS", "UI/UX", "Performance"];

export function PortfolioHeroIntroScreenA2() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-[#fdfcff] text-slate-950">
      <header className="sticky top-0 z-20 border-b border-violet-100 bg-white/75 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a className="flex items-center gap-2 font-bold" href="#top">
            <span className="grid size-9 place-items-center rounded-2xl bg-violet-500 text-white shadow-lg shadow-violet-500/20">✦</span>
            조다솜
          </a>
          <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-600 sm:flex">
            <a href="#projects">프로젝트</a>
            <a href="#about">자기소개</a>
            <a href="#contact">연락처</a>
          </nav>
        </div>
      </header>

      <section className="relative mx-auto grid min-h-[calc(100vh-64px)] max-w-6xl grid-cols-1 items-center gap-12 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr]" id="top">
        <div className="space-y-8">
          <div className="space-y-6">
            <p className="inline-flex rounded-full bg-violet-500/10 px-4 py-1.5 text-xs font-bold tracking-wide text-violet-500">
              프론트엔드 개발자
            </p>
            <h1 className="max-w-2xl text-5xl font-black leading-tight tracking-normal sm:text-6xl">
              안녕하세요, <span className="text-violet-500">조다솜</span>입니다.
              <br />더 나은 사용자 경험을 만듭니다.
            </h1>
            <p className="max-w-xl text-lg font-medium leading-8 text-slate-500">
              React와 TypeScript를 활용해 확장성 있는 웹 애플리케이션을 개발합니다. 단순한 코딩을 넘어 사용자의 관점에서 고민하고 문제를 해결하는 것을 즐깁니다.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button className="rounded-3xl bg-violet-500 px-8 py-4 font-bold text-white shadow-2xl shadow-violet-500/25 transition hover:bg-violet-600" onClick={scrollToProjects} type="button">
              프로젝트 보기 →
            </button>
            <div className="flex gap-3">
              <a aria-label="GitHub" className="grid size-11 place-items-center rounded-full border border-violet-100 bg-white text-slate-500" href="https://github.com">⌘</a>
              <a aria-label="LinkedIn" className="grid size-11 place-items-center rounded-full border border-violet-100 bg-white text-slate-500" href="https://linkedin.com">in</a>
              <a aria-label="Email" className="grid size-11 place-items-center rounded-full border border-violet-100 bg-white text-slate-500" href="mailto:hello@example.com">✉</a>
            </div>
          </div>

          <ul className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <li className="rounded-2xl border border-violet-100 bg-white px-4 py-2 text-sm font-bold text-slate-600 shadow-xl shadow-violet-500/10" key={skill}>
                {skill}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative min-h-[460px]">
          <div className="absolute right-0 top-8 size-32 rounded-full border-[12px] border-violet-500/10" />
          <div className="absolute left-8 top-1/2 size-6 rounded-full bg-slate-300" />
          <div className="mx-auto aspect-[4/5] max-w-[420px] overflow-hidden rounded-[40px] border-8 border-white bg-violet-50 shadow-2xl">
            <div className="h-full bg-[radial-gradient(circle_at_55%_30%,rgba(139,92,246,0.18),transparent_32%),linear-gradient(160deg,#f5f3ff,#ffffff)]" />
          </div>
          <div className="absolute bottom-16 left-1/2 h-40 w-72 rounded-3xl border border-white/50 bg-white/80 p-5 shadow-xl backdrop-blur">
            <div className="flex -space-x-3">
              <span className="size-9 rounded-full border-2 border-white bg-yellow-400" />
              <span className="size-9 rounded-full border-2 border-white bg-violet-400" />
              <span className="size-9 rounded-full border-2 border-white bg-violet-200" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20" id="projects">
        <h2 className="text-3xl font-black">프로젝트</h2>
      </section>
    </main>
  );
}

export default PortfolioHeroIntroScreenA2;
