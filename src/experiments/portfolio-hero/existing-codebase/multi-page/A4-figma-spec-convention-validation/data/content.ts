export type PageId = "home" | "projects" | "about" | "contact" | "resume";

export type NavItem = {
  id: Exclude<PageId, "home">;
  label: string;
};

export type SocialLink = {
  label: string;
  href: string;
  text: string;
};

export type Skill = {
  label: string;
  marker: string;
};

export type Project = {
  title: string;
  summary: string;
};

export type PortfolioContent = {
  locale: "ko-KR";
  name: string;
  role: string;
  headline: string;
  description: string;
  primaryCta: string;
  navItems: readonly NavItem[];
  socialLinks: readonly SocialLink[];
  skills: readonly Skill[];
  projects: readonly Project[];
};

export const portfolioContent: PortfolioContent = {
  locale: "ko-KR",
  name: "조다솜",
  role: "프론트엔드 개발자",
  headline: "더 나은 사용자 경험을 만듭니다.",
  description:
    "React와 TypeScript를 활용해 확장성 있는 웹 애플리케이션을 개발합니다. 단순한 코딩을 넘어 사용자의 관점에서 고민하고 문제를 해결하는 것을 즐깁니다.",
  primaryCta: "프로젝트 보기",
  navItems: [
    { id: "projects", label: "프로젝트" },
    { id: "about", label: "자기소개" },
    { id: "contact", label: "연락처" },
    { id: "resume", label: "이력서 보기" },
  ],
  socialLinks: [
    // TODO(portfolio): 실제 GitHub URL로 교체한다.
    { label: "GitHub", href: "https://github.com", text: "GH" },
    // TODO(portfolio): 실제 LinkedIn 또는 기술 블로그 URL로 교체한다.
    { label: "LinkedIn", href: "https://linkedin.com", text: "in" },
    { label: "Email", href: "mailto:hello@example.com", text: "@" },
  ],
  skills: [
    { label: "UI/UX 디자인", marker: "*" },
    { label: "성능 최적화", marker: "!" },
    { label: "반응형 웹", marker: "<>" },
  ],
  projects: [
    { title: "Portfolio Hero", summary: "개발자 정체성과 프로젝트 탐색을 연결한 첫 화면입니다." },
    { title: "Operations Dashboard", summary: "반복 업무를 위한 밀도 높은 React 대시보드입니다." },
    { title: "Component Kit", summary: "Tailwind 기반 재사용 UI 컴포넌트 모음입니다." },
  ],
};
