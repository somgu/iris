import { Hero } from "./components/Hero";
import { About, Experience, Header, Projects, Skills } from "./components/Sections";
import { content } from "./data/content";

export function PortfolioFullSpecEmptySingleA3() {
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

export default PortfolioFullSpecEmptySingleA3;
