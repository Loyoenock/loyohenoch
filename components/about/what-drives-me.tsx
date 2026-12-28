import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Laptop,
  Lightbulb,
  TrendingUp,
  Users,
} from "lucide-react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";

interface ProfessionalValueItem {
  title: string;
  description: string;
  Icon: React.ComponentType<{ className?: string }>;
}

const professionalValues: ProfessionalValueItem[] = [
  {
    title: "Creativity",
    description: "Bringing fresh ideas to life.",
    Icon: Lightbulb,
  },
  {
    title: "Technical Excellence",
    description: "Building reliable and scalable solutions.",
    Icon: Laptop,
  },
  {
    title: "Collaboration",
    description: "Working together for greater impact.",
    Icon: Users,
  },
  {
    title: "Continuous Growth",
    description: "Always learning, always improving.",
    Icon: TrendingUp,
  },
];

/**
 * Dark What Drives Me section presenting the four core professional values (SPEC-003 Section 10).
 */
export function WhatDrivesMe() {
  return (
    <Section
      surface="dark"
      aria-labelledby="what-drives-me-heading"
      className="relative overflow-hidden py-16 md:py-20"
    >
      {/* Subordinate sweeping purple architectural backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_85%,rgba(95,57,255,0.28),transparent_60%)]"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left intro */}
          <div className="lg:col-span-4 flex flex-col items-start gap-4">
            <div className="flex items-center gap-3 w-48">
              <span className="text-caption font-bold uppercase tracking-widest text-[var(--color-text-inverse-muted)] whitespace-nowrap">
                WHAT DRIVES ME
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-white/25" />
            </div>

            <h2 id="what-drives-me-heading" className="text-h1 text-white">
              Turning ideas{" "}
              <br />
              into <span className="text-[var(--brand-secondary)]">impact.</span>
            </h2>

            <p className="text-small text-[var(--color-text-inverse-muted)]">
              I combine creativity with technical expertise to build solutions
              that make a difference.
            </p>

            <Link
              href="/work"
              className="mt-2 inline-flex items-center gap-2 border-b-2 border-[var(--brand-secondary)] pb-1 text-small font-semibold text-white transition-colors hover:text-[var(--brand-secondary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-secondary)] rounded-[var(--radius-sm)]"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Right 4 value columns */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 pt-2">
            {professionalValues.map((value, idx) => {
              const Icon = value.Icon;
              return (
                <div
                  key={value.title}
                  className={`flex flex-col items-start gap-2.5 ${
                    idx > 0
                      ? "border-t border-white/15 pt-5 sm:border-t-0 sm:pt-0 lg:border-l lg:border-white/15 lg:pl-5"
                      : ""
                  } ${idx < professionalValues.length - 1 ? "lg:pr-5" : ""}`}
                >
                  <Icon
                    className="h-6 w-6 text-white"
                    aria-hidden="true"
                  />
                  <h3 className="font-[family-name:var(--font-inter)] text-small font-bold text-white">
                    {value.title}
                  </h3>
                  <p className="text-caption text-[var(--color-text-inverse-muted)]">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
