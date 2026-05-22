export function Hero() {
  return (
    <section className="mx-auto grid min-h-[calc(100vh-64px)] max-w-[1200px] grid-cols-1 items-center gap-12 px-6 py-20 lg:grid-cols-2" id="landing">
      <div className="space-y-8">
        <p className="inline-flex rounded-full bg-violet-500/10 px-4 py-1.5 text-xs font-bold text-violet-500">프론트엔드 개발자</p>
        <h1 className="max-w-2xl text-5xl font-black leading-tight sm:text-6xl">안녕하세요, <span className="text-violet-500">조다솜</span>입니다.<br />사용자 경험을 코드로 설계합니다.</h1>
        <p className="max-w-xl text-lg leading-8 text-slate-500">자기소개, 프로젝트, 경력, 기술 스택을 통해 문제 해결 방식과 협업 방식을 보여줍니다.</p>
        <div className="flex flex-wrap gap-3">
          <a className="rounded-3xl bg-violet-500 px-8 py-4 font-bold text-white" href="#projects">프로젝트 보기</a>
          <a className="rounded-3xl border border-violet-200 px-8 py-4 font-bold text-violet-600" href="#resume">이력서 보기</a>
          <a className="rounded-3xl border border-slate-200 px-8 py-4 font-bold text-slate-700" href="mailto:hello@example.com">연락하기</a>
        </div>
      </div>
      <div className="hidden rounded-[40px] border-8 border-white bg-violet-50 p-8 shadow-2xl lg:block"><div className="h-80 rounded-3xl bg-white/80" /></div>
    </section>
  );
}
