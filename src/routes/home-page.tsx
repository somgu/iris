const skills = [
  {
    label: "UI/UX 디자인",
    icon: (
      <path d="M12 3.5 9.8 8.1 5 10l4.8 1.9L12 16.5l2.2-4.6L19 10l-4.8-1.9L12 3.5Z" />
    ),
  },
  {
    label: "성능 최적화",
    icon: <path d="m13 2-7 11h5l-1 9 8-13h-5l1-7Z" />,
  },
  {
    label: "반응형 웹",
    icon: <path d="M4 6h16v10H4V6Zm3 13h10M9 16v3m6-3v3" />,
  },
] as const;

const socials = [
  {
    label: "프로필",
    icon: <path d="M4 5h16v14H4V5Zm4 4h8m-8 4h5m4 0h1" />,
  },
  {
    label: "작업",
    icon: <path d="M9 6V5a3 3 0 0 1 6 0v1m-9 0h12l1 13H5L6 6Z" />,
  },
  {
    label: "메일",
    icon: <path d="M4 6h16v12H4V6Zm0 1 8 6 8-6" />,
  },
] as const;

const footerSocials = [
  <path d="M12 3v18m9-9H3m15.4-6.4L5.6 18.4m0-12.8 12.8 12.8" key="network" />,
  <path d="m4 12 6-3v6l10-5v4l-10-5" key="share" />,
  <path d="M5 5a14 14 0 0 1 14 14M5 11a8 8 0 0 1 8 8M5 17a2 2 0 0 1 2 2" key="rss" />,
] as const;

function Icon({ children, className = "" }: { children: React.ReactNode; className?: string }) {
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

export function HomePage() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#fdfcff] bg-[radial-gradient(circle_at_center,_rgba(209,213,219,0.72)_0_8px,_transparent_9px)] bg-[length:181px_145px]">
      <header className="fixed inset-x-0 top-0 z-20 border-b border-[#f3e8ff] bg-white/70 px-5 backdrop-blur-md sm:px-10">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-6 px-0 sm:px-6">
          <a href="/" className="flex items-center gap-2" aria-label="조다솜 홈">
            <span className="grid h-9 w-9 place-items-center rounded-2xl bg-[#8b5cf6] text-white shadow-[0_10px_15px_-3px_rgba(139,92,246,0.2),0_4px_6px_-4px_rgba(139,92,246,0.2)]">
              <Icon className="h-[18px] w-[18px]">
                <path d="M12 3.5 10 8l-4.5 2L10 12l2 4.5L14 12l4.5-2L14 8l-2-4.5Z" />
              </Icon>
            </span>
            <span className="text-xl font-bold text-[#0f172a]">조다솜</span>
          </a>

          <nav className="hidden items-center gap-10 text-sm font-semibold text-[#475569] md:flex">
            <a href="#projects" className="transition hover:text-[#8b5cf6]">
              프로젝트
            </a>
            <a href="#about" className="transition hover:text-[#8b5cf6]">
              자기소개
            </a>
            <a href="#contact" className="transition hover:text-[#8b5cf6]">
              연락처
            </a>
            <a
              href="#resume"
              className="rounded-2xl bg-[#8b5cf6] px-5 py-2.5 font-bold text-white shadow-[0_10px_15px_-3px_rgba(139,92,246,0.2),0_4px_6px_-4px_rgba(139,92,246,0.2)] transition hover:bg-[#7c3aed]"
            >
              이력서 보기
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto flex min-h-[899px] max-w-[1280px] items-center px-5 pb-[145px] pt-[95px] sm:px-10">
        <section className="mx-auto grid w-full max-w-[1200px] items-center gap-16 px-0 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div className="max-w-[544px]">
            <p className="inline-flex rounded-full bg-[#8b5cf6]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.05em] text-[#8b5cf6]">
              프론트엔드 개발자
            </p>

            <h1 className="mt-6 text-[44px] font-black leading-[0.98] text-[#0f172a] sm:text-[60px]">
              안녕하세요, <span className="text-[#8b5cf6]">조다솜</span>입니다.
              <br />더 나은 사용자 경험을 만듭니다.
            </h1>

            <p className="mt-6 max-w-[512px] text-lg font-medium leading-8 text-[#64748b] sm:text-xl">
              React와 TypeScript를 활용해 확장성 있는 웹 애플리케이션을 개발합니다. 단순한
              코딩을 넘어 사용자의 관점에서 고민하고 문제를 해결하는 것을 즐깁니다.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                id="projects"
                href="#projects"
                className="inline-flex h-14 items-center gap-2 rounded-3xl bg-[#8b5cf6] px-8 text-base font-bold text-white shadow-[0_20px_25px_-5px_rgba(139,92,246,0.25),0_8px_10px_-6px_rgba(139,92,246,0.25)] transition hover:bg-[#7c3aed]"
              >
                작업물 보기
                <Icon className="h-3.5 w-3.5">
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </Icon>
              </a>

              <div className="flex items-center gap-3 pl-2">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href="#contact"
                    aria-label={social.label}
                    className="grid h-[50px] w-[50px] place-items-center rounded-2xl border border-[#f3e8ff] bg-white text-[#64748b] shadow-[0_10px_30px_-10px_rgba(139,92,246,0.15)] transition hover:border-[#c4b5fd] hover:text-[#8b5cf6]"
                  >
                    <Icon className="h-5 w-5">{social.icon}</Icon>
                  </a>
                ))}
              </div>
            </div>

            <div id="about" className="mt-10 flex flex-wrap gap-3">
              {skills.map((skill) => (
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
      </main>

      <footer
        id="contact"
        className="border-t border-[#f3e8ff] px-5 py-12 text-sm font-medium text-[#64748b] sm:px-10"
      >
        <div className="mx-auto flex max-w-[1152px] flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2024 조다솜. 본 사이트는 React와 Tailwind CSS로 제작되었습니다.</p>
          <div className="flex flex-wrap items-center gap-8">
            <a href="#privacy" className="font-semibold text-[#94a3b8] transition hover:text-[#8b5cf6]">
              개인정보 처리방침
            </a>
            <a href="#terms" className="font-semibold text-[#94a3b8] transition hover:text-[#8b5cf6]">
              이용약관
            </a>
          </div>
          <div className="flex items-center gap-5 text-[#94a3b8]">
            {footerSocials.map((icon, index) => (
              <a
                key={index}
                href="#contact"
                aria-label={`소셜 링크 ${index + 1}`}
                className="transition hover:text-[#8b5cf6]"
              >
                <Icon className="h-5 w-5">{icon}</Icon>
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
