import * as React from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, Code2, Cpu, Layers, MapPin, PenTool } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { cn } from "@/lib/utils";

interface DisciplinePanel {
  title: string;
  description: string;
  accentClass: string;
  visualBg: string;
  Icon: React.ComponentType<{ className?: string }>;
}

const disciplines: DisciplinePanel[] = [
  {
    title: "DESIGN",
    description: "Branding, graphics, UX/UI and visual communication.",
    accentClass: "bg-[var(--brand-primary)]",
    visualBg: "from-[#3F24B5] to-[#1E144F]",
    Icon: PenTool,
  },
  {
    title: "ENGINEERING",
    description: "Web applications, databases and software systems.",
    accentClass: "bg-[var(--brand-secondary)]",
    visualBg: "from-[#0F523E] to-[#0B2920]",
    Icon: Layers,
  },
  {
    title: "INNOVATION",
    description: "AI, automation and intelligent solutions.",
    accentClass: "bg-[var(--brand-off-black)]",
    visualBg: "from-[#222536] to-[#12131A]",
    Icon: Cpu,
  },
];

/**
 * Homepage About Me section with asymmetric editorial layout and three discipline panels (SPEC-002 Section 8).
 */
export function HomeAbout() {
  return (
    <Section surface="light" aria-labelledby="home-about-heading">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left introduction */}
          <div className="lg:col-span-4 flex flex-col items-start gap-4">
            <div className="flex items-center gap-3 w-40">
              <span className="text-caption font-bold uppercase tracking-widest text-[var(--color-text-secondary)]">
                ABOUT ME
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-[var(--color-border-default)]" />
            </div>

            <h2
              id="home-about-heading"
              className="text-h1 text-[var(--color-text-primary)]"
            >
              Creative mind.
              <br />
              Technical{" "}
              <span className="text-[var(--color-status-success)]">depth.</span>
            </h2>

            <p className="text-small text-[var(--color-text-secondary)]">
              I am a digital designer and software developer passionate about
              building elegant, functional and impactful digital solutions for
              businesses and communities.
            </p>

            <Link
              href="/about"
              className="mt-1 inline-flex items-center gap-2 text-small font-semibold text-[var(--color-text-primary)] underline underline-offset-4 hover:text-[var(--brand-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] rounded-[var(--radius-sm)]"
            >
              <span>Learn More</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Middle professional facts */}
          <div className="lg:col-span-3 lg:border-l lg:border-[var(--color-border-default)] lg:pl-6 flex flex-col gap-6 pt-2">
            <div className="flex items-start gap-3">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-text-primary)]"
                aria-hidden="true"
              />
              <p className="text-small text-[var(--color-text-primary)]">
                Based in Uganda
              </p>
            </div>

            <div className="flex items-start gap-3">
              <Code2
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-text-primary)]"
                aria-hidden="true"
              />
              <p className="text-small text-[var(--color-text-primary)]">
                Digital Designer · Software Developer · Creative Technologist
              </p>
            </div>

            <div className="flex items-start gap-3">
              <Briefcase
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-text-primary)]"
                aria-hidden="true"
              />
              <p className="text-small text-[var(--color-text-primary)]">
                Building digital for a better tomorrow
              </p>
            </div>
          </div>

          {/* Right three discipline panels */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {disciplines.map((item) => {
              const Icon = item.Icon;
              return (
                <Link
                  key={item.title}
                  href="/expertise"
                  className="group flex flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-bg-secondary)] p-3 shadow-[var(--elevation-1)] transition-shadow hover:shadow-[var(--elevation-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
                >
                  <div>
                    <div
                      aria-hidden="true"
                      className={cn(
                        "mb-3 flex h-28 items-center justify-center rounded-[var(--radius-sm)] bg-gradient-to-br text-white",
                        item.visualBg
                      )}
                    >
                      <Icon className="h-8 w-8 opacity-90" />
                    </div>
                    <h3 className="font-[family-name:var(--font-inter)] text-small font-bold tracking-wide text-[var(--color-text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-caption text-[var(--color-text-secondary)]">
                      {item.description}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className={cn("mt-4 block h-0.5 w-full", item.accentClass)}
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
