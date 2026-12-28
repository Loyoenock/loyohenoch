import * as React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import type { CollaborationService } from "@/features/expertise/types";

export interface ExpertiseCollaborationProps {
  services: CollaborationService[];
}

/**
 * Dark collaboration CTA section with service list and brand statement (SPEC-004 Section 10).
 */
export function ExpertiseCollaboration({
  services,
}: ExpertiseCollaborationProps) {
  return (
    <Section
      surface="dark"
      aria-labelledby="expertise-collaboration-heading"
      className="relative overflow-hidden py-16 md:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_80%,rgba(95,57,255,0.28),transparent_60%)]"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left CTA intro */}
          <div className="lg:col-span-5 flex flex-col items-start gap-4">
            <div className="flex items-center gap-3 w-52">
              <span className="text-caption font-bold uppercase tracking-widest text-[var(--color-text-inverse-muted)] whitespace-nowrap">
                LET&apos;S COLLABORATE
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-white/25" />
            </div>

            <h2
              id="expertise-collaboration-heading"
              className="text-h1 text-white"
            >
              Ready to turn ideas{" "}
              <br />
              into{" "}
              <span className="text-[var(--brand-secondary)]">reality?</span>
            </h2>

            <p className="text-small text-[var(--color-text-inverse-muted)]">
              Let&apos;s work together to create something exceptional.
            </p>

            <Link
              href="/contact"
              className="mt-2 inline-flex h-11 items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--brand-primary)] px-5 text-small font-semibold text-white shadow-[var(--elevation-2)] transition-colors hover:bg-[var(--color-interactive-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-secondary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--brand-off-black)]"
            >
              <span>Get in Touch</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Middle semantic service list */}
          <div className="lg:col-span-4 lg:border-l lg:border-white/15 lg:pl-8">
            <ul className="flex flex-col gap-3.5">
              {services.map((service) => (
                <li
                  key={service.id}
                  className="flex items-center gap-3 text-body font-medium text-white"
                >
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-[var(--brand-secondary)]"
                    aria-hidden="true"
                  />
                  <span>{service.title}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right brand statement */}
          <div className="lg:col-span-3 flex flex-col items-start gap-3 border-t border-white/15 pt-6 lg:border-t-0 lg:pt-0">
            <p className="font-[family-name:var(--font-inter)] text-h2 font-semibold italic leading-snug text-white">
              Design. Engineer. Innovate.
            </p>
            <span
              aria-hidden="true"
              className="h-0.5 w-14 bg-[var(--brand-secondary)]"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
