import React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";

import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { FeaturedProject } from "@/components/portfolio/featured-project";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { DashboardMetricCard } from "@/components/admin/dashboard-metric-card";
import { RecentEnquiriesCard } from "@/components/admin/recent-enquiries-card";
import { HeroFallback } from "@/three/HeroFallback";
import { heroConfig } from "@/three/hero-config";
import { FolderKanban } from "lucide-react";

async function expectNoA11yViolations(container: HTMLElement) {
  const results = await axe.run(container);
  expect(results.violations).toEqual([]);
}

describe("Public Layout, CMS Foundation, and 3D Fallback (SPEC-001)", () => {
  it("renders SiteHeader with navigation links, active indicator, and accessible mobile menu", async () => {
    const user = userEvent.setup();
    const { container } = render(<SiteHeader currentPath="/work" />);

    expect(screen.getByText("LOYOHENOCH")).toBeInTheDocument();
    const workLink = screen.getByRole("link", { name: "Work" });
    expect(workLink).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Contact" })).toBeInTheDocument();

    const menuButton = screen.getByRole("button", { name: /open navigation menu/i });
    await user.click(menuButton);

    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await expectNoA11yViolations(container);
  });

  it("renders SiteFooter with dynamic current year and configurable social links", async () => {
    const currentYear = new Date().getFullYear();
    const { container } = render(
      <SiteFooter
        socialLinks={[
          { label: "LinkedIn", href: "https://linkedin.com", platform: "linkedin" },
          { label: "GitHub", href: "https://github.com", platform: "github" },
        ]}
      />
    );

    expect(screen.getByText(/Digital Designer/i)).toBeInTheDocument();
    expect(screen.getByText(new RegExp(`© ${currentYear} LoyohEnoch`, "i"))).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
      "href",
      "https://linkedin.com"
    );

    await expectNoA11yViolations(container);
  });

  it("renders FeaturedProject from supplied props", async () => {
    const { container } = render(
      <FeaturedProject
        label="Featured Project"
        title="Sample Platform"
        description="A modular digital product architecture."
        imageSrc="/next.svg"
        imageAlt="Sample Platform preview"
        href="/work/sample-platform"
      />
    );

    expect(screen.getByText("Featured Project")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Sample Platform" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /view case study/i })).toHaveAttribute(
      "href",
      "/work/sample-platform"
    );

    await expectNoA11yViolations(container);
  });

  it("renders CMS AdminSidebar, DashboardMetricCard, and RecentEnquiriesCard", async () => {
    const { container } = render(
      <div className="flex">
        <AdminSidebar currentPath="/admin" />
        <main>
          <DashboardMetricCard
            icon={<FolderKanban className="h-5 w-5" aria-hidden="true" />}
            value="12"
            label="Projects"
          />
          <RecentEnquiriesCard
            items={[
              {
                id: "1",
                initials: "JD",
                name: "Jane Doe",
                context: "Project Enquiry",
                status: "info",
                statusLabel: "New",
                relativeTime: "2h ago",
              },
            ]}
          />
        </main>
      </div>
    );

    expect(screen.getByRole("link", { name: "Dashboard" })).toHaveAttribute(
      "aria-current",
      "page"
    );
    expect(screen.getByText("12")).toBeInTheDocument();
    expect(screen.getAllByText("Projects").length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText("Jane Doe")).toBeInTheDocument();
    expect(screen.getByText("New")).toBeInTheDocument();

    await expectNoA11yViolations(container);
  });

  it("provides single-GLB heroConfig and accessible HeroFallback", async () => {
    expect(heroConfig.modelPath).toMatch(/\.glb$/);
    expect(heroConfig.fallbackImagePath).toBeTruthy();

    const { container } = render(<HeroFallback />);
    expect(screen.getByText(/Design\./i)).toBeInTheDocument();
    expect(screen.getByText(/Engineering\./i)).toBeInTheDocument();
    expect(screen.getByText(/Innovation\./i)).toBeInTheDocument();

    await expectNoA11yViolations(container);
  });
});
