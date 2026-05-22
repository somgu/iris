import type { PortfolioContent, Project } from "../data/content";
import { ExternalLink } from "../ui/ExternalLink";
import { LinkButton } from "../ui/Button";

function ImagePlaceholder({ title }: { title: string }) {
  return <div aria-label={`${title} 이미지 placeholder`} className="grid h-40 place-items-center rounded-2xl bg-slate-100 text-sm font-bold text-slate-400">이미지 준비 중</div>;
}

export function Header({ nav }: { nav: PortfolioContent["nav"] }) {
  return <header className="sticky top-0 z-30 border-b border-violet-100 bg-white/80 backdrop-blur"><nav aria-label="주요 섹션" className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6"><a className="font-bold focus:outline-none focus:ring-2 focus:ring-violet-500" href="#landing">조다솜</a><div className="hidden gap-6 text-sm font-semibold text-slate-600 md:flex">{nav.map((item) => <a className="focus:outline-none focus:ring-2 focus:ring-violet-500" href={`#${item.id}`} key={item.id}>{item.label}</a>)}</div></nav></header>;
}

export function Hero() {
  return <section aria-labelledby="hero-title" className="mx-auto grid min-h-[calc(100vh-64px)] max-w-[1200px] grid-cols-1 items-center gap-12 px-6 py-20 lg:grid-cols-2" id="landing"><div className="space-y-8"><p className="inline-flex rounded-full bg-violet-500/10 px-4 py-1.5 text-xs font-bold text-violet-500">프론트엔드 개발자</p><h1 className="max-w-2xl text-5xl font-black leading-tight sm:text-6xl" id="hero-title">안녕하세요, <span className="text-violet-500">조다솜</span>입니다.<br />사용자 경험을 코드로 설계합니다.</h1><p className="max-w-xl text-lg leading-8 text-slate-500">자기소개, 프로젝트, 경력, 기술 스택을 통해 문제 해결 방식과 협업 방식을 보여줍니다.</p><div className="flex flex-wrap gap-3"><LinkButton href="#projects">프로젝트 보기</LinkButton><LinkButton href="#resume" variant="secondary">이력서 보기</LinkButton><LinkButton href="mailto:hello@example.com" variant="ghost">연락하기</LinkButton></div></div><div aria-hidden="true" className="hidden rounded-[40px] border-8 border-white bg-violet-50 p-8 shadow-2xl lg:block"><div className="h-80 rounded-3xl bg-white/80" /></div></section>;
}

export function About({ values }: { values: PortfolioContent["values"] }) {
  return <section aria-labelledby="about-title" className="mx-auto max-w-[1200px] px-6 py-20" id="about"><h2 className="text-4xl font-black" id="about-title">About</h2><p className="mt-4 max-w-3xl leading-8 text-slate-500">제품의 목적, 사용자의 맥락, 팀의 제약을 함께 고려해 프론트엔드 경험을 만듭니다.</p><div className="mt-8 grid gap-4 md:grid-cols-3">{values.map((value) => <article className="rounded-2xl border border-slate-200 bg-white p-5" key={value.title}><h3 className="font-bold">{value.title}</h3><p className="mt-3 text-sm text-slate-500">{value.description}</p><div className="mt-4 h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full bg-violet-500" style={{ width: `${value.progress}%` }} /></div></article>)}</div></section>;
}

function ProjectCard({ project }: { project: Project }) {
  return <article className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg"><ImagePlaceholder title={project.title} /><h3 className="mt-5 text-2xl font-bold">{project.title}</h3><p className="mt-3 text-slate-500">{project.description}</p><div className="mt-4 flex flex-wrap gap-2">{project.techStack.map((tag) => <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-600" key={tag}>{tag}</span>)}</div><div className="mt-5 flex gap-3"><ExternalLink className="font-bold text-violet-600" href={project.demoUrl}>라이브 데모</ExternalLink><ExternalLink className="font-bold text-slate-600" href={project.repoUrl}>코드 보기</ExternalLink></div></article>;
}

export function Projects({ projects }: { projects: PortfolioContent["projects"] }) {
  return <section aria-labelledby="projects-title" className="mx-auto max-w-[1200px] px-6 py-20" id="projects"><h2 className="text-4xl font-black" id="projects-title">Projects</h2>{projects.length === 0 ? <p className="mt-6 text-slate-500">등록된 프로젝트가 없습니다.</p> : <div className="mt-8 grid gap-6 md:grid-cols-2">{projects.map((project) => <ProjectCard key={project.id} project={project} />)}</div>}</section>;
}

export function Experience({ items }: { items: PortfolioContent["experience"] }) {
  return <section aria-labelledby="experience-title" className="mx-auto max-w-[1200px] px-6 py-20" id="experience"><h2 className="text-4xl font-black" id="experience-title">Experience</h2><ol className="mt-8 space-y-6">{items.map((item) => <li className="border-l-4 border-violet-300 pl-6" key={item.company}><h3 className="text-xl font-bold">{item.company}</h3><p className="text-sm text-violet-600">{item.role} · {item.period}</p><p className="mt-2 text-slate-500">{item.description}</p></li>)}</ol></section>;
}

export function Skills({ categories }: { categories: PortfolioContent["skillCategories"] }) {
  return <section aria-labelledby="skills-title" className="mx-auto max-w-[1200px] px-6 py-20" id="skills"><h2 className="text-4xl font-black" id="skills-title">Skills</h2><div className="mt-8 grid gap-4 md:grid-cols-4">{categories.map((category) => <article className="rounded-2xl border border-slate-200 bg-white p-5" key={category.title}><h3 className="font-bold">{category.title}</h3><div className="mt-3 flex flex-wrap gap-2">{category.items.map((item) => <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600" key={item}>{item}</span>)}</div></article>)}</div><div className="mt-10 rounded-2xl bg-violet-50 p-5 text-violet-700">수상/성과: 접근성 개선, 성능 최적화, 디자인 시스템 기여</div></section>;
}
