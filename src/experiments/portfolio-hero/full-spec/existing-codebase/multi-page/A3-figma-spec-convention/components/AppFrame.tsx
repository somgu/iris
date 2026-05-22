import type { ReactNode } from "react";
import IrisMark from "@/assets/iris-mark.svg?react";
import type { Page } from "../data/content";

type AppFrameProps = { activePage: Page; children: ReactNode; nav: { id: Page; label: string }[]; onNavigate: (page: Page) => void };

export function AppFrame({ activePage, children, nav, onNavigate }: AppFrameProps) {
  return <main className="min-h-screen bg-[#fdfcff] text-slate-950"><header className="sticky top-0 z-30 border-b border-violet-100 bg-white/80 backdrop-blur"><nav className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6"><button className="flex items-center gap-2 font-bold" onClick={() => onNavigate("landing")} type="button"><span className="grid size-9 place-items-center rounded-2xl bg-violet-500 text-white"><IrisMark className="size-5" /></span>조다솜</button><div className="hidden gap-6 text-sm font-semibold text-slate-600 md:flex">{nav.map((item) => <button className={activePage === item.id ? "text-violet-600" : ""} key={item.id} onClick={() => onNavigate(item.id)} type="button">{item.label}</button>)}</div></nav></header>{children}</main>;
}
