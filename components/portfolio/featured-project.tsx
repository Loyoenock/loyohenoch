import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FeaturedProjectProps {
  label?: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
  ctaLabel?: string;
  className?: string;
}

/**
 * Reusable editorial featured project presentation pattern (SPEC-001 Section 10.3).
 * All project data is supplied via props rather than hardcoded.
 */
export function FeaturedProject({
  label = "Featured Project",
  title,
  description,
  imageSrc,
  imageAlt,
  href,
  ctaLabel = "View Case Study",
  className,
}: FeaturedProjectProps) {
  return (
    <article
      className={cn(
        "grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center rounded-[var(--radius-lg)] border border-[var(--color-border-default)] bg-[var(--color-bg-secondary)] p-5 shadow-[var(--elevation-2)]",
        className
      )}
    >
      <div className="md:col-span-6 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-muted)] aspect-[16/10]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageSrc}
          alt={imageAlt}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="md:col-span-6 flex flex-col items-start gap-3">
        <span className="text-caption font-semibold uppercase tracking-wider text-[var(--brand-primary)]">
          {label}
        </span>
        <h3 className="text-h2 text-[var(--color-text-primary)]">{title}</h3>
        <p className="text-body text-[var(--color-text-secondary)]">
          {description}
        </p>
        <Link
          href={href}
          className="mt-1 inline-flex items-center gap-2 text-small font-semibold text-[var(--brand-primary)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] rounded-[var(--radius-sm)]"
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
