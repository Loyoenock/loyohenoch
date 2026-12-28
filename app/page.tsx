import type { Metadata } from "next";
import { HomeHero } from "@/components/home/home-hero";
import { HomeAbout } from "@/components/home/home-about";
import { SelectedWork } from "@/components/home/selected-work";
import { HomeApproach } from "@/components/home/home-approach";
import { SiteFooter } from "@/components/layout/site-footer";
import { getHomepageProjects } from "@/features/projects/data";

export const metadata: Metadata = {
  title:
    "LOYOHENOCH | Digital Designer, Software Developer & Creative Technologist",
  description:
    "Explore LOYOHENOCH — digital design, software development and intelligent digital solutions built through creativity, technology and engineering.",
  openGraph: {
    title:
      "LOYOHENOCH | Digital Designer, Software Developer & Creative Technologist",
    description:
      "Explore LOYOHENOCH — digital design, software development and intelligent digital solutions built through creativity, technology and engineering.",
    type: "website",
  },
};

export default function HomePage() {
  const featuredProjects = getHomepageProjects();

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <HomeHero />
        <HomeAbout />
        <SelectedWork projects={featuredProjects} />
        <HomeApproach />
      </main>
      <SiteFooter />
    </div>
  );
}
