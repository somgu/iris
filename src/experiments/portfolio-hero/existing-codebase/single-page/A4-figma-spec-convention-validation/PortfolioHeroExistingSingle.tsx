import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { portfolioContent } from "./data/content";
import { SectionShell } from "./ui/SectionShell";

export function PortfolioHeroExistingSingleA4() {
  return (
    <main className="min-h-screen bg-[#fdfcff] text-slate-950">
      <Header content={portfolioContent} />
      <HeroSection content={portfolioContent} />
      <SectionShell className="py-20" id="projects" labelledBy="projects-title">
        <h2 className="text-3xl font-black" id="projects-title">프로젝트</h2>
      </SectionShell>
      <SectionShell className="sr-only" id="about" labelledBy="about-title">
        <h2 id="about-title">자기소개</h2>
      </SectionShell>
      <SectionShell className="sr-only" id="contact" labelledBy="contact-title">
        <h2 id="contact-title">연락처</h2>
      </SectionShell>
      <SectionShell className="sr-only" id="resume" labelledBy="resume-title">
        <h2 id="resume-title">이력서</h2>
        <p>TODO(portfolio): 실제 이력서 링크 또는 다운로드 파일을 연결한다.</p>
      </SectionShell>
    </main>
  );
}

export default PortfolioHeroExistingSingleA4;
