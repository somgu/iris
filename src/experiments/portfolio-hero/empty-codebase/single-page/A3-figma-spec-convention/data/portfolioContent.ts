export type SocialLink = {
  label: string;
  href: string;
  icon: string;
};

export type PortfolioContent = {
  developerName: string;
  role: string;
  headlinePrefix: string;
  headlineSuffix: string;
  description: string;
  primaryCta: string;
  navigation: string[];
  skills: string[];
  socialLinks: SocialLink[];
};

export const portfolioContent: PortfolioContent = {
  developerName: "조다솜",
  role: "프론트엔드 개발자",
  headlinePrefix: "안녕하세요,",
  headlineSuffix: "입니다. 더 나은 사용자 경험을 만듭니다.",
  description:
    "React와 TypeScript를 활용해 확장성 있는 웹 애플리케이션을 개발합니다. 단순한 코딩을 넘어 사용자의 관점에서 고민하고 문제를 해결하는 것을 즐깁니다.",
  primaryCta: "프로젝트 보기",
  navigation: ["프로젝트", "자기소개", "연락처"],
  skills: ["UI/UX 디자인", "성능 최적화", "반응형 웹"],
  socialLinks: [
    { label: "GitHub", href: "https://github.com", icon: "⌘" },
    { label: "Portfolio", href: "https://example.com", icon: "▣" },
    { label: "Email", href: "mailto:hello@example.com", icon: "✉" },
  ],
};
