import type { ReactNode } from "react";
import classNames from "classnames";
import IrisMark from "@/assets/iris-mark.svg?react";
import type { Page } from "../data/content";

type AppFrameProps = { activePage: Page; children: ReactNode; nav: { id: Page; label: string }[]; onNavigate: (page: Page) => void };

export function AppFrame({ activePage, children, nav, onNavigate }: AppFrameProps) {
  return <main className="min-h-screen bg-[#fdfcff] text-slate-950"><header className="sticky top-0 z-30 border-b border-violet-100 bg-white/80 backdrop-blur"><nav aria-label="포트폴리오 페이지" className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6"><button className="flex items-center gap-2 font-bold focus:outline-none focus:ring-2 focus:ring-violet-500" onClick={() => onNavigate("landing")} type="button"><span aria-hidden="true" className="grid size-9 place-items-center rounded-2xl bg-violet-500 text-white"><IrisMark className="size-5" /></span>조다솜</button><div className="hidden gap-6 text-sm font-semibold text-slate-600 md:flex">{nav.map((item) => <button aria-current={activePage === item.id ? "page" : undefined} className={classNames(activePage === item.id && "text-violet-600")} key={item.id} onClick={() => onNavigate(item.id)} type="button">{item.label}</button>)}</div></nav></header>{children}</main>;
}
