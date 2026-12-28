import * as React from "react";
import { cn } from "@/lib/utils";

export interface HeroFallbackProps {
  className?: string;
}

/**
 * Accessible architectural fallback for the 3D hero composition.
 * Ensures the three disciplines (Design, Engineering, Innovation) remain
 * clear and legible without WebGL or motion.
 */
export function HeroFallback({ className }: HeroFallbackProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border-inverse)] bg-[var(--brand-off-black)] p-6 md:p-8 text-[var(--brand-off-white)]",
        className
      )}
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
        {/* Architectural geometric sculpture representation */}
        <div
          aria-hidden="true"
          className="md:col-span-7 relative flex h-44 items-center justify-center rounded-[var(--radius-lg)] bg-[#121215] border border-white/10 overflow-hidden"
        >
          <div className="relative flex items-end gap-3">
            <div className="h-28 w-10 rounded-t-[var(--radius-sm)] bg-gradient-to-b from-[var(--brand-primary)] to-[#3A22A8] shadow-[var(--elevation-3)]" />
            <div className="h-20 w-20 rounded-full border-[10px] border-[#657892]/70" />
            <div className="h-24 w-12 rounded-[var(--radius-sm)] border border-[var(--brand-secondary)]/60 bg-[var(--brand-secondary)]/20" />
          </div>
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[var(--brand-primary)] to-transparent" />
        </div>

        <div className="md:col-span-5 flex flex-col gap-3">
          <div className="flex flex-col gap-1 font-[family-name:var(--font-inter)] text-h2 font-bold leading-tight text-white">
            <span>Design.</span>
            <span>Engineering.</span>
            <span>Innovation.</span>
          </div>
          <p className="text-small text-[var(--color-text-inverse-muted)]">
            One integrated visual identity. Accessible with or without WebGL.
          </p>
        </div>
      </div>
    </div>
  );
}
