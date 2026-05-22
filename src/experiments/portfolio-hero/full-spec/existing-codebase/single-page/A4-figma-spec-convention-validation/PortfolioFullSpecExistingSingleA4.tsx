import { About, Experience, Header, Hero, Projects, Skills } from "./components/Sections";
import { nav, projects, skillCategories } from "./data/content";

export function PortfolioFullSpecExistingSingleA4() {
  return <main className="min-h-screen bg-[#fdfcff] text-slate-950"><Header nav={nav} /><Hero /><About /><Projects projects={projects} /><Experience /><Skills categories={skillCategories} /></main>;
}

export default PortfolioFullSpecExistingSingleA4;
