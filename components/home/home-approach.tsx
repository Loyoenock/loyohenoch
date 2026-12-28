import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";

interface ProcessStage {
  number: string;
  title: string;
  description: string;
  accent: "purple" | "mint";
}

const processStages: ProcessStage[] = [
  {
    number: "01",
    title: "Understand",
    description: "Explore needs and opportunities.",
    accent: "purple",
  },
  {
    number: "02",
    title: "Conceptualise",
    description: "Shape ideas into strategies.",
    accent: "mint",
  },
  {
    number: "03",
    title: "Design",
    description: "Create exceptional experiences.",
    accent: "purple",
  },
  {
    number: "04",
    title: "Engineer",
    description: "Build with precision and purpose.",
    accent: "purple",
  },
  {
    number: "05",
    title: "Launch",
    description: "Deliver and optimise.",
    accent: "mint",
  },
];

/**
 * Five-stage working process section on a dark architectural surface (SPEC-002 Section 10).
 */
export function HomeApproach() {
  return (
    <Section
      surface="dark"
      aria-labelledby="home-approach-heading"
      className="relative overflow-hidden py-16 md:py-20"
    >
      {/* Subordinate architectural purple ribbon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_90%,rgba(95,57,255,0.22),transparent_60%)]"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left intro */}
          <div className="lg:col-span-4 flex flex-col items-start gap-4">
            <span className="text-caption font-bold uppercase tracking-widest text-[var(--color-text-inverse-muted)]">
              MY APPROACH
            </span>

            <h2 id="home-approach-heading" className="text-h1 text-white">
              From idea
              <br />
              to <span className="text-[var(--brand-secondary)]">impact.</span>
            </h2>

            <p className="text-small text-[var(--color-text-inverse-muted)]">
              A proven process that turns ideas into reliable, scalable and
              successful digital solutions.
            </p>

            <Link
              href="/about#process"
              className="mt-2 inline-flex items-center gap-2 border-b border-white/40 pb-1 text-small font-semibold text-white transition-colors hover:border-[var(--brand-secondary)] hover:text-[var(--brand-secondary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-secondary)] rounded-[var(--radius-sm)]"
            >
              <span>Discover My Process</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Right 5 process stages */}
          <ol className="lg:col-span-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4 pt-2">
            {processStages.map((stage, index) => (
              <li
                key={stage.number}
                className="relative flex flex-row lg:flex-col items-start gap-4 lg:gap-3"
              >
                <div className="flex items-center w-auto lg:w-full">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 text-caption font-bold text-white ${
                      stage.accent === "mint"
                        ? "border-[var(--brand-secondary)] bg-[var(--brand-secondary)]/15"
                        : "border-[var(--brand-primary)] bg-[var(--brand-primary)]/20"
                    }`}
                  >
                    {stage.number}
                  </span>
                  {index < processStages.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:block ml-2 h-px flex-1 bg-white/20"
                    />
                  )}
                </div>

                <div>
                  <h3 className="font-[family-name:var(--font-inter)] text-body font-semibold text-white">
                    {stage.title}
                  </h3>
                  <p className="mt-1 text-caption text-[var(--color-text-inverse-muted)]">
                    {stage.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
