import * as React from "react";
import { cn } from "@/lib/utils";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  surface?: "light" | "secondary" | "muted" | "dark";
  children: React.ReactNode;
}

const surfaceClasses = {
  light: "bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]",
  secondary: "bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)]",
  muted: "bg-[var(--color-bg-muted)] text-[var(--color-text-primary)]",
  dark: "bg-[var(--color-bg-inverse)] text-[var(--color-text-inverse)]",
};

/**
 * Semantic page section with approved surface variants and vertical rhythm.
 */
export function Section({
  surface = "light",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn("py-12 md:py-16", surfaceClasses[surface], className)}
      {...props}
    >
      {children}
    </section>
  );
}
