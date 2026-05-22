export type Project = { id: string; title: string; description: string; techStack: string[]; image: string; demoUrl: string; repoUrl: string };
export type Experience = { company: string; role: string; period: string; description: string; techStack: string[] };
export type SectionId = "landing" | "about" | "projects" | "experience" | "skills";
export type PortfolioContent = {
  nav: { id: SectionId; label: string }[];
  projects: Project[];
  experience: Experience[];
  skillCategories: { title: string; items: string[] }[];
  values: { title: string; description: string; progress: number }[];
};

export const content: PortfolioContent = {
  nav: [
    { id: "landing", label: "Landing" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
  ],
  values: [
    { title: "사용자 중심", description: "방문자가 10초 안에 정체성을 이해하도록 설계합니다.", progress: 92 },
    { title: "협업", description: "문제와 제약을 명확히 공유하는 커뮤니케이션을 지향합니다.", progress: 88 },
    { title: "품질", description: "접근성, 성능, 유지보수성을 구현 기준으로 둡니다.", progress: 90 },
  ],
  projects: [
    { id: "portfolio", title: "Portfolio Website", description: "개인 브랜딩과 프로젝트 탐색 경험", techStack: ["React", "TypeScript", "Tailwind"], image: "", demoUrl: "https://example.com", repoUrl: "https://github.com" },
    { id: "dashboard", title: "Product Dashboard", description: "운영 데이터를 한눈에 보는 대시보드", techStack: ["React Query", "Charts", "A11y"], image: "", demoUrl: "https://example.com", repoUrl: "https://github.com" },
  ],
  experience: [
    { company: "Studio Iris", role: "Frontend Developer", period: "2023 - Present", description: "React 제품 UI와 디자인 시스템 개발", techStack: ["React", "TypeScript"] },
    { company: "Design Lab", role: "UI Engineer", period: "2021 - 2023", description: "접근성, 성능, 컴포넌트 품질 개선", techStack: ["Tailwind", "Testing"] },
  ],
  skillCategories: [
    { title: "프론트엔드", items: ["React", "Router", "Query"] },
    { title: "언어", items: ["TypeScript", "JavaScript"] },
    { title: "도구", items: ["Vite", "Git", "Figma"] },
    { title: "QA/환경", items: ["A11y", "ESLint", "Playwright"] },
  ],
};
