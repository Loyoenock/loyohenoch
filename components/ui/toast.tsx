"use client";

import * as React from "react";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Info,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type ToastVariant = "success" | "error" | "warning" | "info";

export interface ToastInput {
  title: string;
  description?: string;
  variant?: ToastVariant;
  durationMs?: number;
}

interface ToastItem extends ToastInput {
  id: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  toast: (input: ToastInput) => void;
  dismiss: (id: string) => void;
}

const ToastContext = React.createContext<ToastContextValue | null>(null);

const toastVariantConfig: Record<
  ToastVariant,
  { iconBg: string; border: string; Icon: React.ComponentType<{ className?: string }> }
> = {
  success: {
    iconBg: "bg-[var(--color-status-success)] text-white",
    border: "border-[#A7E6CD]",
    Icon: CheckCircle2,
  },
  error: {
    iconBg: "bg-[var(--color-status-error)] text-white",
    border: "border-[#FECACA]",
    Icon: AlertCircle,
  },
  warning: {
    iconBg: "bg-[var(--color-status-warning)] text-white",
    border: "border-[#FDE68A]",
    Icon: AlertTriangle,
  },
  info: {
    iconBg: "bg-[var(--brand-primary)] text-white",
    border: "border-[#D6CCFF]",
    Icon: Info,
  },
};

/**
 * Provides accessible toast notifications with screen-reader announcement and dismissal.
 */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<ToastItem[]>([]);

  const dismiss = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toast = React.useCallback(
    ({ title, description, variant = "info", durationMs = 5000 }: ToastInput) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, title, description, variant }]);
      if (durationMs > 0) {
        setTimeout(() => {
          dismiss(id);
        }, durationMs);
      }
    },
    [dismiss]
  );

  return (
    <ToastContext.Provider value={{ toast, dismiss }}>
      {children}
      <div
        aria-live="polite"
        aria-relevant="additions text"
        className="pointer-events-none fixed bottom-4 right-4 z-50 flex w-full max-w-sm flex-col gap-3 px-4 sm:px-0"
      >
        {toasts.map((item) => {
          const { iconBg, border, Icon } = toastVariantConfig[item.variant];
          return (
            <div
              key={item.id}
              role="status"
              className={cn(
                "pointer-events-auto flex items-start gap-3 rounded-[var(--radius-lg)] border bg-[var(--color-bg-secondary)] p-4 shadow-[var(--elevation-3)]",
                border
              )}
            >
              <span
                className={cn(
                  "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full",
                  iconBg
                )}
                aria-hidden="true"
              >
                <Icon className="h-4 w-4" />
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-small font-semibold text-[var(--color-text-primary)]">
                  {item.title}
                </p>
                {item.description && (
                  <p className="mt-0.5 text-caption text-[var(--color-text-secondary)]">
                    {item.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismiss(item.id)}
                aria-label="Dismiss notification"
                className="rounded-[var(--radius-sm)] p-1 text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-muted)] hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return ctx;
}
