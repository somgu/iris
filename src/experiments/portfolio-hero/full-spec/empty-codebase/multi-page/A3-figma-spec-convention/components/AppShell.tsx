import type { ReactNode } from "react";
import type { Page } from "../data/content";

type AppShellProps = { activePage: Page; children: ReactNode; onNavigate: (page: Page) => void };
const nav: { id: Page; label: string }[] = [
  { id: "landing", label: "Landing" }, { id: "about", label: "About" }, { id: "projects", label: "Projects" }, { id: "experience", label: "Experience" }, { id: "skills", label: "Skills" },
];

export function AppShell({ activePage, children, onNavigate }: AppShellProps) {
  return <main className="min-h-screen bg-[#fdfcff] text-slate-950"><header className="sticky top-0 z-30 border-b border-violet-100 bg-white/80 backdrop-blur"><nav className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6"><button className="font-bold" onClick={() => onNavigate("landing")} type="button">조다솜</button><div className="hidden gap-6 text-sm font-semibold text-slate-600 md:flex">{nav.map((item) => <button className={activePage === item.id ? "text-violet-600" : ""} key={item.id} onClick={() => onNavigate(item.id)} type="button">{item.label}</button>)}</div></nav></header>{children}</main>;
}
