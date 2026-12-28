import * as React from "react";
import Link from "next/link";
import { ArrowRight, Cpu, Monitor, PenTool } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { cn } from "@/lib/utils";

interface JourneyDiscipline {
  title: string;
  description: string;
  accentClass: string;
  visualGradient: string;
  Icon: React.ComponentType<{ className?: string }>;
}

const journeyDisciplines: JourneyDiscipline[] = [
  {
    title: "Design",
    description: "Brand identity, UX/UI and visual communication.",
    accentClass: "border-b-[3px] border-b-[var(--brand-primary)]",
    visualGradient: "from-[#4E2AF5] to-[#1D1252]",
    Icon: PenTool,
  },
  {
    title: "Engineering",
    description: "Web applications, databases and software systems.",
    accentClass: "border-b-[3px] border-b-[var(--brand-secondary)]",
    visualGradient: "from-[#126B50] to-[#08241C]",
    Icon: Monitor,
  },
  {
    title: "Innovation",
    description: "AI, automation and intelligent solutions.",
    accentClass: "border-b-[3px] border-b-[var(--brand-off-black)]",
    visualGradient: "from-[#25283B] to-[#10121A]",
    Icon: Cpu,
  },
];

/**
 * Editorial My Journey section with Experience CTA and three discipline cards (SPEC-003 Section 9).
 */
export function MyJourney() {
  return (
    <Section surface="light" aria-labelledby="my-journey-heading">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left introduction */}
          <div className="lg:col-span-4 flex flex-col items-start gap-4">
            <div className="flex items-center gap-3 w-44">
              <span className="text-caption font-bold uppercase tracking-widest text-[var(--color-text-secondary)]">
                MY JOURNEY
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-[var(--color-border-default)]" />
            </div>

            <h2
              id="my-journey-heading"
              className="text-h1 text-[var(--color-text-primary)]"
            >
              A journey of creativity, code and{" "}
              <span className="text-[var(--brand-primary)]">innovation.</span>
            </h2>

            <p className="text-small text-[var(--color-text-secondary)]">
              With a background in design and technology, I&apos;ve dedicated my
              career to helping businesses grow through innovative digital
              solutions.
            </p>

            <Link
              href="/experience"
              className="mt-2 inline-flex h-10 items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--brand-primary)] bg-[var(--color-bg-secondary)] px-4 text-small font-semibold text-[var(--brand-primary)] transition-colors hover:bg-[var(--brand-primary)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
            >
              <span>View My Experience</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Right three discipline cards */}
          <div className="lg:col-span-8 lg:border-l lg:border-[var(--color-border-default)] lg:pl-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {journeyDisciplines.map((item) => {
              const Icon = item.Icon;
              return (
                <Link
                  key={item.title}
                  href="/expertise"
                  className={cn(
                    "group flex flex-col justify-between overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-bg-secondary)] shadow-[var(--elevation-1)] transition-shadow hover:shadow-[var(--elevation-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]",
                    item.accentClass
                  )}
                >
                  <div
                    aria-hidden="true"
                    className={cn(
                      "flex h-32 items-center justify-center bg-gradient-to-br text-white",
                      item.visualGradient
                    )}
                  >
                    <Icon className="h-9 w-9 opacity-90" />
                  </div>

                  <div className="flex flex-1 flex-col gap-2 p-4">
                    <Icon
                      className="h-5 w-5 text-[var(--color-text-primary)]"
                      aria-hidden="true"
                    />
                    <h3 className="font-[family-name:var(--font-inter)] text-body font-bold text-[var(--color-text-primary)]">
                      {item.title}
                    </h3>
                    <p className="text-caption text-[var(--color-text-secondary)]">
                      {item.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
