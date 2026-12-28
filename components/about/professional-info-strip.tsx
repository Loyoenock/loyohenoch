import * as React from "react";
import { Code2, MapPin, Rocket } from "lucide-react";
import { Container } from "@/components/layout/container";
import type { PublicProfile } from "@/features/profile/types";

export interface ProfessionalInfoStripProps {
  profile: PublicProfile;
}

/**
 * Horizontal warm off-white professional information strip (SPEC-003 Section 8).
 */
export function ProfessionalInfoStrip({ profile }: ProfessionalInfoStripProps) {
  return (
    <section
      aria-label="Professional summary"
      className="border-b border-[var(--color-border-default)] bg-[var(--color-bg-primary)] py-8"
    >
      <Container>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-0">
          {/* Item 1: Location */}
          <div className="flex items-center gap-3.5 md:pr-6">
            <MapPin
              className="h-5 w-5 shrink-0 text-[var(--color-text-primary)]"
              aria-hidden="true"
            />
            <div>
              <p className="text-caption text-[var(--color-text-secondary)]">
                Based in
              </p>
              <p className="font-[family-name:var(--font-inter)] text-body font-bold text-[var(--color-text-primary)]">
                {profile.location}
              </p>
            </div>
          </div>

          {/* Item 2: Professional Identity */}
          <div className="flex items-center gap-3.5 border-t border-[var(--color-border-default)] pt-6 md:border-t-0 md:border-l md:pt-0 md:px-6">
            <Code2
              className="h-5 w-5 shrink-0 text-[var(--color-text-primary)]"
              aria-hidden="true"
            />
            <p className="text-small font-medium text-[var(--color-text-primary)]">
              {profile.roles.join(" · ")}
            </p>
          </div>

          {/* Item 3: Professional Purpose */}
          <div className="flex items-center gap-3.5 border-t border-[var(--color-border-default)] pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-6">
            <Rocket
              className="h-5 w-5 shrink-0 text-[var(--color-text-primary)]"
              aria-hidden="true"
            />
            <p className="text-small font-medium text-[var(--color-text-primary)]">
              {profile.purpose}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
