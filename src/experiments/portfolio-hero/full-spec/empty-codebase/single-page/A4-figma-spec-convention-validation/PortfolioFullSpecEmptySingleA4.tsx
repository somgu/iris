import { About, Experience, Header, Hero, Projects, Skills } from "./components/PortfolioSections";
import { content } from "./data/content";

export function PortfolioFullSpecEmptySingleA4() {
  return (
    <main className="min-h-screen bg-[#fdfcff] text-slate-950">
      <Header nav={content.nav} />
      <Hero />
      <About values={content.values} />
      <Projects projects={content.projects} />
      <Experience items={content.experience} />
      <Skills categories={content.skillCategories} />
    </main>
  );
}

export default PortfolioFullSpecEmptySingleA4;
