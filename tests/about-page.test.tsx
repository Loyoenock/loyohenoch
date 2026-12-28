import React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import axe from "axe-core";

import { AboutHero } from "@/components/about/about-hero";
import { ProfessionalInfoStrip } from "@/components/about/professional-info-strip";
import { MyJourney } from "@/components/about/my-journey";
import { WhatDrivesMe } from "@/components/about/what-drives-me";
import { getPublicProfile } from "@/features/profile/data";
import AboutPage from "@/app/about/page";

async function expectNoA11yViolations(container: HTMLElement) {
  const results = await axe.run(container);
  expect(results.violations).toEqual([]);
}

describe("SPEC-003 About Page", () => {
  it("renders AboutHero with active About nav, H1, intro, and /contact CTA", async () => {
    const profile = getPublicProfile();
    const { container } = render(<AboutHero profile={profile} />);

    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute(
      "aria-current",
      "page"
    );
    expect(
      screen.getByRole("heading", { level: 1, name: /Creative mind\./i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /I am a digital designer and software developer passionate about building/i
      )
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Let's Collaborate/i })
    ).toHaveAttribute("href", "/contact");

    await expectNoA11yViolations(container);
  });

  it("renders ProfessionalInfoStrip with Uganda location, three roles, and purpose", async () => {
    const profile = getPublicProfile();
    const { container } = render(<ProfessionalInfoStrip profile={profile} />);

    expect(screen.getByText("Based in")).toBeInTheDocument();
    expect(screen.getByText("Uganda")).toBeInTheDocument();
    expect(
      screen.getByText(/Digital Designer · Software Developer · Creative Technologist/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Building digital for a better tomorrow/i)
    ).toBeInTheDocument();

    await expectNoA11yViolations(container);
  });

  it("renders MyJourney with /experience CTA and three discipline cards", async () => {
    const { container } = render(<MyJourney />);

    expect(
      screen.getByRole("heading", { name: /A journey of creativity, code/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /View My Experience/i })
    ).toHaveAttribute("href", "/experience");

    expect(screen.getByRole("heading", { name: "Design" })).toBeInTheDocument();
    expect(
      screen.getByText("Brand identity, UX/UI and visual communication.")
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "Engineering" })
    ).toBeInTheDocument();
    expect(
      screen.getByText("Web applications, databases and software systems.")
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "Innovation" })
    ).toBeInTheDocument();
    expect(
      screen.getByText("AI, automation and intelligent solutions.")
    ).toBeInTheDocument();

    await expectNoA11yViolations(container);
  });

  it("renders WhatDrivesMe with /work CTA and four professional values in order", async () => {
    const { container } = render(<WhatDrivesMe />);

    expect(
      screen.getByRole("heading", { name: /Turning ideas into impact\./i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Explore My Work/i })
    ).toHaveAttribute("href", "/work");

    const valueHeadings = screen
      .getAllByRole("heading", { level: 3 })
      .map((el) => el.textContent);

    expect(valueHeadings).toEqual([
      "Creativity",
      "Technical Excellence",
      "Collaboration",
      "Continuous Growth",
    ]);

    expect(
      screen.getByText("Bringing fresh ideas to life.")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Building reliable and scalable solutions.")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Working together for greater impact.")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Always learning, always improving.")
    ).toBeInTheDocument();

    await expectNoA11yViolations(container);
  });

  it(
    "renders full AboutPage without accessibility violations",
    async () => {
      const { container } = render(<AboutPage />);
      expect(
        screen.getByRole("heading", { level: 1, name: /Creative mind\./i })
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
