import { useState } from "react";
import { categories, nav, type Page, projects } from "./data/content";
import { AboutPage, ExperiencePage, LandingPage, ProjectsPage, SkillsPage } from "./pages/Pages";
import { AppFrame } from "./ui/AppFrame";

export function PortfolioFullSpecExistingMultiA4() {
  const [page, setPage] = useState<Page>("landing");
  return <AppFrame activePage={page} nav={nav} onNavigate={setPage}>{page === "landing" && <LandingPage onNavigate={setPage} />}{page === "about" && <AboutPage />}{page === "projects" && <ProjectsPage projects={projects} />}{page === "experience" && <ExperiencePage />}{page === "skills" && <SkillsPage categories={categories} />}</AppFrame>;
}

export default PortfolioFullSpecExistingMultiA4;
