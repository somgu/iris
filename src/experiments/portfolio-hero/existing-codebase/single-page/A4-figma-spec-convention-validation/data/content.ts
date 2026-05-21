export type AnchorId = "top" | "projects" | "about" | "contact" | "resume";

export type NavItem = {
  label: string;
  targetId: AnchorId;
};

export type SocialLink = {
  label: string;
  href: string;
  text: string;
};

export type SkillTag = {
  label: string;
  marker: string;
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
  skills: readonly SkillTag[];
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
    { label: "프로젝트", targetId: "projects" },
    { label: "자기소개", targetId: "about" },
    { label: "연락처", targetId: "contact" },
    { label: "이력서 보기", targetId: "resume" },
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
};
