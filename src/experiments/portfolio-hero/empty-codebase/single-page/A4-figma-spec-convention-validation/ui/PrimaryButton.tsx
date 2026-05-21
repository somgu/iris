import type { ButtonHTMLAttributes, ReactNode } from "react";

type PrimaryButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
};

export function PrimaryButton({ children, className = "", ...buttonProps }: PrimaryButtonProps) {
  return (
    <button
      {...buttonProps}
      className={`rounded-3xl bg-violet-500 px-8 py-4 font-bold text-white shadow-2xl shadow-violet-500/25 transition hover:bg-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 ${className}`}
      type={buttonProps.type ?? "button"}
    >
      {children}
    </button>
  );
}
