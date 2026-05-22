import type { Page } from "../data/content";

export function LandingPage({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return <section className="mx-auto grid min-h-[calc(100vh-64px)] max-w-[1200px] grid-cols-1 items-center gap-12 px-6 py-20 lg:grid-cols-2"><div className="space-y-8"><p className="inline-flex rounded-full bg-violet-500/10 px-4 py-1.5 text-xs font-bold text-violet-500">프론트엔드 개발자</p><h1 className="text-5xl font-black leading-tight sm:text-6xl">안녕하세요, <span className="text-violet-500">조다솜</span>입니다.<br />사용자 경험을 코드로 설계합니다.</h1><p className="max-w-xl text-lg leading-8 text-slate-500">프로젝트, 경력, 기술 스택을 통해 문제 해결 방식을 보여줍니다.</p><button className="rounded-3xl bg-violet-500 px-8 py-4 font-bold text-white" onClick={() => onNavigate("projects")} type="button">프로젝트 보기</button></div><div className="hidden rounded-[40px] border-8 border-white bg-violet-50 p-8 shadow-2xl lg:block"><div className="h-80 rounded-3xl bg-white/80" /></div></section>;
}
