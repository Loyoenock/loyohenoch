import type { Metadata } from "next";
import { AboutHero } from "@/components/about/about-hero";
import { ProfessionalInfoStrip } from "@/components/about/professional-info-strip";
import { MyJourney } from "@/components/about/my-journey";
import { WhatDrivesMe } from "@/components/about/what-drives-me";
import { SiteFooter } from "@/components/layout/site-footer";
import { getPublicProfile } from "@/features/profile/data";

export const metadata: Metadata = {
  title: "About LOYOHENOCH | Digital Designer & Software Developer",
  description:
    "Discover the creative journey, professional disciplines and values behind LOYOHENOCH — digital design, software development and intelligent digital solutions.",
  openGraph: {
    title: "About LOYOHENOCH | Digital Designer & Software Developer",
    description:
      "Discover the creative journey, professional disciplines and values behind LOYOHENOCH — digital design, software development and intelligent digital solutions.",
    type: "profile",
  },
};

export default function AboutPage() {
  const profile = getPublicProfile();

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <AboutHero profile={profile} />
        <ProfessionalInfoStrip profile={profile} />
        <MyJourney />
        <WhatDrivesMe />
      </main>
      <SiteFooter />
    </div>
  );
}
