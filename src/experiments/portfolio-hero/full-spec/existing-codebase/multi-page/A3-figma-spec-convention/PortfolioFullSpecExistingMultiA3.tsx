import { useState } from "react";
import { AppFrame } from "./components/AppFrame";
import { categories, nav, type Page, projects } from "./data/content";
import { AboutPage, ExperiencePage, LandingPage, ProjectsPage, SkillsPage } from "./pages/Pages";

export function PortfolioFullSpecExistingMultiA3() {
  const [page, setPage] = useState<Page>("landing");
  return <AppFrame activePage={page} nav={nav} onNavigate={setPage}>{page === "landing" && <LandingPage onNavigate={setPage} />}{page === "about" && <AboutPage />}{page === "projects" && <ProjectsPage projects={projects} />}{page === "experience" && <ExperiencePage />}{page === "skills" && <SkillsPage categories={categories} />}</AppFrame>;
}

export default PortfolioFullSpecExistingMultiA3;
