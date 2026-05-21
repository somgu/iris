export type AnchorId = "projects" | "about" | "contact" | "resume";

export type NavItem = {
  label: string;
  targetId: AnchorId;
};

export type SocialItem = {
  label: string;
  href: string;
  symbol: string;
};

export type SkillItem = {
  label: string;
  symbol: string;
};

export type PortfolioCopy = {
  locale: "ko-KR";
  name: string;
  role: string;
  headline: {
    beforeName: string;
    afterName: string;
  };
  description: string;
  primaryActionLabel: string;
  navItems: NavItem[];
  socialItems: SocialItem[];
  skills: SkillItem[];
};

export const portfolioCopy: PortfolioCopy = {
  locale: "ko-KR",
  name: "조다솜",
  role: "프론트엔드 개발자",
  headline: {
    beforeName: "안녕하세요,",
    afterName: "입니다. 더 나은 사용자 경험을 만듭니다.",
  },
  description:
    "React와 TypeScript를 활용해 확장성 있는 웹 애플리케이션을 개발합니다. 단순한 코딩을 넘어 사용자의 관점에서 고민하고 문제를 해결하는 것을 즐깁니다.",
  primaryActionLabel: "프로젝트 보기",
  navItems: [
    { label: "프로젝트", targetId: "projects" },
    { label: "자기소개", targetId: "about" },
    { label: "연락처", targetId: "contact" },
  ],
  socialItems: [
    // TODO(portfolio): 실제 배포 전 개인 GitHub URL로 교체한다.
    { label: "GitHub", href: "https://github.com", symbol: "GH" },
    // TODO(portfolio): 실제 배포 전 개인 LinkedIn 또는 블로그 URL로 교체한다.
    { label: "LinkedIn", href: "https://linkedin.com", symbol: "in" },
    { label: "Email", href: "mailto:hello@example.com", symbol: "@" },
  ],
  skills: [
    { label: "UI/UX 디자인", symbol: "✣" },
    { label: "성능 최적화", symbol: "↯" },
    { label: "반응형 웹", symbol: "▱" },
  ],
};
