export type Page = "landing" | "about" | "projects" | "experience" | "skills";
export type Project = { id: string; title: string; description: string; techStack: string[]; image: string; demoUrl: string; repoUrl: string };
export const nav: { id: Page; label: string }[] = [{ id: "landing", label: "Landing" }, { id: "about", label: "About" }, { id: "projects", label: "Projects" }, { id: "experience", label: "Experience" }, { id: "skills", label: "Skills" }];
export const projects: Project[] = [{ id: "portfolio", title: "Portfolio Website", description: "개인 브랜딩 포트폴리오", techStack: ["React", "TypeScript"], image: "", demoUrl: "https://example.com", repoUrl: "https://github.com" }];
export const categories = ["프론트엔드", "언어", "도구", "QA/환경"] as const;
