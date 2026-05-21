import type { ReactNode } from "react";
import IrisMark from "@/assets/iris-mark.svg?react";
import type { NavItem, PageId } from "../data/portfolioContent";

type AppFrameProps = {
  activePage: PageId;
  children: ReactNode;
  name: string;
  navItems: readonly NavItem[];
  onNavigate: (page: PageId) => void;
};

export function AppFrame({ activePage, children, name, navItems, onNavigate }: AppFrameProps) {
  return (
    <main className="min-h-screen bg-[#fdfcff] text-slate-950">
      <header className="sticky top-0 z-30 border-b border-violet-100 bg-white/75 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
          <button className="flex items-center gap-2" onClick={() => onNavigate("home")} type="button">
            <span className="grid size-9 place-items-center rounded-2xl bg-violet-500 text-white shadow-lg shadow-violet-500/20">
              <IrisMark className="size-5" />
            </span>
            <span className="text-xl font-bold">{name}</span>
          </button>
          <nav className="hidden items-center gap-10 text-sm font-semibold md:flex">
            {navItems.map((item) => (
              <button className={activePage === item.id ? "text-violet-500" : "text-slate-600"} key={item.id} onClick={() => onNavigate(item.id)} type="button">
                {item.label}
              </button>
            ))}
            <button className="rounded-2xl bg-violet-500 px-5 py-2.5 text-white shadow-lg shadow-violet-500/20" type="button">이력서 보기</button>
          </nav>
        </div>
      </header>
      {children}
    </main>
  );
}
