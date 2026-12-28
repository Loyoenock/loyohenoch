import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { BrandMark } from "@/components/layout/brand-mark";
import { Container } from "@/components/layout/container";
import { CopyrightYear } from "@/components/layout/copyright-year";
import {
  defaultPublicNavItems,
  type NavItem,
} from "@/components/layout/nav-items";

export interface SocialLink {
  label: string;
  href: string;
  platform: "linkedin" | "github" | "youtube";
}

export interface SiteFooterProps {
  navItems?: NavItem[];
  socialLinks?: SocialLink[];
  className?: string;
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73Z" />
    </svg>
  );
}

const socialIcons = {
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  youtube: YouTubeIcon,
};

/**
 * Dark public portfolio footer with dynamic current year and configurable social links.
 */
export function SiteFooter({
  navItems = [...defaultPublicNavItems, { label: "Contact", href: "/contact" }],
  socialLinks = [],
  className,
}: SiteFooterProps) {
  return (
    <footer
      className={cn(
        "relative overflow-hidden bg-[var(--brand-off-black)] text-[var(--brand-off-white)] border-t border-[var(--color-border-inverse)]",
        className
      )}
    >
      <Container className="py-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-bold text-base tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-secondary)] rounded-[var(--radius-sm)]"
            >
              <BrandMark />
              <span className="font-[family-name:var(--font-inter)]">
                LOYOHENOCH
              </span>
            </Link>
            <p className="text-small text-[var(--color-text-inverse-muted)]">
              Digital Designer · Software Developer · Creative Technologist
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-small text-[var(--color-text-inverse-muted)] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-secondary)] rounded-[var(--radius-sm)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center justify-between gap-6 lg:justify-end">
            {socialLinks.length > 0 && (
              <ul className="flex items-center gap-3" aria-label="Social links">
                {socialLinks.map((social) => {
                  const Icon = socialIcons[social.platform];
                  return (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-border-inverse)] text-[var(--color-text-inverse-muted)] hover:border-[var(--brand-secondary)] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-secondary)]"
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}

            <div className="flex items-center gap-4 text-caption text-[var(--color-text-inverse-muted)]">
              <p>
                © <CopyrightYear /> LoyohEnoch. All rights reserved.
              </p>
              <Link
                href="/privacy"
                className="hover:text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-secondary)] rounded-[var(--radius-sm)]"
              >
                Privacy
              </Link>
            </div>
          </div>
        </div>
      </Container>

      {/* Subtle architectural corner accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -right-8 h-24 w-40 rotate-[-18deg] bg-gradient-to-tr from-[var(--brand-primary)]/40 to-[var(--brand-secondary)]/30"
      />
    </footer>
  );
}
