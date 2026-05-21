import IrisMark from "@/assets/iris-mark.svg?react";
import type { PortfolioContent } from "../data/content";

type HeaderProps = {
  content: PortfolioContent;
};

export function Header({ content }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-violet-100 bg-white/75 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
        <a className="flex items-center gap-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2" href="#top">
          <span aria-hidden="true" className="grid size-9 place-items-center rounded-2xl bg-violet-500 text-white shadow-lg shadow-violet-500/20">
            <IrisMark className="size-5" />
          </span>
          <span className="text-xl font-bold">{content.name}</span>
        </a>
        <nav aria-label="주요 메뉴" className="hidden items-center gap-10 text-sm font-semibold text-slate-600 md:flex">
          {content.navItems.map((item) => (
            <a
              className={item.targetId === "resume" ? "rounded-2xl bg-violet-500 px-5 py-2.5 text-white shadow-lg shadow-violet-500/20 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2" : "rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"}
              href={`#${item.targetId}`}
              key={item.targetId}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
