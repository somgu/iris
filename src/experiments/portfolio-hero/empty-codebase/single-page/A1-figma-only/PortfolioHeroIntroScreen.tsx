export function PortfolioHeroIntroScreenA1() {
  return (
    <main className="min-h-[1024px] overflow-hidden bg-[#fdfcff] text-[#0f172a]">
      <header className="fixed inset-x-0 top-0 z-10 border-b border-[#f3e8ff] bg-white/70 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <div className="grid size-9 place-items-center rounded-2xl bg-[#8b5cf6] text-white shadow-lg shadow-violet-500/20">
              ✦
            </div>
            <strong className="text-xl tracking-[-0.5px]">조다솜</strong>
          </div>
          <nav className="hidden items-center gap-10 text-sm font-semibold text-slate-600 md:flex">
            <a href="#projects">프로젝트</a>
            <a href="#about">자기소개</a>
            <a href="#contact">연락처</a>
            <a className="rounded-2xl bg-[#8b5cf6] px-5 py-2.5 text-white shadow-lg shadow-violet-500/20" href="#resume">
              이력서 보기
            </a>
          </nav>
        </div>
      </header>

      <section className="relative mx-auto grid min-h-[899px] max-w-[1200px] grid-cols-1 items-center gap-16 px-6 pb-24 pt-40 md:grid-cols-2">
        <div className="flex flex-col items-start gap-8">
          <div className="flex flex-col items-start gap-6">
            <div className="rounded-full bg-violet-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.6px] text-[#8b5cf6]">
              프론트엔드 개발자
            </div>
            <h1 className="max-w-[560px] text-[52px] font-black leading-[1] tracking-[-1.5px] sm:text-[60px]">
              안녕하세요, <span className="text-[#8b5cf6]">조다솜</span>입니다.
              <br />더 나은 사용자 경험을 만듭니다.
            </h1>
            <p className="max-w-[512px] text-xl font-medium leading-7 text-slate-500">
              React와 TypeScript를 활용해 확장성 있는 웹 애플리케이션을 개발합니다. 단순한 코딩을 넘어 사용자의 관점에서 고민하고 문제를 해결하는 것을 즐깁니다.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a className="rounded-3xl bg-[#8b5cf6] px-8 py-4 font-bold text-white shadow-2xl shadow-violet-500/25" href="#projects">
              작업물 보기 →
            </a>
            <div className="flex gap-3 pl-2 text-slate-500">
              <a className="grid size-11 place-items-center rounded-full border border-[#f3e8ff] bg-white" href="#social">▣</a>
              <a className="grid size-11 place-items-center rounded-full border border-[#f3e8ff] bg-white" href="#social">□</a>
              <a className="grid size-11 place-items-center rounded-full border border-[#f3e8ff] bg-white" href="#social">✉</a>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-4">
            {["UI/UX 디자인", "성능 최적화", "반응형 웹"].map((tag) => (
              <span className="rounded-2xl border border-[#f3e8ff] bg-white px-4 py-2 text-sm font-bold text-slate-600 shadow-xl shadow-violet-500/10" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="relative hidden justify-end md:flex">
          <div className="absolute right-10 top-12 size-32 rounded-full border-[12px] border-violet-500/10" />
          <div className="absolute bottom-12 right-[380px] size-20 rotate-12 rounded-3xl bg-violet-500/5" />
          <div className="relative aspect-[4/5] w-full max-w-[450px] overflow-hidden rounded-[40px] border-8 border-white bg-[#f5f3ff] shadow-2xl">
            <div className="absolute inset-16 rounded-full bg-violet-200/30 blur-3xl" />
            <div className="absolute bottom-8 left-8 right-[-74px] h-[206px] rounded-3xl border border-white/40 bg-white/80 backdrop-blur-xl">
              <div className="absolute left-5 top-1/2 flex -translate-y-1/2">
                <span className="mr-[-12px] size-9 rounded-full border-2 border-white bg-[#facc15] shadow-sm" />
                <span className="mr-[-12px] size-9 rounded-full border-2 border-white bg-[#a78bfa] shadow-sm" />
                <span className="size-9 rounded-full border-2 border-white bg-[#c4b5fd] shadow-sm" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#f3e8ff] px-10 py-12 text-sm text-slate-500">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between">
          <p>© 2024 조다솜. 본 사이트는 React와 Tailwind CSS로 제작되었습니다.</p>
          <div className="flex gap-8 font-semibold text-slate-400">
            <a href="#privacy">개인정보 처리방침</a>
            <a href="#terms">이용약관</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default PortfolioHeroIntroScreenA1;
