import { useState } from "react";
import { portfolioContent, type PageId } from "./data/content";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { ResumePage } from "./pages/ResumePage";
import { PageShell } from "./ui/PageShell";

export function PortfolioMultiPageA4() {
  const [page, setPage] = useState<PageId>("home");

  return (
    <PageShell activePage={page} name={portfolioContent.name} nav={portfolioContent.nav} onNavigate={setPage}>
      {page === "home" && <HomePage content={portfolioContent} onNavigate={setPage} />}
      {page === "projects" && <ProjectsPage projects={portfolioContent.projects} />}
      {page === "about" && <AboutPage />}
      {page === "contact" && <ContactPage />}
      {page === "resume" && <ResumePage />}
    </PageShell>
  );
}

export default PortfolioMultiPageA4;
