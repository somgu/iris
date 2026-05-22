import type { AnchorHTMLAttributes, ReactNode } from "react";

type LinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

const variants = {
  primary: "bg-violet-500 text-white shadow-2xl shadow-violet-500/25",
  secondary: "border border-violet-200 text-violet-600",
  ghost: "border border-slate-200 text-slate-700",
};

export function LinkButton({ children, className = "", variant = "primary", ...props }: LinkButtonProps) {
  return <a {...props} className={`inline-flex rounded-3xl px-8 py-4 font-bold focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 ${variants[variant]} ${className}`}>{children}</a>;
}
