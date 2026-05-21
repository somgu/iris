import { useState } from "react";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { ProjectsPage } from "./pages/ProjectsPage";

type Page = "home" | "projects" | "about" | "contact";

export function PortfolioExistingMultiA2() {
  const [page, setPage] = useState<Page>("home");

  return (
    <main className="min-h-screen bg-[#fdfcff] text-slate-950">
      <header className="sticky top-0 z-30 border-b border-violet-100 bg-white/75 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
          <button className="flex items-center gap-2 font-bold" onClick={() => setPage("home")} type="button">
            <span className="grid size-9 place-items-center rounded-2xl bg-violet-500 text-white">*</span>
            조다솜
          </button>
          <nav className="hidden items-center gap-10 text-sm font-semibold text-slate-600 md:flex">
            <button onClick={() => setPage("projects")} type="button">프로젝트</button>
            <button onClick={() => setPage("about")} type="button">자기소개</button>
            <button onClick={() => setPage("contact")} type="button">연락처</button>
          </nav>
        </div>
      </header>
      {page === "home" && <HomePage onOpenProjects={() => setPage("projects")} />}
      {page === "projects" && <ProjectsPage />}
      {page === "about" && <AboutPage />}
      {page === "contact" && <ContactPage />}
    </main>
  );
}

export default PortfolioExistingMultiA2;
