"use client";

import * as React from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { BrandMark } from "@/components/layout/brand-mark";
import { Container } from "@/components/layout/container";
import {
  defaultPublicNavItems,
  type NavItem,
} from "@/components/layout/nav-items";

export { defaultPublicNavItems, type NavItem };

export interface SiteHeaderProps {
  currentPath?: string;
  navItems?: NavItem[];
  contactHref?: string;
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Public portfolio navigation header with active indicator and accessible mobile drawer.
 */
export function SiteHeader({
  currentPath = "/",
  navItems = defaultPublicNavItems,
  contactHref = "/contact",
  variant = "light",
  className,
}: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const isDark = variant === "dark";

  return (
    <header
      className={cn(
        "z-40 transition-colors",
        isDark
          ? "relative bg-transparent text-white"
          : "sticky top-0 border-b border-[var(--color-border-default)] bg-[var(--color-bg-primary)]/95 backdrop-blur-sm",
        className
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className={cn(
            "inline-flex items-center gap-2.5 font-semibold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] rounded-[var(--radius-sm)]",
            isDark ? "text-white" : "text-[var(--color-text-primary)]"
          )}
        >
          <BrandMark />
          <span className="font-[family-name:var(--font-inter)] text-base font-bold tracking-tight">
            LOYOHENOCH
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6"
        >
          <ul className="flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = currentPath === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "text-small font-medium transition-colors py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] rounded-[var(--radius-sm)]",
                      isActive
                        ? isDark
                          ? "text-white font-semibold underline underline-offset-8 decoration-2 decoration-[var(--brand-secondary)]"
                          : "text-[var(--brand-primary)] font-semibold underline underline-offset-8 decoration-2"
                        : isDark
                          ? "text-[var(--color-text-inverse-muted)] hover:text-white"
                          : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href={contactHref}
            aria-current={currentPath === contactHref ? "page" : undefined}
            className={cn(
              "inline-flex h-9 items-center justify-center px-3 text-small font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]",
              isDark
                ? "text-white border-b-2 border-[var(--brand-secondary)] hover:text-[var(--brand-secondary)]"
                : "rounded-[var(--radius-md)] border border-[var(--brand-secondary)] bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] hover:bg-[var(--brand-secondary)] hover:text-[var(--brand-off-black)]"
            )}
          >
            Contact
          </Link>
        </nav>

        {/* Mobile Navigation Trigger */}
        <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
          <Dialog.Trigger asChild>
            <button
              type="button"
              aria-label="Open navigation menu"
              className={cn(
                "inline-flex md:hidden h-10 w-10 items-center justify-center rounded-[var(--radius-md)] border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] cursor-pointer",
                isDark
                  ? "border-white/20 bg-white/10 text-white hover:bg-white/20"
                  : "border-[var(--color-border-default)] bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] hover:bg-[var(--color-bg-muted)]"
              )}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </Dialog.Trigger>

          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50" />
            <Dialog.Content
              aria-label="Mobile navigation"
              className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xs flex-col bg-[var(--color-bg-primary)] p-6 shadow-[var(--elevation-4)] focus:outline-none"
            >
              <div className="flex items-center justify-between border-b border-[var(--color-border-default)] pb-4">
                <Dialog.Title className="inline-flex items-center gap-2 font-bold text-base text-[var(--color-text-primary)]">
                  <BrandMark className="h-6 w-6" />
                  <span>LOYOHENOCH</span>
                </Dialog.Title>
                <Dialog.Close asChild>
                  <button
                    type="button"
                    aria-label="Close navigation menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-muted)] hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] cursor-pointer"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </Dialog.Close>
              </div>

              <nav aria-label="Mobile primary navigation" className="mt-6 flex-1">
                <ul className="flex flex-col gap-2">
                  {[...navItems, { label: "Contact", href: contactHref }].map(
                    (item) => {
                      const isActive = currentPath === item.href;
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            aria-current={isActive ? "page" : undefined}
                            className={cn(
                              "flex w-full items-center rounded-[var(--radius-md)] px-3 py-2.5 text-body font-medium transition-colors",
                              isActive
                                ? "bg-[var(--brand-primary)] text-white"
                                : "text-[var(--color-text-primary)] hover:bg-[var(--color-bg-muted)]"
                            )}
                          >
                            {item.label}
                          </Link>
                        </li>
                      );
                    }
                  )}
                </ul>
              </nav>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </Container>
    </header>
  );
}
