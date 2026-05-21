export type PageId = "home" | "projects" | "about" | "contact";

export type NavigationItem = {
  id: PageId;
  label: string;
};

export type SocialLink = {
  label: string;
  href: string;
  text: string;
};

export type PortfolioData = {
  name: string;
  role: string;
  headline: string;
  description: string;
  navigation: NavigationItem[];
  skills: string[];
  socialLinks: SocialLink[];
  projects: string[];
};

export const portfolioData: PortfolioData = {
  name: "조다솜",
  role: "프론트엔드 개발자",
  headline: "더 나은 사용자 경험을 만듭니다.",
  description:
    "React와 TypeScript를 활용해 확장성 있는 웹 애플리케이션을 개발합니다. 단순한 코딩을 넘어 사용자의 관점에서 고민하고 문제를 해결하는 것을 즐깁니다.",
  navigation: [
    { id: "projects", label: "프로젝트" },
    { id: "about", label: "자기소개" },
    { id: "contact", label: "연락처" },
  ],
  skills: ["UI/UX 디자인", "성능 최적화", "반응형 웹"],
  socialLinks: [
    { label: "GitHub", href: "https://github.com", text: "GH" },
    { label: "LinkedIn", href: "https://linkedin.com", text: "in" },
    { label: "Email", href: "mailto:hello@example.com", text: "@" },
  ],
  projects: ["Portfolio Hero", "Analytics Dashboard", "Component System"],
};
