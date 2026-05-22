import { useState } from "react";
import { AppShell } from "./components/AppShell";
import { experience, type Page, projects, skills } from "./data/content";
import { AboutPage, ExperiencePage, ProjectsPage, SkillsPage } from "./pages/ContentPages";
import { LandingPage } from "./pages/LandingPage";

export function PortfolioFullSpecEmptyMultiA3() {
  const [page, setPage] = useState<Page>("landing");
  return <AppShell activePage={page} onNavigate={setPage}>{page === "landing" && <LandingPage onNavigate={setPage} />}{page === "about" && <AboutPage />}{page === "projects" && <ProjectsPage projects={projects} />}{page === "experience" && <ExperiencePage items={experience} />}{page === "skills" && <SkillsPage categories={skills} />}</AppShell>;
}

export default PortfolioFullSpecEmptyMultiA3;
