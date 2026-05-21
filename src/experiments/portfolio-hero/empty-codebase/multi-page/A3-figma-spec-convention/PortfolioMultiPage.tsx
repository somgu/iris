import { useState } from "react";
import { AppShell } from "./components/AppShell";
import { portfolioData, type PageId } from "./data/portfolioData";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { ProjectsPage } from "./pages/ProjectsPage";

export function PortfolioMultiPageA3() {
  const [page, setPage] = useState<PageId>("home");

  return (
    <AppShell activePage={page} name={portfolioData.name} navigation={portfolioData.navigation} onNavigate={setPage}>
      {page === "home" && <HomePage data={portfolioData} onNavigate={setPage} />}
      {page === "projects" && <ProjectsPage projects={portfolioData.projects} />}
      {page === "about" && <AboutPage />}
      {page === "contact" && <ContactPage />}
    </AppShell>
  );
}

export default PortfolioMultiPageA3;
