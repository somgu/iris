import type { PortfolioContent } from "../data/content";

export function Header({ nav }: { nav: PortfolioContent["nav"] }) {
  return (
    <header className="sticky top-0 z-30 border-b border-violet-100 bg-white/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
        <a className="font-bold" href="#landing">조다솜</a>
        <div className="hidden gap-6 text-sm font-semibold text-slate-600 md:flex">{nav.map((item) => <a href={`#${item.id}`} key={item.id}>{item.label}</a>)}</div>
      </nav>
    </header>
  );
}

export function About({ values }: { values: PortfolioContent["values"] }) {
  return <section className="mx-auto max-w-[1200px] px-6 py-20" id="about"><h2 className="text-4xl font-black">About</h2><p className="mt-4 max-w-3xl leading-8 text-slate-500">제품의 목적, 사용자의 맥락, 팀의 제약을 함께 고려해 프론트엔드 경험을 만듭니다.</p><div className="mt-8 grid gap-4 md:grid-cols-3">{values.map((value) => <article className="rounded-2xl border border-slate-200 bg-white p-5" key={value.title}><h3 className="font-bold">{value.title}</h3><p className="mt-3 text-sm text-slate-500">{value.description}</p></article>)}</div></section>;
}

export function Projects({ projects }: { projects: PortfolioContent["projects"] }) {
  return <section className="mx-auto max-w-[1200px] px-6 py-20" id="projects"><h2 className="text-4xl font-black">Projects</h2><div className="mt-8 grid gap-6 md:grid-cols-2">{projects.map((project) => <article className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg" key={project.id}><div className="h-40 rounded-2xl bg-slate-100" /><h3 className="mt-5 text-2xl font-bold">{project.title}</h3><p className="mt-3 text-slate-500">{project.description}</p><div className="mt-4 flex flex-wrap gap-2">{project.techStack.map((tag) => <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-600" key={tag}>{tag}</span>)}</div><div className="mt-5 flex gap-3"><a className="font-bold text-violet-600" href={project.demoUrl} rel="noopener noreferrer" target="_blank">라이브 데모</a><a className="font-bold text-slate-600" href={project.repoUrl} rel="noopener noreferrer" target="_blank">코드 보기</a></div></article>)}</div></section>;
}

export function Experience({ items }: { items: PortfolioContent["experience"] }) {
  return <section className="mx-auto max-w-[1200px] px-6 py-20" id="experience"><h2 className="text-4xl font-black">Experience</h2><ol className="mt-8 space-y-6">{items.map((item) => <li className="border-l-4 border-violet-300 pl-6" key={item.company}><h3 className="text-xl font-bold">{item.company}</h3><p className="text-sm text-violet-600">{item.role} · {item.period}</p><p className="mt-2 text-slate-500">{item.description}</p></li>)}</ol></section>;
}

export function Skills({ categories }: { categories: PortfolioContent["skillCategories"] }) {
  return <section className="mx-auto max-w-[1200px] px-6 py-20" id="skills"><h2 className="text-4xl font-black">Skills</h2><div className="mt-8 grid gap-4 md:grid-cols-4">{categories.map((category) => <article className="rounded-2xl border border-slate-200 bg-white p-5" key={category.title}><h3 className="font-bold">{category.title}</h3><div className="mt-3 flex flex-wrap gap-2">{category.items.map((item) => <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600" key={item}>{item}</span>)}</div></article>)}</div></section>;
}
