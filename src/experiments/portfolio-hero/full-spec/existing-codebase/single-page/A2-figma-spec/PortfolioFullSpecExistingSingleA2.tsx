const sections = ["about", "projects", "experience", "skills"] as const;

export function PortfolioFullSpecExistingSingleA2() {
  return (
    <main className="min-h-screen bg-[#fdfcff] text-slate-950">
      <header className="sticky top-0 z-30 border-b border-violet-100 bg-white/80 backdrop-blur"><nav className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6"><a className="font-bold" href="#landing">조다솜</a><div className="hidden gap-6 text-sm font-semibold text-slate-600 md:flex">{sections.map((id) => <a href={`#${id}`} key={id}>{id}</a>)}</div></nav></header>
      <section className="mx-auto grid min-h-[calc(100vh-64px)] max-w-[1200px] grid-cols-1 items-center gap-12 px-6 py-20 lg:grid-cols-2" id="landing"><div className="space-y-8"><p className="inline-flex rounded-full bg-violet-500/10 px-4 py-1.5 text-xs font-bold text-violet-500">프론트엔드 개발자</p><h1 className="text-5xl font-black leading-tight sm:text-6xl">안녕하세요, <span className="text-violet-500">조다솜</span>입니다.<br />10초 안에 이해되는 웹 경험을 만듭니다.</h1><p className="max-w-xl text-lg leading-8 text-slate-500">자기소개, 프로젝트, 경력, 기술 스택을 통해 연락과 채용 연결을 유도합니다.</p><div className="flex flex-wrap gap-3"><a className="rounded-3xl bg-violet-500 px-8 py-4 font-bold text-white" href="#projects">프로젝트 보기</a><a className="rounded-3xl border border-violet-200 px-8 py-4 font-bold text-violet-600" href="#resume">이력서 보기</a><a className="rounded-3xl border border-slate-200 px-8 py-4 font-bold text-slate-700" href="mailto:hello@example.com">연락하기</a></div></div><div className="hidden rounded-[40px] border-8 border-white bg-violet-50 p-8 shadow-2xl lg:block"><div className="h-80 rounded-3xl bg-white/80" /></div></section>
      <section className="mx-auto max-w-[1200px] px-6 py-20" id="about"><h2 className="text-4xl font-black">About</h2><p className="mt-6 text-slate-500">개발 철학과 협업 방식을 소개합니다.</p></section>
      <section className="mx-auto max-w-[1200px] px-6 py-20" id="projects"><h2 className="text-4xl font-black">Projects</h2><article className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-6"><div className="h-40 rounded-2xl bg-slate-100" /><h3 className="mt-5 text-2xl font-bold">Portfolio Website</h3><p className="mt-3 text-slate-500">React + TypeScript 프로젝트</p><div className="mt-5 flex gap-3"><a href="https://example.com" rel="noopener noreferrer" target="_blank">라이브 데모</a><a href="https://github.com" rel="noopener noreferrer" target="_blank">코드 보기</a></div></article></section>
      <section className="mx-auto max-w-[1200px] px-6 py-20" id="experience"><h2 className="text-4xl font-black">Experience</h2><p className="mt-6 border-l-4 border-violet-300 pl-6 text-slate-500">Studio Iris · Frontend Developer</p></section>
      <section className="mx-auto max-w-[1200px] px-6 py-20" id="skills"><h2 className="text-4xl font-black">Skills</h2><div className="mt-8 grid gap-4 md:grid-cols-4">{["프론트엔드", "언어", "도구", "QA/환경"].map((item) => <article className="rounded-2xl border border-slate-200 bg-white p-5" key={item}>{item}</article>)}</div></section>
    </main>
  );
}

export default PortfolioFullSpecExistingSingleA2;
