import type { AnchorHTMLAttributes, ReactNode } from "react";

type IconButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  label: string;
  children: ReactNode;
};

export function IconButton({ label, children, className = "", ...anchorProps }: IconButtonProps) {
  return (
    <a
      {...anchorProps}
      aria-label={label}
      className={`grid size-11 place-items-center rounded-full border border-violet-100 bg-white text-sm font-bold text-slate-500 transition hover:border-violet-300 hover:text-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 ${className}`}
    >
      {children}
    </a>
  );
}
