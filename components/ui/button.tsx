import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-primary)] disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--color-interactive-primary)] text-white hover:bg-[var(--color-interactive-primary-hover)] active:translate-y-px rounded-[var(--radius-md)] shadow-[var(--elevation-1)]",
        secondary:
          "bg-[var(--color-interactive-secondary)] text-[var(--brand-off-black)] hover:bg-[var(--color-interactive-secondary-hover)] active:translate-y-px rounded-[var(--radius-md)] shadow-[var(--elevation-1)]",
        outline:
          "border border-[var(--color-border-default)] bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] hover:border-[var(--brand-off-black)] hover:bg-[var(--color-bg-muted)] rounded-[var(--radius-md)]",
        ghost:
          "bg-transparent text-[var(--color-text-primary)] hover:bg-[var(--color-bg-muted)] rounded-[var(--radius-md)]",
        link: "bg-transparent text-[var(--brand-primary)] underline-offset-4 hover:underline p-0 h-auto rounded-[var(--radius-sm)]",
        destructive:
          "bg-[var(--color-status-error)] text-white hover:bg-[#991B1B] active:translate-y-px rounded-[var(--radius-md)] shadow-[var(--elevation-1)]",
      },
      size: {
        sm: "h-9 px-3.5 text-sm",
        md: "h-11 px-5 text-sm",
        lg: "h-12 px-6 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Renders as child element via Radix Slot */
  asChild?: boolean;
  /** Displays a loading spinner and disables interaction */
  loading?: boolean;
  /** Appends a trailing arrow icon */
  showArrow?: boolean;
}

/**
 * Accessible Button component supporting primary, secondary, link, outline,
 * ghost, and destructive variants with loading and focus-visible states.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      loading = false,
      showArrow = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    const isDisabled = disabled || loading;

    if (asChild) {
      return (
        <Comp
          ref={ref}
          className={cn(
            buttonVariants({
              variant,
              size: variant === "link" ? undefined : size,
              className,
            })
          )}
          {...props}
        >
          {children}
        </Comp>
      );
    }

    return (
      <Comp
        ref={ref}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        className={cn(
          buttonVariants({
            variant,
            size: variant === "link" ? undefined : size,
            className,
          })
        )}
        {...props}
      >
        {loading && (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        )}
        <span>{children}</span>
        {showArrow && !loading && (
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        )}
      </Comp>
    );
  }
);

Button.displayName = "Button";

export { buttonVariants };
