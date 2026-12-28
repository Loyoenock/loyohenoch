"use client";

import * as React from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  id?: string;
  label?: string;
  placeholder?: string;
  helperText?: string;
  error?: string;
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
}

/**
 * Accessible Select built on Radix UI Select with label, helper text, and error support.
 */
export function Select({
  id,
  label,
  placeholder = "Select option",
  helperText,
  error,
  options,
  value,
  defaultValue,
  onValueChange,
  disabled,
  className,
}: SelectProps) {
  const generatedId = React.useId();
  const selectId = id ?? generatedId;
  const labelId = label ? `${selectId}-label` : undefined;
  const helperId = helperText ? `${selectId}-helper` : undefined;
  const errorId = error ? `${selectId}-error` : undefined;
  const describedBy =
    [errorId, helperId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("flex flex-col gap-1.5 w-full", className)}>
      {label && (
        <label
          id={labelId}
          htmlFor={selectId}
          className="text-small font-medium text-[var(--color-text-primary)]"
        >
          {label}
        </label>
      )}
      <SelectPrimitive.Root
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        disabled={disabled}
      >
        <SelectPrimitive.Trigger
          id={selectId}
          aria-labelledby={labelId}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={describedBy}
          className={cn(
            "flex h-11 w-full items-center justify-between rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)] px-3.5 py-2 text-small text-[var(--color-text-primary)] transition-colors",
            "border-[var(--color-border-default)] hover:border-[var(--brand-slate)]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] focus-visible:border-[var(--color-border-focus)]",
            "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-[var(--color-bg-muted)]",
            "data-[placeholder]:text-[var(--color-text-secondary)]",
            error &&
              "border-[var(--color-status-error)] focus-visible:ring-[var(--color-status-error)]"
          )}
        >
          <SelectPrimitive.Value placeholder={placeholder} />
          <SelectPrimitive.Icon asChild>
            <ChevronDown
              className="h-4 w-4 text-[var(--color-text-secondary)] shrink-0"
              aria-hidden="true"
            />
          </SelectPrimitive.Icon>
        </SelectPrimitive.Trigger>
        <SelectPrimitive.Portal>
          <SelectPrimitive.Content
            position="popper"
            sideOffset={6}
            className="z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-bg-secondary)] p-1 shadow-[var(--elevation-3)]"
          >
            <SelectPrimitive.Viewport>
              {options.map((option) => (
                <SelectPrimitive.Item
                  key={option.value}
                  value={option.value}
                  disabled={option.disabled}
                  className="relative flex w-full cursor-pointer select-none items-center rounded-[var(--radius-sm)] py-2 pl-8 pr-3 text-small text-[var(--color-text-primary)] outline-none focus:bg-[var(--color-bg-muted)] data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
                >
                  <span className="absolute left-2.5 flex h-4 w-4 items-center justify-center">
                    <SelectPrimitive.ItemIndicator>
                      <Check
                        className="h-4 w-4 text-[var(--brand-primary)]"
                        aria-hidden="true"
                      />
                    </SelectPrimitive.ItemIndicator>
                  </span>
                  <SelectPrimitive.ItemText>
                    {option.label}
                  </SelectPrimitive.ItemText>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.Viewport>
          </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>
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
