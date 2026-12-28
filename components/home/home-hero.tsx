import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SiteHeader } from "@/components/layout/site-header";
import { HeroScene } from "@/components/home/hero-scene";

/**
 * Full-width dark architectural homepage hero (SPEC-002 Section 7).
 */
export function HomeHero() {
  return (
    <section
      aria-label="Introduction"
      className="relative overflow-hidden bg-[var(--brand-off-black)] text-[var(--brand-off-white)]"
    >
      {/* Subtle architectural background depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(95,57,255,0.18),transparent_55%),radial-gradient(circle_at_85%_65%,rgba(32,217,161,0.12),transparent_45%)]"
      />

      <SiteHeader variant="dark" currentPath="/" />

      <Container className="relative py-12 md:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left editorial column */}
          <div className="lg:col-span-6 flex flex-col items-start gap-5">
            <div className="flex items-center gap-4 w-full max-w-md">
              <span className="text-caption font-medium uppercase tracking-[0.2em] text-[var(--color-text-inverse-muted)] whitespace-nowrap">
                DESIGN / ENGINEERING / INNOVATION
              </span>
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-white/20"
              />
            </div>

            <h1 className="font-[family-name:var(--font-inter)] text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
              LOYOHENOCH
            </h1>

            <p className="font-[family-name:var(--font-inter)] text-2xl sm:text-3xl font-semibold leading-tight text-white">
              Digital Designer{" "}
              <span className="text-[var(--brand-secondary)]">&amp;</span>
              <br />
              Software Developer
            </p>

            <p className="max-w-lg text-body text-[var(--color-text-inverse-muted)]">
              I transform ideas into meaningful digital experiences through
              design, technology and intelligent engineering.
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-4">
              <a
                href="#selected-work"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--brand-primary)] px-5 text-small font-semibold text-white shadow-[var(--elevation-2)] transition-colors hover:bg-[var(--color-interactive-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-secondary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--brand-off-black)]"
              >
                <span>Explore Selected Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center gap-2 border-b border-white/40 px-2 text-small font-semibold text-white transition-colors hover:border-[var(--brand-secondary)] hover:text-[var(--brand-secondary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-secondary)] rounded-[var(--radius-sm)]"
              >
                <span>Let&apos;s Collaborate</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right 3D / fallback architectural column */}
          <div className="lg:col-span-6">
            <HeroScene />
          </div>
        </div>

        {/* Non-essential scroll cue */}
        <div
          aria-hidden="true"
          className="mt-10 hidden sm:flex items-center gap-3 text-caption text-[var(--color-text-inverse-muted)]"
        >
          <span className="flex h-6 w-4 items-start justify-center rounded-full border border-white/30 p-1">
            <span className="h-1.5 w-0.5 rounded-full bg-white/80" />
          </span>
          <span>Scroll to explore</span>
        </div>
      </Container>
    </section>
  );
}
