import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Programmatically associated field label */
  label?: string;
  /** Optional supporting helper text */
  helperText?: string;
  /** Validation error message */
  error?: string;
  /** Optional leading icon element */
  leadingIcon?: React.ReactNode;
}

/**
 * Accessible text/email/password input with label, helper text, and error state.
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type = "text",
      id,
      label,
      helperText,
      error,
      leadingIcon,
      disabled,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const helperId = helperText ? `${inputId}-helper` : undefined;
    const errorId = error ? `${inputId}-error` : undefined;
    const describedBy =
      [errorId, helperId].filter(Boolean).join(" ") || undefined;

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="text-small font-medium text-[var(--color-text-primary)]"
          >
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {leadingIcon && (
            <span
              className="pointer-events-none absolute left-3.5 text-[var(--color-text-secondary)]"
              aria-hidden="true"
            >
              {leadingIcon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            type={type}
            disabled={disabled}
            aria-invalid={error ? "true" : undefined}
            aria-describedby={describedBy}
            className={cn(
              "flex h-11 w-full rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)] px-3.5 py-2 text-small text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] transition-colors",
              "border-[var(--color-border-default)] hover:border-[var(--brand-slate)]",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] focus-visible:border-[var(--color-border-focus)]",
              "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-[var(--color-bg-muted)]",
              "read-only:bg-[var(--color-bg-muted)]",
              error &&
                "border-[var(--color-status-error)] focus-visible:ring-[var(--color-status-error)]",
              leadingIcon && "pl-10",
              className
            )}
            {...props}
          />
        </div>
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

Input.displayName = "Input";
