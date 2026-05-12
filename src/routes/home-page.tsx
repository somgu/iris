import type { ReactNode } from "react";

const navItems = [
  { label: "프로젝트", href: "#projects" },
  { label: "기술 스택", href: "#skills" },
  { label: "경력 및 학력", href: "#experience" },
  { label: "자기소개", href: "#about" },
] as const;

const heroSkills = [
  { label: "UI/UX 디자인", icon: <path d="M12 3.5 9.8 8.1 5 10l4.8 1.9L12 16.5l2.2-4.6L19 10l-4.8-1.9L12 3.5Z" /> },
  { label: "성능 최적화", icon: <path d="m13 2-7 11h5l-1 9 8-13h-5l1-7Z" /> },
  { label: "반응형 웹", icon: <path d="M4 6h16v10H4V6Zm3 13h10M9 16v3m6-3v3" /> },
] as const;

const socialIcons = [
  <path d="M4 5h16v14H4V5Zm4 4h8m-8 4h5m4 0h1" key="profile" />,
  <path d="M9 6V5a3 3 0 0 1 6 0v1m-9 0h12l1 13H5L6 6Z" key="work" />,
  <path d="M4 6h16v12H4V6Zm0 1 8 6 8-6" key="mail" />,
] as const;

const projects = [
  {
    title: "이커머스 대시보드",
    description: "실시간 데이터 시각화 및 재고 관리 기능을 갖춘 온라인 판매자용 종합 분석 모니터링 시스템입니다.",
    tags: ["React", "Next.js", "Chart.js", "Stripe"],
    gradient: "from-violet-500 via-fuchsia-400 to-amber-300",
  },
  {
    title: "AI 콘텐츠 생성기",
    description: "OpenAI API를 활용하여 블로그 포스트와 소셜 미디어 캡션을 자동 생성하는 맞춤형 톤 설정 서비스입니다.",
    tags: ["OpenAI API", "TypeScript", "Tailwind"],
    gradient: "from-sky-400 via-indigo-400 to-violet-500",
  },
  {
    title: "FinTrack 모바일 앱",
    description: "개인 예산과 구독 지출을 한눈에 파악하고 목표 저축 흐름을 관리하는 모바일 중심 웹 앱입니다.",
    tags: ["React Native", "Recharts", "Firebase"],
    gradient: "from-emerald-400 via-teal-400 to-sky-400",
  },
  {
    title: "DesignOps 시스템",
    description: "디자인 토큰, 문서, 접근성 기준을 하나의 워크플로로 연결한 사내 디자인 시스템 포털입니다.",
    tags: ["Storybook", "Tokens", "A11y"],
    gradient: "from-rose-400 via-orange-300 to-amber-300",
  },
  {
    title: "Interactive Portfolio",
    description: "모션과 그리드 레이아웃을 활용해 작업 과정을 깊이 있게 보여주는 개인 브랜딩 사이트입니다.",
    tags: ["Framer Motion", "CSS Grid", "Astro"],
    gradient: "from-slate-700 via-violet-500 to-purple-300",
  },
  {
    title: "ActivePulse 피트니스 트래커",
    description: "웨어러블 데이터를 통합하여 매일의 활동량과 건강 인사이트를 제공하는 개인용 대시보드입니다.",
    tags: ["Redux", "Node.js", "MongoDB"],
    gradient: "from-lime-300 via-green-400 to-cyan-400",
  },
] as const;

const skillGroups = [
  {
    title: "프론트엔드 개발",
    description: "최신 표준을 준수하며 성능 최적화된 모바일 및 웹 인터페이스를 설계합니다.",
    badge: "전문 분야",
    span: "lg:col-span-2",
    tags: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Redux", "Zustand"],
  },
  {
    title: "언어",
    tags: ["TypeScript", "JavaScript", "HTML5", "CSS3"],
  },
  {
    title: "개발 도구",
    tags: ["Vite", "Git", "Webpack", "Figma"],
  },
  {
    title: "개발 환경 및 QA",
    span: "lg:col-span-2",
    tags: ["Jest", "Cypress", "Node.js", "Docker", "Storybook"],
  },
] as const;

const awards = [
  {
    title: "글로벌 해커톤 대상",
    date: "2023년 11월",
    description: "시각 장애인을 위한 AI 기반 웹 접근성 도구 개발. 전 세계 200여 팀 중 1위 수상.",
    note: "최우수상 수상",
  },
  {
    title: "공인 프론트엔드 전문가 자격",
    date: "2022년 7월",
    description: "React 아키텍처, 복잡한 상태 관리 및 기업형 UI 패턴을 포괄하는 고급 전문가 과정 수료.",
    note: "자격 인증 완료",
  },
  {
    title: "올해의 오픈소스 기여자",
    date: "2021년 12월",
    description: "프론트엔드 프레임워크 생태계에서의 지속적인 코드 기여 및 문서화 노력을 인정받았습니다.",
    note: "커뮤니티 초이스",
  },
] as const;

const timeline = [
  {
    title: "[회사명] - 시니어 프론트엔드 개발자",
    subtitle: "이커머스 플랫폼 개발 및 최적화",
    period: "2021. 03 — 현재",
    active: true,
    bullets: [
      "레거시 대시보드의 Next.js 마이그레이션을 주도하여 Core Web Vitals 지표 40% 개선",
      "사내 4개 프로덕트 팀이 공통으로 사용하는 디자인 시스템 및 UI 컴포넌트 라이브러리 설계",
      "주니어 개발자 멘토링 및 코드 리뷰 프로세스 정립을 통한 팀 생산성 향상",
    ],
    tags: ["React", "TypeScript", "Tailwind CSS", "GraphQL"],
  },
  {
    title: "[회사명] - 프론트엔드 개발자",
    subtitle: "크리에이티브 웹 에이전시",
    period: "2019. 06 — 2021. 02",
    bullets: [
      "주요 기업 고객을 위한 GSAP 기반 고도화된 인터랙티브 랜딩 페이지 개발",
      "에셋 로딩 파이프라인 최적화를 통해 사이트 초기 로딩 속도 25% 단축",
    ],
    tags: ["Vue.js", "Sass", "GSAP"],
  },
  {
    title: "[학교명] - 컴퓨터공학 전공",
    subtitle: "공학사 학위 취득",
    period: "2013. 03 — 2017. 02",
    bullets: [
      "소프트웨어 엔지니어링 및 인간-컴퓨터 상호작용(HCI) 심화 과정을 전공했습니다.",
      "자료구조, 웹 시스템 설계, 알고리즘 분석 등의 과목을 이수하였습니다.",
    ],
    tags: [],
  },
  {
    title: "프론트엔드 개발자 전문가 자격증",
    subtitle: "글로벌 IT 교육 수료 및 자격 취득",
    period: "2018. 05",
    bullets: [],
    tags: [],
  },
] as const;

const philosophy = [
  {
    title: "성능은 곧 경험이다",
    description: "느린 사이트는 사용자에게 거절의 메시지를 주는 것과 같습니다. Core Web Vitals를 기반으로 최적화된 렌더링을 추구합니다.",
    icon: <path d="m13 2-7 11h5l-1 9 8-13h-5l1-7Z" />,
  },
  {
    title: "차별 없는 접근성",
    description: "접근성은 선택 사항이 아닌 기본 권리입니다. 시맨틱 마크업을 준수하며 모두를 위한 인터페이스를 구축합니다.",
    icon: <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />,
  },
  {
    title: "유연한 아키텍처",
    description: "코드는 삭제하기 쉬워야 합니다. 모듈화와 테스트 가능성을 고려하여 비즈니스의 성장에 따라 유연하게 대응합니다.",
    icon: <path d="M4 7h16M4 12h16M4 17h16M7 4v16m10-16v16" />,
  },
] as const;

function Icon({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      {children}
    </svg>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && (
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-[#8b5cf6]">
          {eyebrow}
        </p>
      )}
      <h2 className="text-4xl font-black tracking-[-0.03em] text-[#0f172a] sm:text-5xl">{title}</h2>
      <p className="mt-4 text-lg leading-8 text-[#64748b]">{description}</p>
    </div>
  );
}

function Pill({ children, muted = false }: { children: ReactNode; muted?: boolean }) {
  return (
    <span
      className={
        muted
          ? "rounded-lg bg-[#f8fafc] px-3 py-1 text-xs font-semibold text-[#64748b]"
          : "rounded-md border border-[#f3e8ff] bg-[#faf5ff] px-3 py-1 text-xs font-semibold text-[#6d28d9]"
      }
    >
      {children}
    </span>
  );
}

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-[#f3e8ff] bg-white/80 px-5 backdrop-blur-md sm:px-10">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-6">
        <a href="#hero" className="flex items-center gap-2" aria-label="조다솜 홈">
          <span className="grid h-9 w-9 place-items-center rounded-2xl bg-[#8b5cf6] text-white shadow-[0_10px_15px_-3px_rgba(139,92,246,0.2),0_4px_6px_-4px_rgba(139,92,246,0.2)]">
            <Icon className="h-[18px] w-[18px]">
              <path d="M12 3.5 10 8l-4.5 2L10 12l2 4.5L14 12l4.5-2L14 8l-2-4.5Z" />
            </Icon>
          </span>
          <span className="text-xl font-bold text-[#0f172a]">조다솜</span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-semibold text-[#475569] lg:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-[#8b5cf6]">
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-2xl bg-[#8b5cf6] px-5 py-2.5 font-bold text-white shadow-[0_10px_15px_-3px_rgba(139,92,246,0.2),0_4px_6px_-4px_rgba(139,92,246,0.2)] transition hover:bg-[#7c3aed]"
          >
            채용 문의
          </a>
        </nav>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section
      id="hero"
      className="relative mx-auto grid min-h-[900px] max-w-[1280px] items-center gap-16 px-5 pb-28 pt-28 sm:px-10 lg:grid-cols-2"
    >
      <div className="max-w-[544px]">
        <p className="inline-flex rounded-full bg-[#8b5cf6]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.05em] text-[#8b5cf6]">
          프론트엔드 개발자
        </p>

        <h1 className="mt-6 text-[44px] font-black leading-[0.98] tracking-[-0.02em] text-[#0f172a] sm:text-[60px]">
          안녕하세요, <span className="text-[#8b5cf6]">조다솜</span>입니다.
          <br />더 나은 사용자 경험을 만듭니다.
        </h1>

        <p className="mt-6 max-w-[512px] text-lg font-medium leading-8 text-[#64748b] sm:text-xl">
          React와 TypeScript를 활용해 확장성 있는 웹 애플리케이션을 개발합니다. 단순한
          코딩을 넘어 사용자의 관점에서 고민하고 문제를 해결하는 것을 즐깁니다.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="inline-flex h-14 items-center gap-2 rounded-3xl bg-[#8b5cf6] px-8 text-base font-bold text-white shadow-[0_20px_25px_-5px_rgba(139,92,246,0.25),0_8px_10px_-6px_rgba(139,92,246,0.25)] transition hover:bg-[#7c3aed]"
          >
            작업물 보기
            <Icon className="h-3.5 w-3.5">
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </Icon>
          </a>

          <div className="flex items-center gap-3 pl-2">
            {socialIcons.map((icon, index) => (
              <a
                key={index}
                href="#contact"
                aria-label={`소셜 링크 ${index + 1}`}
                className="grid h-[50px] w-[50px] place-items-center rounded-2xl border border-[#f3e8ff] bg-white text-[#64748b] shadow-[0_10px_30px_-10px_rgba(139,92,246,0.15)] transition hover:border-[#c4b5fd] hover:text-[#8b5cf6]"
              >
                <Icon className="h-5 w-5">{icon}</Icon>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          {heroSkills.map((skill) => (
            <span
              key={skill.label}
              className="inline-flex h-[38px] items-center gap-2 rounded-2xl border border-[#f3e8ff] bg-white px-4 text-sm font-bold text-[#475569] shadow-[0_10px_30px_-10px_rgba(139,92,246,0.15)]"
            >
              <Icon className="h-4 w-4 text-[#8b5cf6]">{skill.icon}</Icon>
              {skill.label}
            </span>
          ))}
        </div>
      </div>

      <div className="relative hidden min-h-[574px] items-center justify-end lg:flex">
        <div className="absolute right-0 top-1/2 h-5 w-4 -translate-y-1/2 rounded-full border border-white/40 bg-white shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)]" />
        <div className="absolute right-[-40px] top-[126px] h-32 w-32 rounded-full border-[12px] border-[#8b5cf6]/10" />
        <div className="absolute bottom-[130px] left-[48px] h-20 w-20 rotate-12 rounded-3xl bg-[#8b5cf6]/5" />
        <div className="absolute right-[-18px] top-[250px] h-24 w-24 rotate-12 rounded-[28px] bg-[#8b5cf6]/5" />
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="bg-[#f9fafb] px-5 py-24 sm:px-10">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          title="프로젝트 및 제품"
          description="성능, 접근성 및 현대적인 사용자 경험에 집중한 고품질 프론트엔드 프로젝트 컬렉션입니다."
        />

        <div className="mt-8 flex gap-3 overflow-x-auto pb-2">
          {["전체 프로젝트", "웹 앱", "모바일", "오픈 소스"].map((filter, index) => (
            <button
              key={filter}
              type="button"
              className={
                index === 0
                  ? "h-10 shrink-0 rounded-lg bg-[#8b5cf6] px-6 text-sm font-semibold text-white"
                  : "h-10 shrink-0 rounded-lg bg-[#f1f5f9] px-6 text-sm font-medium text-[#334155]"
              }
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="overflow-hidden rounded-xl border border-[#e2e8f0] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,23,42,0.08)]"
            >
              <div className={`h-[203px] bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                <div className="absolute inset-6 rounded-2xl border border-white/35 bg-white/20 backdrop-blur-sm" />
                <div className="absolute bottom-8 left-8 right-8 h-16 rounded-xl bg-white/75 shadow-lg" />
                <div className="absolute right-8 top-8 h-16 w-16 rounded-full bg-white/50" />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-[#0f172a]">{project.title}</h3>
                <p className="mt-2 min-h-[68px] text-sm leading-[1.65] text-[#64748b]">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Pill key={tag}>{tag}</Pill>
                  ))}
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#f1f5f9] pt-4">
                  <a className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#8b5cf6] text-sm font-bold text-white" href="#projects">
                    <Icon className="h-4 w-4">
                      <path d="M7 17 17 7M8 7h9v9" />
                    </Icon>
                    라이브 데모
                  </a>
                  <a className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] text-sm font-bold text-[#334155]" href="#projects">
                    <Icon className="h-4 w-4">
                      <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
                    </Icon>
                    코드 보기
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-20 flex flex-col items-center gap-6">
          <p className="text-sm font-medium text-[#64748b]">함께 협업하고 싶으신가요?</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#contact" className="inline-flex h-12 min-w-40 items-center justify-center rounded-lg bg-[#8b5cf6] px-8 font-bold text-white">
              채용 제안하기
            </a>
            <a href="#experience" className="inline-flex h-12 min-w-40 items-center justify-center rounded-lg bg-[#f1f5f9] px-8 font-bold text-[#334155]">
              이력서 다운로드
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="bg-gradient-to-b from-white to-[#fafafa] px-5 py-24 sm:px-10">
      <div className="mx-auto max-w-[960px]">
        <SectionHeading
          title="기술 및 수상 내역"
          description="프론트엔드 개발자로서 쌓아온 기술적 전문성과 주요 성과를 소개합니다."
        />

        <div className="mt-14 flex items-center gap-2">
          <Icon className="h-5 w-5 text-[#8b5cf6]">
            <path d="M12 3v18m9-9H3" />
          </Icon>
          <h3 className="text-[22px] font-bold tracking-[-0.015em] text-[#0f172a]">기술 스택</h3>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className={`${"span" in group ? group.span : ""} rounded-xl border border-[#f3e8ff] bg-white p-6 shadow-sm`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#faf5ff] text-[#8b5cf6]">
                  <Icon className="h-6 w-6">
                    <path d="M4 7h16M4 12h16M4 17h16" />
                  </Icon>
                </div>
                {"badge" in group && (
                  <span className="rounded bg-[#8b5cf6]/10 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.05em] text-[#8b5cf6]">
                    {group.badge}
                  </span>
                )}
              </div>
              <h4 className="mt-5 text-xl font-bold text-[#0f172a]">{group.title}</h4>
              {"description" in group && (
                <p className="mt-2 text-sm leading-6 text-[#64748b]">{group.description}</p>
              )}
              <div className="mt-4 flex flex-wrap gap-2">
                {group.tags.map((tag) => (
                  <Pill key={tag}>{tag}</Pill>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 flex items-center gap-2">
          <Icon className="h-5 w-5 text-[#8b5cf6]">
            <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Zm-3 2h3v3a3 3 0 0 1-3-3Zm13 0h3a3 3 0 0 1-3 3V6Z" />
          </Icon>
          <h3 className="text-[22px] font-bold tracking-[-0.015em] text-[#0f172a]">수상 내역</h3>
        </div>

        <div className="mt-6 grid gap-4">
          {awards.map((award) => (
            <article key={award.title} className="flex gap-4 rounded-xl border border-[#f3e8ff] bg-white p-5">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#faf5ff] text-[#8b5cf6]">
                <Icon className="h-5 w-5">
                  <path d="M12 2 15 8l6 .9-4.5 4.4 1.1 6.2L12 16.6l-5.6 2.9 1.1-6.2L3 8.9 9 8l3-6Z" />
                </Icon>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h4 className="text-lg font-bold text-[#0f172a]">{award.title}</h4>
                  <span className="rounded-full bg-[#ede9fe] px-3 py-1 text-xs font-bold text-[#8b5cf6]">
                    {award.date}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-[#475569]">{award.description}</p>
                <p className="mt-2 text-xs font-bold text-[#8b5cf6]">{award.note}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section id="experience" className="bg-[#fafaff] px-5 py-24 sm:px-10">
      <div className="mx-auto max-w-[960px]">
        <SectionHeading
          center
          title="경력 및 학력"
          description="프론트엔드 개발자로서의 성장 과정과 기술적 경험, 그리고 학업 성취를 시간 순으로 정리하였습니다."
        />

        <div className="mx-auto mt-12 flex h-12 max-w-md rounded-xl border border-[#f3e8ff] bg-[#faf5ff] p-1.5 shadow-sm">
          {["전체", "경력", "학력"].map((item, index) => (
            <button
              key={item}
              className={
                index === 0
                  ? "flex-1 rounded-lg bg-white text-sm font-semibold text-[#7c3aed] shadow-sm"
                  : "flex-1 rounded-lg text-sm font-semibold text-[#64748b]"
              }
              type="button"
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-16 grid gap-x-10 gap-y-0 sm:grid-cols-[48px_minmax(0,1fr)]">
          {timeline.map((item, index) => (
            <div key={item.title} className="contents">
              <div className="hidden flex-col items-center sm:flex">
                <div
                  className={
                    "active" in item && item.active
                      ? "grid h-10 w-10 place-items-center rounded-full bg-[#7c3aed] text-white shadow-[0_0_10px_rgba(139,92,246,0.3)]"
                      : "grid h-10 w-10 place-items-center rounded-full bg-[#f3e8ff] text-[#7c3aed]"
                  }
                >
                  <Icon className="h-5 w-5">
                    {index < 2 ? <path d="M4 7h16v11H4V7Zm4 0V5h8v2" /> : <path d="M4 10 12 5l8 5-8 5-8-5Zm3 4v4c3 2 7 2 10 0v-4" />}
                  </Icon>
                </div>
                {index < timeline.length - 1 && <div className="h-full min-h-16 w-[3px] rounded-full bg-[#e9d5ff]" />}
              </div>

              <article className="mb-12 rounded-2xl border border-[#f3e8ff] bg-white p-6 shadow-sm sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-[#0f172a]">{item.title}</h3>
                    <p className={"active" in item && item.active ? "mt-1 font-medium text-[#7c3aed]" : "mt-1 font-medium text-[#64748b]"}>
                      {item.subtitle}
                    </p>
                  </div>
                  <span className={"active" in item && item.active ? "rounded-full bg-[#f3e8ff] px-4 py-1.5 text-xs font-bold text-[#7c3aed]" : "rounded-full bg-[#f8fafc] px-4 py-1.5 text-xs font-bold text-[#64748b]"}>
                    {item.period}
                  </span>
                </div>
                {item.bullets.length > 0 && (
                  <ul className="mt-5 space-y-3 text-sm leading-6 text-[#475569]">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2">
                        <span className={"active" in item && item.active ? "font-bold text-[#7c3aed]" : "font-bold text-[#d8b4fe]"}>
                          •
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {item.tags.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <Pill key={tag} muted={!("active" in item && item.active)}>
                        {tag}
                      </Pill>
                    ))}
                  </div>
                )}
              </article>
            </div>
          ))}
        </div>

        <div className="border-t border-[#f3e8ff] pt-16 text-center">
          <h3 className="text-2xl font-bold text-[#0f172a]">상세한 이력이 궁금하신가요?</h3>
          <p className="mx-auto mt-4 max-w-md text-base leading-7 text-[#64748b]">
            전체 프로젝트 포트폴리오와 상세 기술 스택이 포함된 PDF 이력서를 다운로드하실 수 있습니다.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-flex h-14 min-w-[220px] items-center justify-center gap-3 rounded-2xl bg-[#7c3aed] px-8 font-bold text-white shadow-[0_20px_25px_-5px_#e9d5ff,0_8px_10px_-6px_#e9d5ff]"
          >
            <Icon className="h-4 w-4">
              <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14" />
            </Icon>
            이력서 다운로드 (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="bg-white px-5 py-24 sm:px-10">
      <div className="mx-auto grid max-w-[1052px] gap-16 lg:grid-cols-[256px_minmax(0,1fr)] lg:gap-20">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="h-20 w-20 rounded-3xl bg-gradient-to-br from-[#8b5cf6] to-[#c4b5fd] shadow-[0_0_0_4px_#f5f3ff,0_20px_25px_-5px_rgba(0,0,0,0.1)]" />
          <h3 className="mt-4 text-xl font-bold text-[#0f172a]">조다솜</h3>
          <p className="mt-1 text-sm font-semibold text-[#7c3aed]">Frontend Developer</p>
          <p className="mt-3 text-sm leading-6 text-[#6b7280]">
            사용자의 경험을 깊이 고민하고, 지속 가능한 코드를 작성합니다.
          </p>

          <nav className="mt-10 border-l border-[#f1f5f9] pl-4">
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.1em] text-[#94a3b8]">목차</p>
            {["개발 철학", "핵심 가치", "협업과 소통", "성장 로드맵"].map((item, index) => (
              <a
                key={item}
                href="#about"
                className={index === 0 ? "flex gap-3 py-2 text-sm font-bold text-[#7c3aed]" : "flex gap-3 py-2 text-sm text-[#6b7280]"}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>{item}</span>
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="mt-10 inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#f5f3ff] text-sm font-bold text-[#7c3aed]"
          >
            <Icon className="h-4 w-4">
              <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14" />
            </Icon>
            PDF 이력서 받기
          </a>
        </aside>

        <article>
          <div className="flex gap-2 text-xs font-medium uppercase tracking-[0.1em]">
            <span className="text-[#94a3b8]">Home</span>
            <span className="text-[#cbd5e1]">/</span>
            <span className="text-[#0f172a]">About Me</span>
          </div>

          <header className="mt-8">
            <h2 className="text-5xl font-black tracking-[-0.03em] text-[#0f172a]">상세 자기소개</h2>
            <p className="mt-8 text-2xl font-light leading-8 text-[#6b7280]">
              단순히 화면을 그리는 것을 넘어,
              <br />
              기술로 일상의 문제를 해결하는 과정을 즐깁니다.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <span className="h-0.5 w-12 bg-[#7c3aed]" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#94a3b8]">Read time: 8 min</span>
            </div>
          </header>

          <div className="mt-16 space-y-12 text-lg leading-[1.8] text-[#334155]">
            <section>
              <p>
                프로그래밍은 제게 있어 단순한 코딩 그 이상입니다. 그것은 기계와의 대화이자,
                동시에 미래의 나, 그리고 동료 개발자와 나누는 소통의 기록입니다. 저는
                프론트엔드 개발자로서 사용자가 가장 먼저 마주하는 접점에서 기술적 탁월함과
                인간적 공감의 균형을 맞추는 일을 소명으로 삼고 있습니다.
              </p>
              <p className="mt-6">
                처음 웹을 접했을 때, 텍스트 한 줄이 전 세계 누구나 접속할 수 있는 페이지가
                되는 경험을 잊지 못합니다. 기술은 jQuery에서 React로, CSS에서 테일윈드로
                변해왔지만, 가장 쓰기 편한 도구를 만든다는 본질적인 목적은 변하지 않았습니다.
              </p>
            </section>

            <blockquote className="relative overflow-hidden rounded-3xl bg-[#f8fafc] p-10">
              <span className="absolute -left-2 -top-8 text-8xl font-black text-[#7c3aed]/10">“</span>
              <p className="relative text-2xl font-light leading-[1.45] text-[#0f172a]">
                복잡함은 누구나 만들 수 있지만, 단순함은 집요한 고민 끝에 완성됩니다.
              </p>
              <footer className="relative mt-4 text-sm text-[#64748b]">
                — 제가 모든 프로젝트를 시작할 때 되새기는 원칙입니다.
              </footer>
            </blockquote>

            <section>
              <h3 className="flex items-center gap-3 text-3xl font-black text-[#0f172a]">
                <span className="h-2 w-2 rounded-full bg-[#7c3aed]" />
                핵심 가치와 원칙
              </h3>
              <p className="mt-6">저는 다음의 세 가지 기둥을 중심으로 개발 프로세스를 설계합니다.</p>
              <div className="mt-8 grid gap-6">
                {philosophy.map((item) => (
                  <div key={item.title} className="flex gap-4 rounded-2xl border border-[#f1f5f9] p-6">
                    <Icon className="mt-1 h-5 w-5 shrink-0 text-[#7c3aed]">{item.icon}</Icon>
                    <div>
                      <h4 className="text-lg font-bold text-[#0f172a]">{item.title}</h4>
                      <p className="mt-1 text-sm leading-6 text-[#6b7280]">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h3 className="flex items-center gap-3 text-3xl font-black text-[#0f172a]">
                <span className="h-2 w-2 rounded-full bg-[#7c3aed]" />
                협업과 커뮤니케이션
              </h3>
              <p className="mt-6">
                훌륭한 소프트웨어는 뛰어난 기술력보다 신뢰 있는 팀워크에서 나옵니다. 저는
                디자인 시스템을 구축하며 디자이너와 공통의 언어로 대화하고, 백엔드 개발자와
                API 설계를 함께 고민하며 원활한 연동을 끌어내는 과정을 즐깁니다.
              </p>
              <p className="mt-6">
                코드 리뷰를 단순한 검사보다 성장 공유의 장으로 생각하며, 비판보다는 제안을
                통해 팀 전체의 코드 퀄리티를 높이는 데 집중합니다.
              </p>
            </section>

            <section className="rounded-3xl border border-[#f1f5f9] bg-[#f8fafc] p-8">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#7c3aed]">Current interest</p>
                  <h4 className="mt-1 text-xl font-bold text-[#0f172a]">새로운 도전에 대한 몰입도</h4>
                </div>
                <span className="text-2xl font-bold text-[#7c3aed]">85%</span>
              </div>
              <div className="mt-4 h-2 rounded-full bg-[#e2e8f0]">
                <div className="h-full w-[85%] rounded-full bg-[#7c3aed]" />
              </div>
              <p className="mt-4 text-sm leading-6 text-[#64748b]">
                * 현재 Next.js 14의 서버 컴포넌트 패턴과 로컬 퍼스트(Local-first) 웹 환경 구축에 깊이 매료되어 있습니다.
              </p>
            </section>

            <section>
              <h3 className="text-3xl font-black text-[#0f172a]">내일의 개발자</h3>
              <p className="mt-6">
                기술은 수단일 뿐 목적이 되어서는 안 된다고 믿습니다. 하지만 더 나은 수단을
                익히는 것은 더 나은 가치를 전달하기 위해 필수적입니다. 저는 현재 브라우저 내
                고성능 연산을 위한 WebAssembly 연구와, 오프라인 환경에서도 끊김 없는 UX를
                제공하는 데이터 동기화 기술에 집중하고 있습니다.
              </p>
            </section>
          </div>
        </article>
      </div>
    </section>
  );
}

function ContactFooter() {
  return (
    <footer id="contact" className="border-t border-[#f3e8ff] bg-white px-5 py-12 text-sm font-medium text-[#64748b] sm:px-10">
      <div className="mx-auto flex max-w-[1152px] flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2024 조다솜. 본 사이트는 React와 Tailwind CSS로 제작되었습니다.</p>
        <div className="flex flex-wrap items-center gap-8">
          <a href="#about" className="font-semibold text-[#94a3b8] transition hover:text-[#8b5cf6]">
            개인정보 처리방침
          </a>
          <a href="#about" className="font-semibold text-[#94a3b8] transition hover:text-[#8b5cf6]">
            이용약관
          </a>
        </div>
        <div className="flex items-center gap-5 text-[#94a3b8]">
          {socialIcons.map((icon, index) => (
            <a key={index} href="#contact" aria-label={`소셜 링크 ${index + 1}`} className="transition hover:text-[#8b5cf6]">
              <Icon className="h-5 w-5">{icon}</Icon>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export function HomePage() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#fdfcff] bg-[radial-gradient(circle_at_center,_rgba(209,213,219,0.72)_0_8px,_transparent_9px)] bg-[length:181px_145px]">
      <Header />
      <main>
        <HeroSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <AboutSection />
      </main>
      <ContactFooter />
    </div>
  );
}
