import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { portfolioCopy } from "./data/content";
import { SectionShell } from "./ui/SectionShell";

export function PortfolioHeroIntroScreenA4() {
  return (
    <main className="min-h-screen bg-[#fdfcff] text-slate-950">
      <Header copy={portfolioCopy} />
      <HeroSection copy={portfolioCopy} />
      <SectionShell className="py-20" id="projects">
        <h2 className="text-3xl font-black">프로젝트</h2>
      </SectionShell>
      <SectionShell className="sr-only" id="about">
        <h2>자기소개</h2>
      </SectionShell>
      <SectionShell className="sr-only" id="contact">
        <h2>연락처</h2>
      </SectionShell>
      <SectionShell className="sr-only" id="resume">
        <h2>이력서</h2>
      </SectionShell>
    </main>
  );
}

export default PortfolioHeroIntroScreenA4;
