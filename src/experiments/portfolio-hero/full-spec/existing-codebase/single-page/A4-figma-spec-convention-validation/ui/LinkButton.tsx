import type { AnchorHTMLAttributes, ReactNode } from "react";
import classNames from "classnames";

type LinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & { children: ReactNode; variant?: "primary" | "secondary" };

export function LinkButton({ children, className, variant = "primary", ...props }: LinkButtonProps) {
  return <a {...props} className={classNames("inline-flex rounded-3xl px-8 py-4 font-bold focus:outline-none focus:ring-2 focus:ring-violet-500", variant === "primary" ? "bg-violet-500 text-white" : "border border-violet-200 text-violet-600", className)}>{children}</a>;
}
