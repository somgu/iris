import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { portfolioContent } from "./data/portfolioContent";

export function PortfolioHeroExistingSingleA3() {
  return (
    <main className="min-h-screen bg-[#fdfcff] text-slate-950">
      <Header content={portfolioContent} />
      <HeroSection content={portfolioContent} />
      <section className="mx-auto max-w-[1200px] px-6 py-20" id="프로젝트">
        <h2 className="text-3xl font-black">프로젝트</h2>
      </section>
    </main>
  );
}

export default PortfolioHeroExistingSingleA3;
