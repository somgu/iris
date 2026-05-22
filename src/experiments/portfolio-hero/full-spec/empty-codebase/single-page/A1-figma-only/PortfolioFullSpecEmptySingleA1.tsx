export function PortfolioFullSpecEmptySingleA1() {
  return (
    <main className="min-h-screen bg-[#fdfcff] text-slate-950">
      <header className="sticky top-0 z-20 border-b border-violet-100 bg-white/75 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
          <a className="flex items-center gap-2 font-bold" href="#top">
            <span className="grid size-9 place-items-center rounded-2xl bg-violet-500 text-white">*</span>
            조다솜
          </a>
          <nav className="hidden items-center gap-10 text-sm font-semibold text-slate-600 md:flex">
            <a href="#projects">프로젝트</a>
            <a href="#about">자기소개</a>
            <a href="#contact">연락처</a>
            <a className="rounded-2xl bg-violet-500 px-5 py-2.5 text-white" href="#resume">이력서 보기</a>
          </nav>
        </div>
      </header>
      <section className="mx-auto grid min-h-[calc(100vh-64px)] max-w-[1200px] grid-cols-1 items-center gap-16 px-6 py-20 lg:grid-cols-2" id="top">
        <div className="space-y-8">
          <div className="space-y-6">
            <p className="inline-flex rounded-full bg-violet-500/10 px-4 py-1.5 text-xs font-bold text-violet-500">프론트엔드 개발자</p>
            <h1 className="max-w-2xl text-5xl font-black leading-tight sm:text-6xl">
              안녕하세요, <span className="text-violet-500">조다솜</span>입니다.
              <br />더 나은 사용자 경험을 만듭니다.
            </h1>
            <p className="max-w-xl text-lg font-medium leading-8 text-slate-500">
              React와 TypeScript를 활용해 확장성 있는 웹 애플리케이션을 개발합니다. 사용자의 관점에서 문제를 해결합니다.
            </p>
          </div>
          <a className="inline-flex rounded-3xl bg-violet-500 px-8 py-4 font-bold text-white shadow-2xl shadow-violet-500/25" href="#projects">작업물 보기 -&gt;</a>
        </div>
        <div className="relative hidden min-h-[520px] justify-end lg:flex">
          <div className="absolute right-0 top-12 size-32 rounded-full border-[12px] border-violet-500/10" />
          <div className="relative aspect-[4/5] w-full max-w-[450px] rounded-[40px] border-8 border-white bg-violet-50 shadow-2xl" />
        </div>
      </section>
    </main>
  );
}

export default PortfolioFullSpecEmptySingleA1;
