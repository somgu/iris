export function PortfolioFullSpecExistingSingleA1() {
  return (
    <main className="min-h-screen bg-[#fdfcff] text-slate-950">
      <header className="sticky top-0 z-20 border-b border-violet-100 bg-white/75 backdrop-blur"><div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6"><a className="font-bold" href="#top">조다솜</a><a className="rounded-2xl bg-violet-500 px-5 py-2.5 text-sm font-bold text-white" href="#resume">이력서 보기</a></div></header>
      <section className="mx-auto grid min-h-[calc(100vh-64px)] max-w-[1200px] grid-cols-1 items-center gap-12 px-6 py-20 lg:grid-cols-2" id="top">
        <div className="space-y-8"><p className="inline-flex rounded-full bg-violet-500/10 px-4 py-1.5 text-xs font-bold text-violet-500">프론트엔드 개발자</p><h1 className="text-5xl font-black leading-tight sm:text-6xl">안녕하세요, <span className="text-violet-500">조다솜</span>입니다.<br />더 나은 사용자 경험을 만듭니다.</h1><p className="max-w-xl text-lg leading-8 text-slate-500">React와 TypeScript로 확장성 있는 웹 애플리케이션을 개발합니다.</p><a className="inline-flex rounded-3xl bg-violet-500 px-8 py-4 font-bold text-white" href="#projects">작업물 보기</a></div>
        <div className="hidden rounded-[40px] border-8 border-white bg-violet-50 p-8 shadow-2xl lg:block"><div className="h-80 rounded-3xl bg-white/80" /></div>
      </section>
    </main>
  );
}

export default PortfolioFullSpecExistingSingleA1;
