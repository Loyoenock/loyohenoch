import React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import axe from "axe-core";

import { ExpertiseHero } from "@/components/expertise/expertise-hero";
import { MyExpertise } from "@/components/expertise/my-expertise";
import { TechnicalSkills } from "@/components/expertise/technical-skills";
import { ExpertiseCollaboration } from "@/components/expertise/expertise-collaboration";
import {
  getExpertiseDisciplines,
  getTechnicalSkills,
  getCollaborationServices,
} from "@/features/expertise/data";
import ExpertisePage from "@/app/expertise/page";

async function expectNoA11yViolations(container: HTMLElement) {
  const results = await axe.run(container);
  expect(results.violations).toEqual([]);
}

describe("SPEC-004 Expertise Page", () => {
  it("renders ExpertiseHero with active Expertise nav, H1, and intro", async () => {
    const { container } = render(<ExpertiseHero />);

    expect(screen.getByRole("link", { name: "Expertise" })).toHaveAttribute(
      "aria-current",
      "page"
    );
    expect(screen.getByText("EXPERTISE")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 1, name: /Skills that build solutions\./i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/A multidisciplinary skill set spanning design, development and innovation/i)
    ).toBeInTheDocument();

    await expectNoA11yViolations(container);
  });

  it("renders MyExpertise with three disciplines and their skill lists", async () => {
    const disciplines = getExpertiseDisciplines();
    const { container } = render(<MyExpertise disciplines={disciplines} />);

    expect(
      screen.getByRole("heading", {
        name: /Bridging creativity, technology and innovation\./i,
      })
    ).toBeInTheDocument();

    expect(screen.getByRole("heading", { name: "Design" })).toBeInTheDocument();
    expect(screen.getByText("Brand Design")).toBeInTheDocument();
    expect(screen.getByText("UX/UI Design")).toBeInTheDocument();
    expect(screen.getByText("Visual Communication")).toBeInTheDocument();
    expect(screen.getByText("Digital Product Design")).toBeInTheDocument();

    expect(screen.getByRole("heading", { name: "Engineering" })).toBeInTheDocument();
    expect(screen.getByText("Web Development")).toBeInTheDocument();
    expect(screen.getByText("Full-Stack Engineering")).toBeInTheDocument();
    expect(screen.getByText("APIs & Integrations")).toBeInTheDocument();
    expect(screen.getByText("Database Architecture")).toBeInTheDocument();

    expect(screen.getByRole("heading", { name: "Innovation" })).toBeInTheDocument();
    expect(screen.getByText("AI Integration")).toBeInTheDocument();
    expect(screen.getByText("Automation")).toBeInTheDocument();
    expect(screen.getByText("Emerging Tech")).toBeInTheDocument();
    expect(screen.getByText("Smart Solutions")).toBeInTheDocument();

    await expectNoA11yViolations(container);
  });

  it("renders TechnicalSkills with Tools I Use, /work CTA, and all 10 technologies", async () => {
    const skills = getTechnicalSkills();
    const { container } = render(<TechnicalSkills skills={skills} />);

    expect(screen.getByRole("heading", { name: "Tools I Use" })).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Explore My Work/i })
    ).toHaveAttribute("href", "/work");

    const expectedTools = [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Three.js",
      "React Three Fiber",
      "GSAP",
      "Motion",
      "Zod",
    ];
    expectedTools.forEach((tool) => {
      expect(
        screen.getByText(tool, { selector: "span" })
      ).toBeInTheDocument();
    });

    await expectNoA11yViolations(container);
  });

  it("renders ExpertiseCollaboration with 4 services, brand statement, and /contact CTA", async () => {
    const services = getCollaborationServices();
    const { container } = render(
      <ExpertiseCollaboration services={services} />
    );

    expect(
      screen.getByRole("heading", {
        name: /Ready to turn ideas into reality\?/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Get in Touch/i })
    ).toHaveAttribute("href", "/contact");

    const listItems = screen.getAllByRole("listitem").map((el) => el.textContent);
    expect(listItems).toEqual([
      "Custom Web Solutions",
      "AI Automation",
      "Brand & Graphics Design",
      "Digital Consulting",
    ]);

    expect(screen.getByText(/Design\./i)).toBeInTheDocument();
    expect(screen.getByText(/Engineer\./i)).toBeInTheDocument();
    expect(screen.getByText(/Innovate\./i)).toBeInTheDocument();

    await expectNoA11yViolations(container);
  });

  it(
    "renders full ExpertisePage without accessibility violations",
    async () => {
      const { container } = render(<ExpertisePage />);
      expect(
        screen.getByRole("heading", {
          level: 1,
          name: /Skills that build solutions\./i,
        })
      ).toBeInTheDocument();
      expect(screen.getByRole("link", { name: "Privacy" })).toHaveAttribute(
        "href",
        "/privacy"
      );
      await expectNoA11yViolations(container);
    },
    15000
  );
});
