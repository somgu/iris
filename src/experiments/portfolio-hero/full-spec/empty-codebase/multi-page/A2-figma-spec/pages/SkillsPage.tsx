export function SkillsPage() {
  return <section className="mx-auto min-h-[calc(100vh-64px)] max-w-[1200px] px-6 py-20"><h1 className="text-4xl font-black">Skills</h1><div className="mt-8 grid gap-4 md:grid-cols-4">{["프론트엔드", "언어", "도구", "QA/환경"].map((category) => <article className="rounded-2xl border border-slate-200 bg-white p-5" key={category}><h2 className="font-bold">{category}</h2><p className="mt-3 text-sm text-slate-500">태그 기반 기술</p></article>)}</div></section>;
}
