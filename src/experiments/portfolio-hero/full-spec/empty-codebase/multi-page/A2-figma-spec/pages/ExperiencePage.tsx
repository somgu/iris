export function ExperiencePage() {
  return <section className="mx-auto min-h-[calc(100vh-64px)] max-w-[1200px] px-6 py-20"><h1 className="text-4xl font-black">Experience</h1><ol className="mt-8 space-y-6">{["Studio Iris", "Design Lab"].map((company) => <li className="border-l-4 border-violet-300 pl-6" key={company}><h2 className="font-bold">{company}</h2><p className="text-slate-500">Frontend Developer · React, TypeScript</p></li>)}</ol></section>;
}
