import type { ReactNode } from "react";

type SectionShellProps = {
  id?: string;
  children: ReactNode;
  className?: string;
};

export function SectionShell({ id, children, className = "" }: SectionShellProps) {
  return (
    <section className={`mx-auto w-full max-w-[1200px] px-6 ${className}`} id={id}>
      {children}
    </section>
  );
}
