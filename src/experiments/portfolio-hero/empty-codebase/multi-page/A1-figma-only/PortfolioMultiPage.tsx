import { useState } from "react";

type Page = "home" | "projects" | "about" | "contact";

export function PortfolioMultiPageA1() {
  const [page, setPage] = useState<Page>("home");

  return (
    <main className="min-h-screen bg-[#fdfcff] text-[#0f172a]">
      <header className="sticky top-0 z-20 border-b border-[#f3e8ff] bg-white/70 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
          <button className="flex items-center gap-2" onClick={() => setPage("home")} type="button">
            <span className="grid size-9 place-items-center rounded-2xl bg-[#8b5cf6] text-white shadow-lg shadow-violet-500/20">*</span>
            <span className="text-xl font-bold">조다솜</span>
          </button>
          <nav className="hidden items-center gap-10 text-sm font-semibold text-slate-600 md:flex">
            <button onClick={() => setPage("projects")} type="button">프로젝트</button>
            <button onClick={() => setPage("about")} type="button">자기소개</button>
            <button onClick={() => setPage("contact")} type="button">연락처</button>
            <button className="rounded-2xl bg-[#8b5cf6] px-5 py-2.5 text-white shadow-lg shadow-violet-500/20" type="button">
              이력서 보기
            </button>
          </nav>
        </div>
      </header>

      {page === "home" ? (
        <section className="mx-auto grid min-h-[836px] max-w-[1200px] grid-cols-1 items-center gap-16 px-6 py-24 lg:grid-cols-2">
          <div className="flex flex-col items-start gap-8">
            <div className="space-y-6">
              <p className="inline-flex rounded-full bg-violet-500/10 px-4 py-1.5 text-xs font-bold text-[#8b5cf6]">프론트엔드 개발자</p>
              <h1 className="max-w-[620px] text-[52px] font-black leading-[1.02] sm:text-[60px]">
                안녕하세요, <span className="text-[#8b5cf6]">조다솜</span>입니다.
                <br />더 나은 사용자 경험을 만듭니다.
              </h1>
              <p className="max-w-[512px] text-xl font-medium leading-7 text-slate-500">
                React와 TypeScript를 활용해 확장성 있는 웹 애플리케이션을 개발합니다. 단순한 코딩을 넘어 사용자의 관점에서 고민하고 문제를 해결하는 것을 즐깁니다.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button className="rounded-3xl bg-[#8b5cf6] px-8 py-4 font-bold text-white shadow-2xl shadow-violet-500/25" onClick={() => setPage("projects")} type="button">
                작업물 보기 -&gt;
              </button>
              <span className="grid size-11 place-items-center rounded-full border border-[#f3e8ff] bg-white">[]</span>
              <span className="grid size-11 place-items-center rounded-full border border-[#f3e8ff] bg-white">in</span>
              <span className="grid size-11 place-items-center rounded-full border border-[#f3e8ff] bg-white">@</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {["UI/UX 디자인", "성능 최적화", "반응형 웹"].map((tag) => (
                <span className="rounded-2xl border border-[#f3e8ff] bg-white px-4 py-2 text-sm font-bold text-slate-600 shadow-xl shadow-violet-500/10" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="relative hidden min-h-[520px] justify-end lg:flex">
            <div className="absolute right-0 top-12 size-32 rounded-full border-[12px] border-violet-500/10" />
            <div className="relative aspect-[4/5] w-full max-w-[450px] overflow-hidden rounded-[40px] border-8 border-white bg-[#f5f3ff] shadow-2xl">
              <div className="absolute bottom-8 left-8 right-[-74px] h-[206px] rounded-3xl border border-white/40 bg-white/80 backdrop-blur-xl" />
            </div>
          </div>
        </section>
      ) : (
        <section className="mx-auto min-h-[836px] max-w-[1200px] px-6 py-24">
          <p className="text-sm font-bold text-violet-500">조다솜 Portfolio</p>
          <h1 className="mt-4 text-5xl font-black">{page}</h1>
        </section>
      )}
    </main>
  );
}

export default PortfolioMultiPageA1;
