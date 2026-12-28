import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Programmatically associated field label */
  label?: string;
  /** Optional supporting helper text */
  helperText?: string;
  /** Validation error message */
  error?: string;
}

/**
 * Accessible multi-line textarea with label, helper text, and error state.
 */
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, id, label, helperText, error, disabled, ...props }, ref) => {
    const generatedId = React.useId();
    const textareaId = id ?? generatedId;
    const helperId = helperText ? `${textareaId}-helper` : undefined;
    const errorId = error ? `${textareaId}-error` : undefined;
    const describedBy =
      [errorId, helperId].filter(Boolean).join(" ") || undefined;

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label
            htmlFor={textareaId}
            className="text-small font-medium text-[var(--color-text-primary)]"
          >
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          disabled={disabled}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={describedBy}
          className={cn(
            "flex min-h-[112px] w-full rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)] px-3.5 py-2.5 text-small text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] transition-colors",
            "border-[var(--color-border-default)] hover:border-[var(--brand-slate)]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] focus-visible:border-[var(--color-border-focus)]",
            "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-[var(--color-bg-muted)]",
            error &&
              "border-[var(--color-status-error)] focus-visible:ring-[var(--color-status-error)]",
            className
          )}
          {...props}
        />
        {error && (
          <p
            id={errorId}
            role="alert"
            className="text-caption font-medium text-[var(--color-status-error)]"
          >
            {error}
          </p>
        )}
        {helperText && !error && (
          <p
            id={helperId}
            className="text-caption text-[var(--color-text-secondary)]"
          >
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
