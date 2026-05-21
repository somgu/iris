import { useState } from "react";
import { portfolioContent, type PageId } from "./data/content";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { ResumePage } from "./pages/ResumePage";
import { PageFrame } from "./ui/PageFrame";

export function PortfolioExistingMultiA4() {
  const [page, setPage] = useState<PageId>("home");

  return (
    <PageFrame activePage={page} name={portfolioContent.name} navItems={portfolioContent.navItems} onNavigate={setPage}>
      {page === "home" && <HomePage content={portfolioContent} onNavigate={setPage} />}
      {page === "projects" && <ProjectsPage projects={portfolioContent.projects} />}
      {page === "about" && <AboutPage />}
      {page === "contact" && <ContactPage />}
      {page === "resume" && <ResumePage />}
    </PageFrame>
  );
}

export default PortfolioExistingMultiA4;
