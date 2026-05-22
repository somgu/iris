import { useState } from "react";

type Page = "landing" | "projects" | "about" | "contact";

export function PortfolioFullSpecEmptyMultiA1() {
  const [page, setPage] = useState<Page>("landing");

  return (
    <main className="min-h-screen bg-[#fdfcff] text-slate-950">
      <header className="sticky top-0 z-20 border-b border-violet-100 bg-white/75 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
          <button className="font-bold" onClick={() => setPage("landing")} type="button">조다솜</button>
          <nav className="hidden gap-8 text-sm font-semibold text-slate-600 md:flex">
            <button onClick={() => setPage("projects")} type="button">프로젝트</button>
            <button onClick={() => setPage("about")} type="button">자기소개</button>
            <button onClick={() => setPage("contact")} type="button">연락처</button>
          </nav>
        </div>
      </header>
      {page === "landing" ? (
        <section className="mx-auto grid min-h-[calc(100vh-64px)] max-w-[1200px] grid-cols-1 items-center gap-12 px-6 py-20 lg:grid-cols-2">
          <div className="space-y-8"><p className="inline-flex rounded-full bg-violet-500/10 px-4 py-1.5 text-xs font-bold text-violet-500">프론트엔드 개발자</p><h1 className="text-5xl font-black leading-tight sm:text-6xl">안녕하세요, <span className="text-violet-500">조다솜</span>입니다.<br />더 나은 사용자 경험을 만듭니다.</h1><button className="rounded-3xl bg-violet-500 px-8 py-4 font-bold text-white" onClick={() => setPage("projects")} type="button">작업물 보기</button></div>
          <div className="hidden rounded-[40px] border-8 border-white bg-violet-50 p-8 shadow-2xl lg:block"><div className="h-80 rounded-3xl bg-white/80" /></div>
        </section>
      ) : (
        <section className="mx-auto min-h-[calc(100vh-64px)] max-w-[1200px] px-6 py-20"><h1 className="text-5xl font-black">{page}</h1></section>
      )}
    </main>
  );
}

export default PortfolioFullSpecEmptyMultiA1;
