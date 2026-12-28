import * as React from "react";
import { Container } from "@/components/layout/container";
import { SiteHeader } from "@/components/layout/site-header";
import { HeroFallback } from "@/three/HeroFallback";

/**
 * Dark architectural Expertise hero (SPEC-004 Section 7).
 * Reuses the static architectural visual without introducing a second 3D scene.
 */
export function ExpertiseHero() {
  return (
    <section
      aria-label="Expertise introduction"
      className="relative overflow-hidden bg-[var(--brand-off-black)] text-[var(--brand-off-white)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_38%,rgba(95,57,255,0.2),transparent_55%),radial-gradient(circle_at_88%_68%,rgba(32,217,161,0.12),transparent_45%)]"
      />

      <SiteHeader variant="dark" currentPath="/expertise" />

      <Container className="relative py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-5">
            <div className="flex items-center gap-3 w-48">
              <span className="text-caption font-bold uppercase tracking-[0.2em] text-[var(--color-text-inverse-muted)] whitespace-nowrap">
                EXPERTISE
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-white/25" />
            </div>

            <h1 className="font-[family-name:var(--font-inter)] text-4xl sm:text-5xl lg:text-[52px] font-bold leading-[1.08] tracking-tight text-white">
              Skills that{" "}
              <br />
              build{" "}
              <span className="text-[var(--brand-secondary)]">solutions.</span>
            </h1>

            <p className="max-w-lg text-body text-[var(--color-text-inverse-muted)]">
              A multidisciplinary skill set spanning design, development and
              innovation to turn ideas into impactful digital experiences.
            </p>
          </div>

          <div className="lg:col-span-6">
            <HeroFallback />
          </div>
        </div>
      </Container>
    </section>
  );
}
