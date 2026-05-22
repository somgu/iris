export function AboutPage() {
  return <section className="mx-auto min-h-[calc(100vh-64px)] max-w-[1200px] px-6 py-20"><h1 className="text-4xl font-black">About</h1><article className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-6 leading-8 text-slate-600">사용자 맥락과 팀의 목표를 함께 고려해 협업 가능한 UI를 만듭니다.</article><div className="mt-6 grid gap-4 md:grid-cols-3">{["사용자 중심", "협업", "품질"].map((value) => <div className="rounded-2xl border border-violet-100 bg-white p-5" key={value}>{value}</div>)}</div></section>;
}
