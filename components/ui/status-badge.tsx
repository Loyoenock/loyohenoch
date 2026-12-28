import * as React from "react";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Info,
  MinusCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type StatusVariant = "success" | "warning" | "error" | "info" | "neutral";

export interface StatusBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  status?: StatusVariant;
  children: React.ReactNode;
}

const statusConfig: Record<
  StatusVariant,
  { classes: string; Icon: React.ComponentType<{ className?: string }> }
> = {
  success: {
    classes:
      "bg-[var(--color-status-success-bg)] text-[var(--color-status-success)] border-[#A7E6CD]",
    Icon: CheckCircle2,
  },
  warning: {
    classes:
      "bg-[var(--color-status-warning-bg)] text-[var(--color-status-warning)] border-[#FDE68A]",
    Icon: AlertTriangle,
  },
  error: {
    classes:
      "bg-[var(--color-status-error-bg)] text-[var(--color-status-error)] border-[#FECACA]",
    Icon: AlertCircle,
  },
  info: {
    classes:
      "bg-[var(--color-status-info-bg)] text-[var(--color-status-info)] border-[#D6CCFF]",
    Icon: Info,
  },
  neutral: {
    classes:
      "bg-[var(--color-status-neutral-bg)] text-[var(--color-status-neutral)] border-[var(--color-border-default)]",
    Icon: MinusCircle,
  },
};

/**
 * Accessible status indicator badge pairing semantic color with a non-color icon and text label.
 */
export function StatusBadge({
  status = "neutral",
  className,
  children,
  ...props
}: StatusBadgeProps) {
  const { classes, Icon } = statusConfig[status];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-caption font-semibold leading-none",
        classes,
        className
      )}
      {...props}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </span>
  );
}
