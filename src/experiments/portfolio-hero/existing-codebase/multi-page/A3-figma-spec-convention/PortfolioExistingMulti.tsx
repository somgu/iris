import { useState } from "react";
import { AppFrame } from "./components/AppFrame";
import { portfolioContent, type PageId } from "./data/portfolioContent";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { ProjectsPage } from "./pages/ProjectsPage";

export function PortfolioExistingMultiA3() {
  const [page, setPage] = useState<PageId>("home");

  return (
    <AppFrame activePage={page} name={portfolioContent.name} navItems={portfolioContent.navItems} onNavigate={setPage}>
      {page === "home" && <HomePage content={portfolioContent} onNavigate={setPage} />}
      {page === "projects" && <ProjectsPage projects={portfolioContent.projects} />}
      {page === "about" && <AboutPage />}
      {page === "contact" && <ContactPage />}
    </AppFrame>
  );
}

export default PortfolioExistingMultiA3;
