import IrisMark from "@/assets/iris-mark.svg?react";
import type { PortfolioContent } from "../data/portfolioContent";

type HeaderProps = {
  content: PortfolioContent;
};

export function Header({ content }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-violet-100 bg-white/75 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
        <a className="flex items-center gap-2" href="#top">
          <span className="grid size-9 place-items-center rounded-2xl bg-violet-500 text-white shadow-lg shadow-violet-500/20">
            <IrisMark className="size-5" />
          </span>
          <span className="text-xl font-bold">{content.name}</span>
        </a>
        <nav className="hidden items-center gap-10 text-sm font-semibold text-slate-600 md:flex">
          {content.navigation.map((label) => (
            <a href={`#${label}`} key={label}>{label}</a>
          ))}
          <a className="rounded-2xl bg-violet-500 px-5 py-2.5 text-white shadow-lg shadow-violet-500/20" href="#resume">이력서 보기</a>
        </nav>
      </div>
    </header>
  );
}
