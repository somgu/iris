import type { ReactNode } from "react";
import classNames from "classnames";
import IrisMark from "@/assets/iris-mark.svg?react";
import type { NavItem, PageId } from "../data/content";

type PageFrameProps = {
  activePage: PageId;
  children: ReactNode;
  name: string;
  navItems: readonly NavItem[];
  onNavigate: (page: PageId) => void;
};

export function PageFrame({ activePage, children, name, navItems, onNavigate }: PageFrameProps) {
  return (
    <main className="min-h-screen bg-[#fdfcff] text-slate-950">
      <header className="sticky top-0 z-30 border-b border-violet-100 bg-white/75 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
          <button className="flex items-center gap-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2" onClick={() => onNavigate("home")} type="button">
            <span aria-hidden="true" className="grid size-9 place-items-center rounded-2xl bg-violet-500 text-white shadow-lg shadow-violet-500/20">
              <IrisMark className="size-5" />
            </span>
            <span className="text-xl font-bold">{name}</span>
          </button>
          <nav aria-label="포트폴리오 페이지" className="hidden items-center gap-10 text-sm font-semibold md:flex">
            {navItems.map((item) => (
              <button
                aria-current={activePage === item.id ? "page" : undefined}
                className={classNames(
                  "rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2",
                  item.id === "resume" && "rounded-2xl bg-violet-500 px-5 py-2.5 text-white shadow-lg shadow-violet-500/20",
                  item.id !== "resume" && activePage === item.id && "text-violet-500",
                  item.id !== "resume" && activePage !== item.id && "text-slate-600",
                )}
                key={item.id}
                onClick={() => onNavigate(item.id)}
                type="button"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>
      {children}
    </main>
  );
}
