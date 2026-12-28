import type { Metadata } from "next";
import { ExpertiseHero } from "@/components/expertise/expertise-hero";
import { MyExpertise } from "@/components/expertise/my-expertise";
import { TechnicalSkills } from "@/components/expertise/technical-skills";
import { ExpertiseCollaboration } from "@/components/expertise/expertise-collaboration";
import { SiteFooter } from "@/components/layout/site-footer";
import {
  getCollaborationServices,
  getExpertiseDisciplines,
  getTechnicalSkills,
} from "@/features/expertise/data";

export const metadata: Metadata = {
  title: "Expertise | LOYOHENOCH — Design, Engineering & Innovation",
  description:
    "Explore the design, engineering and innovation capabilities behind LOYOHENOCH, from brand design and software development to AI integration and automation.",
  openGraph: {
    title: "Expertise | LOYOHENOCH — Design, Engineering & Innovation",
    description:
      "Explore the design, engineering and innovation capabilities behind LOYOHENOCH, from brand design and software development to AI integration and automation.",
    type: "website",
  },
};

export default function ExpertisePage() {
  const disciplines = getExpertiseDisciplines();
  const skills = getTechnicalSkills();
  const services = getCollaborationServices();

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <ExpertiseHero />
        <MyExpertise disciplines={disciplines} />
        <TechnicalSkills skills={skills} />
        <ExpertiseCollaboration services={services} />
      </main>
      <SiteFooter />
    </div>
  );
}
