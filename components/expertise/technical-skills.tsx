import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import type { TechnicalSkillItem } from "@/features/expertise/types";

export interface TechnicalSkillsProps {
  skills: TechnicalSkillItem[];
}

function TechLogo({ logoKey }: { logoKey: TechnicalSkillItem["logoKey"] }) {
  switch (logoKey) {
    case "nextjs":
      return (
        <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
          <circle cx="16" cy="16" r="14" fill="#1A1A1A" />
          <path d="M11 22V10h2.2l7.8 10.5V10H23v12h-2.1L13 11.4V22H11Z" fill="#FFFFFF" />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" aria-hidden="true">
          <circle cx="16" cy="16" r="2.5" fill="#087EA4" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" stroke="#087EA4" strokeWidth="1.6" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(60 16 16)" stroke="#087EA4" strokeWidth="1.6" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(120 16 16)" stroke="#087EA4" strokeWidth="1.6" />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="4" fill="#3178C6" />
          <text x="16" y="22" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="sans-serif">
            TS
          </text>
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
          <path
            d="M16 8c-3.7 0-6 1.8-6.9 5.5 1.4-1.8 3-2.5 4.8-2.1 1 .3 1.8 1 2.6 1.8 1.3 1.4 2.9 2.9 6.2 2.9 3.7 0 6-1.8 6.9-5.5-1.4 1.8-3 2.5-4.8 2.1-1-.3-1.8-1-2.6-1.8C20.9 9.5 19.3 8 16 8Zm-6.9 8.2c-3.7 0-6 1.8-6.9 5.5 1.4-1.8 3-2.5 4.8-2.1 1 .3 1.8 1 2.6 1.8 1.3 1.4 2.9 2.9 6.2 2.9 3.7 0 6-1.8 6.9-5.5-1.4 1.8-3 2.5-4.8 2.1-1-.3-1.8-1-2.6-1.8-1.3-1.4-2.9-2.9-6.2-2.9Z"
            fill="#06B6D4"
          />
        </svg>
      );
    case "supabase":
      return (
        <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
          <path
            d="M17.8 26.8c-.7.9-2.1.4-2.1-.7V17h9.8c1.5 0 2.3 1.7 1.4 2.9l-9.1 6.9Z"
            fill="#3ECF8E"
          />
          <path
            d="M14.2 5.2c.7-.9 2.1-.4 2.1.7V15H6.5c-1.5 0-2.3-1.7-1.4-2.9l9.1-6.9Z"
            fill="#24B47E"
          />
        </svg>
      );
    case "threejs":
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" aria-hidden="true">
          <path d="M6 6L26 12L12 26L6 6Z" stroke="#1A1A1A" strokeWidth="2" strokeLinejoin="round" />
          <path d="M11 11L21 14L14 21L11 11Z" stroke="#1A1A1A" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case "r3f":
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" aria-hidden="true">
          <path d="M16 4L27 10.5V21.5L16 28L5 21.5V10.5L16 4Z" stroke="#5F39FF" strokeWidth="2.2" />
          <path d="M16 4V16M16 16L27 10.5M16 16L5 10.5M16 16V28" stroke="#087EA4" strokeWidth="1.6" />
        </svg>
      );
    case "gsap":
      return (
        <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
          <rect x="3" y="6" width="26" height="20" rx="5" fill="#16A34A" />
          <text x="16" y="20" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="sans-serif">
            GSAP
          </text>
        </svg>
      );
    case "motion":
      return (
        <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
          <path d="M4 24L10 8h5l-4 10 7-10h5l5 16h-5l-2.8-9.5L14 24h-4l2.5-9.5L9 24H4Z" fill="#1A1A1A" />
        </svg>
      );
    case "zod":
      return (
        <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="5" fill="#2563EB" />
          <path d="M10 11h12l-9 10h9" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
  }
}

/**
 * Split dark/off-white Technical Skills section with 10-technology grid (SPEC-004 Section 9).
 */
export function TechnicalSkills({ skills }: TechnicalSkillsProps) {
  return (
    <section
      aria-labelledby="technical-skills-heading"
      className="relative overflow-hidden border-y border-[var(--color-border-default)] bg-[var(--color-bg-primary)]"
    >
      {/* Responsive dark left backdrop on desktop */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-y-0 left-0 w-[40%] bg-[var(--brand-off-black)] [clip-path:polygon(0_0,100%_0,86%_100%,0_100%)]"
      />

      <Container className="relative py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left dark panel */}
          <div className="lg:col-span-4 rounded-[var(--radius-lg)] bg-[var(--brand-off-black)] p-6 text-white lg:rounded-none lg:bg-transparent lg:p-0 lg:pr-8 flex flex-col items-start gap-4">
            <span className="text-caption font-bold uppercase tracking-widest text-[var(--color-text-inverse-muted)]">
              TECHNICAL SKILLS
            </span>

            <h2 id="technical-skills-heading" className="text-h1 text-white">
              Tools I Use
            </h2>

            <p className="text-small text-[var(--color-text-inverse-muted)]">
              A modern technology stack to build, create and innovate.
            </p>

            <Link
              href="/work"
              className="mt-2 inline-flex h-10 items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--brand-primary)] bg-transparent px-4 text-small font-semibold text-white transition-colors hover:bg-[var(--brand-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-secondary)]"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Right 5x2 technology grid */}
          <div className="lg:col-span-8">
            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {skills.map((skill) => (
                <li
                  key={skill.id}
                  className="flex flex-col items-center justify-center gap-2.5 rounded-[var(--radius-lg)] border border-[var(--color-border-default)] bg-[var(--color-bg-secondary)] p-4 text-center shadow-[var(--elevation-1)]"
                >
                  <TechLogo logoKey={skill.logoKey} />
                  <span className="text-caption font-semibold text-[var(--color-text-primary)]">
                    {skill.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
