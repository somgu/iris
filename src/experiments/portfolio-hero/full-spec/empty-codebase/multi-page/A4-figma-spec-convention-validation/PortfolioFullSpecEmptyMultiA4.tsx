import { useState } from "react";
import { experience, nav, type Page, projects, skills } from "./data/content";
import { AboutPage, ExperiencePage, ProjectsPage, SkillsPage } from "./pages/ContentPages";
import { LandingPage } from "./pages/LandingPage";
import { Frame } from "./ui/Frame";

export function PortfolioFullSpecEmptyMultiA4() {
  const [page, setPage] = useState<Page>("landing");
  return <Frame activePage={page} nav={nav} onNavigate={setPage}>{page === "landing" && <LandingPage onNavigate={setPage} />}{page === "about" && <AboutPage />}{page === "projects" && <ProjectsPage projects={projects} />}{page === "experience" && <ExperiencePage items={experience} />}{page === "skills" && <SkillsPage categories={skills} />}</Frame>;
}

export default PortfolioFullSpecEmptyMultiA4;
