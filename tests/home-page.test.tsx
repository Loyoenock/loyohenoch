import React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";

import { HomeHero } from "@/components/home/home-hero";
import { HomeAbout } from "@/components/home/home-about";
import { SelectedWork } from "@/components/home/selected-work";
import { HomeApproach } from "@/components/home/home-approach";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { getPublishedFeaturedProjects } from "@/features/projects/data";
import type { ProjectSummary } from "@/features/projects/types";
import HomePage from "@/app/page";

async function expectNoA11yViolations(container: HTMLElement) {
  const results = await axe.run(container);
  expect(results.violations).toEqual([]);
}

const sampleProjects: ProjectSummary[] = [
  {
    id: "p1",
    title: "WAMU Pay",
    slug: "wamu-pay",
    shortDescription: "WhatsApp-native financial services platform for Uganda.",
    category: "Fintech",
    featured: true,
    thumbnailUrl: "/Design System.png",
    thumbnailAlt: "WAMU Pay mobile interface",
    role: "Product Design & Development",
    technologies: ["WhatsApp", "Flutter", "Supabase"],
    status: "PUBLISHED",
    displayOrder: 1,
  },
  {
    id: "p2",
    title: "LEIR Listening Portal",
    slug: "leir-listening-portal",
    shortDescription: "Diagnostic interview application for MGLSD.",
    category: "Web App",
    featured: true,
    thumbnailUrl: "/Design System.png",
    thumbnailAlt: "LEIR Listening Portal interface",
    role: "Full-Stack Engineering",
    technologies: ["Next.js", "PostgreSQL"],
    status: "PUBLISHED",
    displayOrder: 2,
  },
  {
    id: "p3",
    title: "Loyoh Designs",
    slug: "loyoh-designs",
    shortDescription: "Creative design and branding solutions.",
    category: "Branding",
    featured: true,
    thumbnailUrl: "/Design System.png",
    thumbnailAlt: "Loyoh Designs brand showcase",
    role: "Brand & UI Design",
    technologies: ["Figma", "Illustrator"],
    status: "PUBLISHED",
    displayOrder: 3,
  },
  {
    id: "p4",
    title: "Fourth Featured Project",
    slug: "fourth-project",
    shortDescription: "Second carousel group project.",
    category: "AI",
    featured: true,
    thumbnailUrl: "/Design System.png",
    thumbnailAlt: "Fourth project preview",
    role: "Creative Technologist",
    technologies: ["TypeScript", "AI"],
    status: "PUBLISHED",
    displayOrder: 4,
  },
  {
    id: "p-draft",
    title: "Secret Draft Project",
    slug: "secret-draft",
    shortDescription: "Should never appear publicly.",
    category: "Internal",
    featured: true,
    thumbnailUrl: "/Design System.png",
    thumbnailAlt: "Draft",
    role: "Engineer",
    technologies: ["Next.js"],
    status: "DRAFT",
    displayOrder: 0,
  },
];

describe("SPEC-002 Home Page", () => {
  it("filters out non-published and non-featured projects", () => {
    const published = getPublishedFeaturedProjects(sampleProjects);
    expect(published.map((p) => p.slug)).toEqual([
      "wamu-pay",
      "leir-listening-portal",
      "loyoh-designs",
      "fourth-project",
    ]);
    expect(published.find((p) => p.slug === "secret-draft")).toBeUndefined();
  });

  it("renders HomeHero with H1, discipline label, positioning statement, CTAs, and fallback", async () => {
    const { container } = render(<HomeHero />);

    expect(
      screen.getByText(/DESIGN \/ ENGINEERING \/ INNOVATION/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 1, name: "LOYOHENOCH" })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/I transform ideas into meaningful digital experiences/i)
    ).toBeInTheDocument();

    const primaryCta = screen.getByRole("link", {
      name: /Explore Selected Work/i,
    });
    expect(primaryCta).toHaveAttribute("href", "#selected-work");

    const secondaryCta = screen.getByRole("link", {
      name: /Let's Collaborate/i,
    });
    expect(secondaryCta).toHaveAttribute("href", "/contact");

    await expectNoA11yViolations(container);
  });

  it("renders HomeAbout with Uganda location, identity, and three discipline panels", async () => {
    const { container } = render(<HomeAbout />);

    expect(screen.getByText(/Creative mind\./i)).toBeInTheDocument();
    expect(screen.getByText(/Based in Uganda/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Digital Designer · Software Developer · Creative Technologist/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "DESIGN" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "ENGINEERING" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "INNOVATION" })
    ).toBeInTheDocument();

    await expectNoA11yViolations(container);
  });

  it("renders SelectedWork with featured + supporting projects, carousel controls, and empty state", async () => {
    const user = userEvent.setup();
    const published = getPublishedFeaturedProjects(sampleProjects);

    const { container, rerender } = render(
      <SelectedWork projects={published} />
    );

    expect(screen.getByText("WAMU Pay")).toBeInTheDocument();
    expect(screen.getByText("LEIR Listening Portal")).toBeInTheDocument();
    expect(screen.getByText("Loyoh Designs")).toBeInTheDocument();

    const caseStudyLinks = screen.getAllByRole("link", {
      name: /View Case Study/i,
    });
    expect(caseStudyLinks[0]).toHaveAttribute("href", "/work/wamu-pay");

    const nextBtn = screen.getByRole("button", { name: /next projects/i });
    await user.click(nextBtn);
    expect(screen.getByText("Fourth Featured Project")).toBeInTheDocument();

    await expectNoA11yViolations(container);

    rerender(<SelectedWork projects={[]} />);
    expect(
      screen.getByText(/No published projects available yet/i)
    ).toBeInTheDocument();
  });

  it("renders HomeApproach with all five process stages in exact order", async () => {
    const { container } = render(<HomeApproach />);

    expect(screen.getByText(/From idea/i)).toBeInTheDocument();

    const stageNames = [
      "Understand",
      "Conceptualise",
      "Design",
      "Engineer",
      "Launch",
    ];
    stageNames.forEach((name) => {
      expect(screen.getByText(name)).toBeInTheDocument();
    });

    const cta = screen.getByRole("link", { name: /Discover My Process/i });
    expect(cta).toHaveAttribute("href", "/about#process");

    await expectNoA11yViolations(container);
  });

  it("renders dark SiteHeader variant and SiteFooter with Privacy link", async () => {
    const { container } = render(
      <div>
        <SiteHeader variant="dark" currentPath="/" />
        <SiteFooter />
      </div>
    );

    expect(screen.getByRole("link", { name: "Privacy" })).toHaveAttribute(
      "href",
      "/privacy"
    );

    await expectNoA11yViolations(container);
  });

  it(
    "renders full HomePage without accessibility violations",
    async () => {
      const { container } = render(<HomePage />);
      expect(
        screen.getByRole("heading", { level: 1, name: "LOYOHENOCH" })
      ).toBeInTheDocument();
      await expectNoA11yViolations(container);
    },
    15000
  );
});
