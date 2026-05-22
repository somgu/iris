import { useState } from "react";
import { AboutPage, ExperiencePage, LandingPage, ProjectsPage, SkillsPage } from "./pages/Pages";

type Page = "landing" | "about" | "projects" | "experience" | "skills";

export function PortfolioFullSpecExistingMultiA2() {
  const [page, setPage] = useState<Page>("landing");
  return <main className="min-h-screen bg-[#fdfcff] text-slate-950"><header className="sticky top-0 z-30 border-b border-violet-100 bg-white/80 backdrop-blur"><nav className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6"><button className="font-bold" onClick={() => setPage("landing")} type="button">조다솜</button><div className="hidden gap-6 text-sm font-semibold text-slate-600 md:flex">{(["about", "projects", "experience", "skills"] as const).map((item) => <button key={item} onClick={() => setPage(item)} type="button">{item}</button>)}</div></nav></header>{page === "landing" && <LandingPage onProjects={() => setPage("projects")} />}{page === "about" && <AboutPage />}{page === "projects" && <ProjectsPage />}{page === "experience" && <ExperiencePage />}{page === "skills" && <SkillsPage />}</main>;
}

export default PortfolioFullSpecExistingMultiA2;
