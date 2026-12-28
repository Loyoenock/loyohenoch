import * as React from "react";
import {
  FileText,
  FolderKanban,
  Mail,
  Users,
} from "lucide-react";
import {
  brandColors,
  typography,
  radii,
} from "@/lib/design-tokens";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { FeaturedProject } from "@/components/portfolio/featured-project";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { DashboardMetricCard } from "@/components/admin/dashboard-metric-card";
import { RecentEnquiriesCard } from "@/components/admin/recent-enquiries-card";
import { HeroFallback } from "@/three/HeroFallback";
import { InteractiveDemo } from "@/components/design-system/interactive-demo";

const colorSwatches = [
  { name: "Primary", hex: brandColors.primary },
  { name: "Secondary", hex: brandColors.secondary },
  { name: "Off-White", hex: brandColors.offWhite },
  { name: "Off-Black", hex: brandColors.offBlack },
  { name: "Slate", hex: brandColors.slate },
  { name: "Mist", hex: brandColors.mist },
];

export default function DesignSystemPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader currentPath="/design-system" />

      <main className="flex-1">
        {/* Hero */}
        <Section surface="dark" className="py-12 md:py-16">
          <Container>
            <div className="flex flex-col gap-4 max-w-3xl">
              <p className="text-caption uppercase tracking-[0.2em] text-[var(--color-text-inverse-muted)]">
                Foundations / Components / Digital Experience
              </p>
              <h1 className="text-display text-white">
                LOYOHENOCH —{" "}
                <span className="text-[var(--brand-secondary)]">
                  DESIGN SYSTEM
                </span>
              </h1>
              <p className="text-body text-[var(--color-text-inverse-muted)]">
                A consistent, scalable and distinctive design system for a
                premium portfolio and professional digital identity.
              </p>
            </div>
          </Container>
        </Section>

        {/* 01. Colours, 02. Typography, 03. Spacing & Grid */}
        <Section surface="light">
          <Container className="flex flex-col gap-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5 flex flex-col gap-4">
                <h2 className="text-caption font-bold uppercase tracking-widest text-[var(--color-text-secondary)]">
                  01. Colours
                </h2>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                  {colorSwatches.map((swatch) => (
                    <div key={swatch.name} className="flex flex-col gap-1.5">
                      <div
                        className="h-14 w-full rounded-[var(--radius-md)] border border-[var(--color-border-default)]"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span className="text-caption font-semibold text-[var(--color-text-primary)]">
                        {swatch.name}
                      </span>
                      <span className="text-caption text-[var(--color-text-secondary)]">
                        {swatch.hex}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-4">
                <h2 className="text-caption font-bold uppercase tracking-widest text-[var(--color-text-secondary)]">
                  02. Typography
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-display text-[var(--color-text-primary)]">
                      Aa
                    </p>
                    <p className="text-small font-semibold">Inter</p>
                    <p className="text-caption text-[var(--color-text-secondary)]">
                      Headings & Display
                    </p>
                  </div>
                  <div>
                    <p className="font-[family-name:var(--font-open-sans)] text-[40px] leading-[48px] text-[var(--color-text-primary)]">
                      Aa
                    </p>
                    <p className="text-small font-semibold">Open Sans</p>
                    <p className="text-caption text-[var(--color-text-secondary)]">
                      Body & UI Text
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-caption text-[var(--color-text-secondary)]">
                  {Object.entries(typography.scale).map(([key, val]) => (
                    <div key={key} className="flex justify-between">
                      <span className="capitalize font-medium text-[var(--color-text-primary)]">
                        {key}
                      </span>
                      <span>
                        {val.size.replace("px", "")}/{val.lineHeight.replace("px", "")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-3 flex flex-col gap-4">
                <h2 className="text-caption font-bold uppercase tracking-widest text-[var(--color-text-secondary)]">
                  03. Spacing & Grid
                </h2>
                <p className="text-small text-[var(--color-text-secondary)]">
                  8px base unit · 12 column grid · 1200px max width
                </p>
                <div className="grid grid-cols-12 gap-1 h-16">
                  {Array.from({ length: 12 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="rounded-[2px] bg-[var(--brand-mist)]/60"
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* 04. Shapes & Elevation + 05. Core Components */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4 flex flex-col gap-4">
                <h2 className="text-caption font-bold uppercase tracking-widest text-[var(--color-text-secondary)]">
                  04. Shapes & Elevation
                </h2>
                <div className="flex items-center gap-3">
                  {Object.entries(radii).map(([key, val]) => (
                    <div
                      key={key}
                      className="flex h-12 w-12 items-center justify-center border border-[var(--color-border-default)] bg-[var(--color-bg-secondary)] text-caption font-medium shadow-[var(--elevation-2)]"
                      style={{ borderRadius: val }}
                    >
                      {val}
                    </div>
                  ))}
                </div>
                <p className="text-caption text-[var(--color-text-secondary)]">
                  Radii: 4px – 16px · Elevation levels: 1 – 4
                </p>
              </div>

              <div className="lg:col-span-8 flex flex-col gap-4">
                <h2 className="text-caption font-bold uppercase tracking-widest text-[var(--color-text-secondary)]">
                  05. Core Components
                </h2>
                <InteractiveDemo />
              </div>
            </div>

            {/* 06. Featured Project & 08. 3D Art Direction */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6 flex flex-col gap-4">
                <h2 className="text-caption font-bold uppercase tracking-widest text-[var(--color-text-secondary)]">
                  06. Featured Project Pattern
                </h2>
                <FeaturedProject
                  label="Featured Project"
                  title="Modular Platform Architecture"
                  description="Editorial project showcase populated dynamically from portfolio data."
                  imageSrc="/Design System.png"
                  imageAlt="LOYOHENOCH Design System Board preview"
                  href="/work"
                />
              </div>

              <div className="lg:col-span-6 flex flex-col gap-4">
                <h2 className="text-caption font-bold uppercase tracking-widest text-[var(--color-text-secondary)]">
                  08. 3D Art Direction & Fallback
                </h2>
                <HeroFallback />
              </div>
            </div>

            {/* 07. CMS Admin Interface */}
            <div className="flex flex-col gap-4">
              <h2 className="text-caption font-bold uppercase tracking-widest text-[var(--color-text-secondary)]">
                07. CMS Admin Interface Foundation
              </h2>
              <div className="flex flex-col md:flex-row overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border-default)] bg-[var(--color-bg-primary)] shadow-[var(--elevation-2)]">
                <AdminSidebar currentPath="/admin" />
                <div className="flex-1 p-6 flex flex-col gap-6">
                  <div>
                    <h3 className="text-h3 text-[var(--color-text-primary)]">
                      Dashboard
                    </h3>
                    <p className="text-caption text-[var(--color-text-secondary)]">
                      Overview of your portfolio (sample visual foundation)
                    </p>
                  </div>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <DashboardMetricCard
                      icon={<FolderKanban className="h-5 w-5" aria-hidden="true" />}
                      value="12"
                      label="Projects"
                    />
                    <DashboardMetricCard
                      icon={<FileText className="h-5 w-5" aria-hidden="true" />}
                      value="28"
                      label="Articles"
                    />
                    <DashboardMetricCard
                      icon={<Users className="h-5 w-5" aria-hidden="true" />}
                      value="1.2K"
                      label="Visitors"
                    />
                    <DashboardMetricCard
                      icon={<Mail className="h-5 w-5" aria-hidden="true" />}
                      value="24"
                      label="Enquiries"
                    />
                  </div>
                  <RecentEnquiriesCard
                    items={[
                      {
                        id: "sample-1",
                        initials: "JD",
                        name: "Sample Enquiry",
                        context: "Project Enquiry",
                        status: "info",
                        statusLabel: "New",
                        relativeTime: "2h ago",
                      },
                    ]}
                  />
                </div>
              </div>
            </div>
          </Container>
        </Section>
      </main>

      <SiteFooter />
    </div>
  );
}
