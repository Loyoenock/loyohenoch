import * as React from "react";
import { cn } from "@/lib/utils";

export interface DashboardMetricCardProps {
  icon: React.ReactNode;
  value: string | number;
  label: string;
  className?: string;
}

/**
 * Compact CMS dashboard summary metric card (SPEC-001 Section 11.1).
 */
export function DashboardMetricCard({
  icon,
  value,
  label,
  className,
}: DashboardMetricCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 rounded-[var(--radius-lg)] border border-[var(--color-border-default)] bg-[var(--color-bg-secondary)] p-4 shadow-[var(--elevation-1)]",
        className
      )}
    >
      <div className="text-[var(--brand-primary)]">{icon}</div>
      <div className="font-[family-name:var(--font-inter)] text-h2 font-bold text-[var(--color-text-primary)]">
        {value}
      </div>
      <div className="text-caption font-medium text-[var(--color-text-secondary)]">
        {label}
      </div>
    </div>
  );
}
