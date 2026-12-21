import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, children, className = "" }: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 border-t border-line px-6 py-14 sm:px-10 sm:py-18 lg:px-14 ${className}`}
    >
      {children}
    </section>
  );
}
