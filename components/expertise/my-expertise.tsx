import * as React from "react";
import { Brain, CheckCircle2, Code2, PenTool } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { cn } from "@/lib/utils";
import type { ExpertiseDiscipline } from "@/features/expertise/types";

export interface MyExpertiseProps {
  disciplines: ExpertiseDiscipline[];
}

const disciplineVisuals: Record<
  ExpertiseDiscipline["id"],
  {
    Icon: React.ComponentType<{ className?: string }>;
    tileBg: string;
    checkColor: string;
  }
> = {
  design: {
    Icon: PenTool,
    tileBg: "bg-[#EAE3FF] text-[var(--brand-off-black)]",
    checkColor: "text-[var(--brand-primary)]",
  },
  engineering: {
    Icon: Code2,
    tileBg: "bg-[var(--brand-mist)] text-[var(--brand-off-black)]",
    checkColor: "text-[var(--color-status-success)]",
  },
  innovation: {
    Icon: Brain,
    tileBg: "bg-[var(--brand-off-black)] text-white",
    checkColor: "text-[var(--brand-off-black)]",
  },
};

/**
 * Warm off-white My Expertise section with three discipline columns (SPEC-004 Section 8).
 */
export function MyExpertise({ disciplines }: MyExpertiseProps) {
  return (
    <Section surface="light" aria-labelledby="my-expertise-heading">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left editorial intro */}
          <div className="lg:col-span-4 flex flex-col items-start gap-4">
            <div className="flex items-center gap-3 w-48">
              <span className="text-caption font-bold uppercase tracking-widest text-[var(--color-text-secondary)] whitespace-nowrap">
                MY EXPERTISE
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-[var(--color-border-default)]" />
            </div>

            <h2
              id="my-expertise-heading"
              className="text-h1 text-[var(--color-text-primary)]"
            >
              Bridging creativity, technology and{" "}
              <span className="text-[var(--brand-primary)]">innovation.</span>
            </h2>

            <p className="text-small text-[var(--color-text-secondary)]">
              I combine design thinking, engineering expertise and AI-driven
              innovation to create digital solutions that inspire, perform and
              grow.
            </p>
          </div>

          {/* Right three discipline columns */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0">
            {disciplines.map((discipline, idx) => {
              const { Icon, tileBg, checkColor } =
                disciplineVisuals[discipline.id];

              return (
                <div
                  key={discipline.id}
                  className={cn(
                    "flex flex-col gap-4",
                    idx > 0 &&
                      "border-t border-[var(--color-border-default)] pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-6",
                    idx < disciplines.length - 1 && "md:pr-6"
                  )}
                >
                  <div
                    className={cn(
                      "flex h-16 w-16 items-center justify-center rounded-[var(--radius-lg)]",
                      tileBg
                    )}
                    aria-hidden="true"
                  >
                    <Icon className="h-7 w-7" />
                  </div>

                  <div>
                    <h3 className="font-[family-name:var(--font-inter)] text-h3 font-bold text-[var(--color-text-primary)]">
                      {discipline.title}
                    </h3>
                    <p className="mt-1.5 text-caption text-[var(--color-text-secondary)]">
                      {discipline.description}
                    </p>
                  </div>

                  <ul className="flex flex-col gap-2">
                    {discipline.skills.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center gap-2 text-caption font-medium text-[var(--color-text-primary)]"
                      >
                        <CheckCircle2
                          className={cn("h-4 w-4 shrink-0", checkColor)}
                          aria-hidden="true"
                        />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
