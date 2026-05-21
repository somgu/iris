import type { ReactNode } from "react";

type SectionProps = {
  children: ReactNode;
  labelledBy?: string;
};

export function Section({ children, labelledBy }: SectionProps) {
  return (
    <section aria-labelledby={labelledBy} className="mx-auto min-h-[calc(100vh-64px)] max-w-[1200px] px-6 py-20">
      {children}
    </section>
  );
}
