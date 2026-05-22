const projects = [
  { id: "portfolio", title: "Portfolio Website", description: "개인 브랜딩과 프로젝트 탐색을 위한 포트폴리오", techStack: ["React", "TypeScript", "Tailwind"], image: "", demoUrl: "https://example.com", repoUrl: "https://github.com" },
  { id: "dashboard", title: "Dashboard", description: "운영 데이터를 빠르게 파악하는 대시보드", techStack: ["React", "Query", "Charts"], image: "", demoUrl: "https://example.com", repoUrl: "https://github.com" },
] as const;

const experience = [
  { company: "Studio Iris", role: "Frontend Developer", period: "2023 - Present", description: "React 기반 제품 UI 개발", techStack: ["React", "TypeScript"] },
  { company: "Design Lab", role: "UI Engineer", period: "2021 - 2023", description: "디자인 시스템과 접근성 개선", techStack: ["Tailwind", "A11y"] },
] as const;

export function PortfolioFullSpecEmptySingleA2() {
  return (
    <main className="min-h-screen bg-[#fdfcff] text-slate-950">
      <header className="sticky top-0 z-30 border-b border-violet-100 bg-white/80 backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
          <a className="font-bold" href="#landing">조다솜</a>
          <div className="hidden gap-8 text-sm font-semibold text-slate-600 md:flex">
            {["about", "projects", "experience", "skills"].map((id) => <a href={`#${id}`} key={id}>{id}</a>)}
          </div>
        </nav>
      </header>
      <section className="mx-auto grid min-h-[calc(100vh-64px)] max-w-[1200px] grid-cols-1 items-center gap-12 px-6 py-20 lg:grid-cols-2" id="landing">
        <div className="space-y-8">
          <p className="inline-flex rounded-full bg-violet-500/10 px-4 py-1.5 text-xs font-bold text-violet-500">프론트엔드 개발자</p>
          <h1 className="max-w-2xl text-5xl font-black leading-tight sm:text-6xl">안녕하세요, <span className="text-violet-500">조다솜</span>입니다.<br />10초 안에 이해되는 웹 경험을 만듭니다.</h1>
          <p className="max-w-xl text-lg leading-8 text-slate-500">자기소개, 프로젝트, 경력, 기술 스택을 통해 문제 해결 방식과 협업 방식을 보여주는 포트폴리오입니다.</p>
          <div className="flex flex-wrap gap-3">
            <a className="rounded-3xl bg-violet-500 px-8 py-4 font-bold text-white" href="#projects">프로젝트 보기</a>
            <a className="rounded-3xl border border-violet-200 px-8 py-4 font-bold text-violet-600" href="#resume">이력서 보기</a>
            <a className="rounded-3xl border border-slate-200 px-8 py-4 font-bold text-slate-700" href="mailto:hello@example.com">연락하기</a>
          </div>
          <div className="flex flex-wrap gap-3">{["React", "TypeScript", "Tailwind", "A11y"].map((tag) => <span className="rounded-2xl border border-violet-100 bg-white px-4 py-2 text-sm font-bold text-slate-600" key={tag}>{tag}</span>)}</div>
        </div>
        <div className="hidden rounded-[40px] border-8 border-white bg-violet-50 p-8 shadow-2xl lg:block">
          <div className="h-80 rounded-3xl bg-white/80" />
        </div>
      </section>
      <section className="mx-auto max-w-[1200px] px-6 py-20" id="about">
        <h2 className="text-4xl font-black">About</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <article className="rounded-[2rem] border border-violet-100 bg-white p-6"><h3 className="text-2xl font-bold">조다솜</h3><p className="mt-3 text-slate-500">사용자 경험을 코드 품질로 연결하는 프론트엔드 개발자</p></article>
          <article className="rounded-[2rem] border border-slate-200 bg-white p-6 leading-8 text-slate-600">복잡한 문제를 작게 나누고, 협업 가능한 인터페이스와 명확한 상태 흐름으로 구현합니다.</article>
        </div>
      </section>
      <section className="mx-auto max-w-[1200px] px-6 py-20" id="projects">
        <h2 className="text-4xl font-black">Projects</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">{projects.map((project) => <article className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg" key={project.id}><div className="h-40 rounded-2xl bg-slate-100" /><h3 className="mt-5 text-2xl font-bold">{project.title}</h3><p className="mt-3 text-slate-500">{project.description}</p><div className="mt-4 flex flex-wrap gap-2">{project.techStack.map((tag) => <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-600" key={tag}>{tag}</span>)}</div><div className="mt-5 flex gap-3"><a className="font-bold text-violet-600" href={project.demoUrl} rel="noopener noreferrer" target="_blank">라이브 데모</a><a className="font-bold text-slate-600" href={project.repoUrl} rel="noopener noreferrer" target="_blank">코드 보기</a></div></article>)}</div>
      </section>
      <section className="mx-auto max-w-[1200px] px-6 py-20" id="experience">
        <h2 className="text-4xl font-black">Experience</h2>
        <ol className="mt-8 space-y-6">{experience.map((item) => <li className="border-l-4 border-violet-300 pl-6" key={item.company}><h3 className="text-xl font-bold">{item.company}</h3><p className="text-sm text-violet-600">{item.role} · {item.period}</p><p className="mt-2 text-slate-500">{item.description}</p></li>)}</ol>
      </section>
      <section className="mx-auto max-w-[1200px] px-6 py-20" id="skills">
        <h2 className="text-4xl font-black">Skills</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-4">{["프론트엔드", "언어", "도구", "QA/환경"].map((category) => <article className="rounded-2xl border border-slate-200 bg-white p-5" key={category}><h3 className="font-bold">{category}</h3><p className="mt-3 text-sm text-slate-500">태그 기반 역량 정리</p></article>)}</div>
      </section>
    </main>
  );
}

export default PortfolioFullSpecEmptySingleA2;
