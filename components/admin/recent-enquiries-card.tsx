import * as React from "react";
import Link from "next/link";
import { ArrowRight, MoreVertical } from "lucide-react";
import { cn } from "@/lib/utils";
import { StatusBadge, type StatusVariant } from "@/components/ui/status-badge";

export interface EnquirySummaryItem {
  id: string;
  initials: string;
  name: string;
  context: string;
  status: StatusVariant;
  statusLabel: string;
  relativeTime: string;
}

export interface RecentEnquiriesCardProps {
  items: EnquirySummaryItem[];
  viewAllHref?: string;
  className?: string;
}

/**
 * Reusable CMS recent enquiries list pattern (SPEC-001 Section 11.1).
 */
export function RecentEnquiriesCard({
  items,
  viewAllHref = "/admin/enquiries",
  className,
}: RecentEnquiriesCardProps) {
  return (
    <section
      aria-label="Recent enquiries"
      className={cn(
        "rounded-[var(--radius-lg)] border border-[var(--color-border-default)] bg-[var(--color-bg-secondary)] p-4 shadow-[var(--elevation-1)]",
        className
      )}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 className="text-small font-semibold text-[var(--color-text-primary)]">
          Recent Enquiries
        </h3>
        <Link
          href={viewAllHref}
          className="inline-flex items-center gap-1 text-caption font-semibold text-[var(--brand-primary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] rounded-[var(--radius-sm)]"
        >
          <span>View all</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {items.length === 0 ? (
        <p className="py-6 text-center text-small text-[var(--color-text-secondary)]">
          No enquiries yet.
        </p>
      ) : (
        <ul className="divide-y divide-[var(--color-border-subtle)]">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-3 py-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-status-info-bg)] text-caption font-bold text-[var(--brand-primary)]"
                >
                  {item.initials}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-small font-medium text-[var(--color-text-primary)]">
                    {item.name}
                  </p>
                  <p className="truncate text-caption text-[var(--color-text-secondary)]">
                    {item.context}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <StatusBadge status={item.status}>
                  {item.statusLabel}
                </StatusBadge>
                <span className="text-caption text-[var(--color-text-secondary)]">
                  {item.relativeTime}
                </span>
                <button
                  type="button"
                  aria-label={`Actions for ${item.name}`}
                  className="rounded-[var(--radius-sm)] p-1 text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-muted)] hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] cursor-pointer"
                >
                  <MoreVertical className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
