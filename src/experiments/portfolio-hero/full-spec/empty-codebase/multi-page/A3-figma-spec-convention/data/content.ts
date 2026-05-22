export type Page = "landing" | "about" | "projects" | "experience" | "skills";
export type Project = { id: string; title: string; description: string; techStack: string[]; image: string; demoUrl: string; repoUrl: string };
export type Experience = { company: string; role: string; period: string; description: string; techStack: string[] };
export const nav: { id: Page; label: string }[] = [
  { id: "landing", label: "Landing" }, { id: "about", label: "About" }, { id: "projects", label: "Projects" }, { id: "experience", label: "Experience" }, { id: "skills", label: "Skills" },
];
export const projects: Project[] = [
  { id: "portfolio", title: "Portfolio Website", description: "개인 브랜딩과 프로젝트 탐색 경험", techStack: ["React", "TypeScript"], image: "", demoUrl: "https://example.com", repoUrl: "https://github.com" },
];
export const experience: Experience[] = [
  { company: "Studio Iris", role: "Frontend Developer", period: "2023 - Present", description: "React 제품 UI 개발", techStack: ["React", "TypeScript"] },
];
export const skills = [
  { title: "프론트엔드", items: ["React", "Router"] }, { title: "언어", items: ["TypeScript"] }, { title: "도구", items: ["Vite", "Figma"] }, { title: "QA/환경", items: ["A11y", "ESLint"] },
];
