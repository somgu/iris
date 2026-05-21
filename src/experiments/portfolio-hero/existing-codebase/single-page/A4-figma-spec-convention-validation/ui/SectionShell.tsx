import type { ReactNode } from "react";

type SectionShellProps = {
  children: ReactNode;
  className?: string;
  id: string;
  labelledBy?: string;
};

export function SectionShell({ children, className = "", id, labelledBy }: SectionShellProps) {
  return (
    <section aria-labelledby={labelledBy} className={`mx-auto max-w-[1200px] px-6 ${className}`} id={id}>
      {children}
    </section>
  );
}
