import * as React from "react";
import Link from "next/link";
import { ArrowRight, User } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SiteHeader } from "@/components/layout/site-header";
import type { PublicProfile } from "@/features/profile/types";

export interface AboutHeroProps {
  profile: PublicProfile;
}

/**
 * Dark architectural About hero with purple/mint backdrop panels and portrait frame (SPEC-003 Section 7).
 */
export function AboutHero({ profile }: AboutHeroProps) {
  return (
    <section
      aria-label="About introduction"
      className="relative overflow-hidden bg-[var(--brand-off-black)] text-[var(--brand-off-white)]"
    >
      {/* Subtle architectural lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_40%,rgba(95,57,255,0.22),transparent_55%),radial-gradient(circle_at_88%_68%,rgba(32,217,161,0.14),transparent_45%)]"
      />

      <SiteHeader variant="dark" currentPath="/about" />

      <Container className="relative py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left editorial column */}
          <div className="lg:col-span-6 flex flex-col items-start gap-5">
            <div className="flex items-center gap-3 w-48">
              <span className="text-caption font-bold uppercase tracking-[0.2em] text-[var(--color-text-inverse-muted)] whitespace-nowrap">
                ABOUT ME
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-white/25" />
            </div>

            <h1 className="font-[family-name:var(--font-inter)] text-4xl sm:text-5xl lg:text-[52px] font-bold leading-[1.08] tracking-tight text-white">
              Creative mind.
              <br />
              Technical{" "}
              <span className="text-[var(--brand-secondary)]">depth.</span>
            </h1>

            <p className="max-w-lg text-body text-[var(--color-text-inverse-muted)]">
              {profile.bio}
            </p>

            <Link
              href="/contact"
              className="mt-2 inline-flex h-11 items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--brand-primary)] px-5 text-small font-semibold text-white shadow-[var(--elevation-2)] transition-colors hover:bg-[var(--color-interactive-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-secondary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--brand-off-black)]"
            >
              <span>Let&apos;s Collaborate</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Right portrait & architectural panels */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md aspect-[4/5]">
              {/* Purple & Mint architectural panels behind portrait */}
              <div
                aria-hidden="true"
                className="absolute right-10 top-6 h-3/4 w-2/3 -skew-y-6 rounded-[var(--radius-sm)] bg-[var(--brand-primary)]/85 shadow-[var(--elevation-3)]"
              />
              <div
                aria-hidden="true"
                className="absolute right-0 bottom-4 h-3/5 w-1/2 -skew-y-6 rounded-[var(--radius-sm)] border border-[var(--brand-secondary)]/60 bg-[var(--brand-secondary)]/25"
              />

              {/* Portrait frame */}
              <div className="relative z-10 flex h-full w-full items-end justify-center overflow-hidden rounded-[var(--radius-lg)] border border-white/15 bg-[#16161A]/80">
                {profile.portraitSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={profile.portraitSrc}
                    alt={
                      profile.portraitAlt ??
                      `${profile.displayName} — ${profile.headline}`
                    }
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[var(--brand-secondary)]">
                      <User className="h-10 w-10" aria-hidden="true" />
                    </div>
                    <p className="text-small font-medium text-white">
                      {profile.displayName}
                    </p>
                    <p className="text-caption text-[var(--color-text-inverse-muted)]">
                      Approved portrait asset pending
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
