import * as React from "react";
import Link from "next/link";
import {
  FileText,
  FolderKanban,
  Image as ImageIcon,
  LayoutDashboard,
  Mail,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { BrandMark } from "@/components/layout/brand-mark";

export interface AdminNavItem {
  label: string;
  href: string;
  icon: "dashboard" | "projects" | "articles" | "media" | "enquiries" | "settings";
}

export const defaultAdminNavItems: AdminNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: "dashboard" },
  { label: "Projects", href: "/admin/projects", icon: "projects" },
  { label: "Articles", href: "/admin/insights", icon: "articles" },
  { label: "Media", href: "/admin/media", icon: "media" },
  { label: "Enquiries", href: "/admin/enquiries", icon: "enquiries" },
  { label: "Settings", href: "/admin/settings", icon: "settings" },
];

const iconMap = {
  dashboard: LayoutDashboard,
  projects: FolderKanban,
  articles: FileText,
  media: ImageIcon,
  enquiries: Mail,
  settings: Settings,
};

export interface AdminSidebarProps {
  currentPath?: string;
  items?: AdminNavItem[];
  className?: string;
}

/**
 * Dark CMS sidebar navigation visual foundation (SPEC-001 Section 11).
 * Presentation only; route access must be enforced server-side.
 */
export function AdminSidebar({
  currentPath = "/admin",
  items = defaultAdminNavItems,
  className,
}: AdminSidebarProps) {
  return (
    <aside
      aria-label="CMS administration navigation"
      className={cn(
        "flex w-full md:w-56 shrink-0 flex-col bg-[var(--brand-off-black)] text-[var(--brand-off-white)] p-4",
        className
      )}
    >
      <div className="mb-6 flex items-center gap-2.5 px-2">
        <BrandMark className="h-6 w-6" />
        <span className="font-[family-name:var(--font-inter)] text-small font-bold tracking-tight text-white">
          LOYOHENOCH
        </span>
      </div>

      <nav aria-label="CMS sections" className="flex-1">
        <ul className="flex flex-row flex-wrap md:flex-col gap-1">
          {items.map((item) => {
            const Icon = iconMap[item.icon];
            const isActive = currentPath === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-2.5 rounded-[var(--radius-md)] px-3 py-2 text-small font-medium transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-secondary)]",
                    isActive
                      ? "bg-[var(--brand-primary)] text-white font-semibold"
                      : "text-[var(--color-text-inverse-muted)] hover:bg-white/10 hover:text-white"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
