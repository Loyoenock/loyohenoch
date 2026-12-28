import type {
  CollaborationService,
  ExpertiseDiscipline,
  TechnicalSkillItem,
} from "@/features/expertise/types";

export function getExpertiseDisciplines(): ExpertiseDiscipline[] {
  return [
    {
      id: "design",
      title: "Design",
      description:
        "Crafting compelling brand experiences and intuitive user interfaces.",
      skills: [
        "Brand Design",
        "UX/UI Design",
        "Visual Communication",
        "Digital Product Design",
      ],
      accent: "purple",
    },
    {
      id: "engineering",
      title: "Engineering",
      description:
        "Building robust, scalable and high-performance digital solutions.",
      skills: [
        "Web Development",
        "Full-Stack Engineering",
        "APIs & Integrations",
        "Database Architecture",
      ],
      accent: "mint",
    },
    {
      id: "innovation",
      title: "Innovation",
      description:
        "Exploring and applying intelligent technologies for greater impact.",
      skills: [
        "AI Integration",
        "Automation",
        "Emerging Tech",
        "Smart Solutions",
      ],
      accent: "dark",
    },
  ];
}

export function getTechnicalSkills(): TechnicalSkillItem[] {
  return [
    { id: "nextjs", name: "Next.js", logoKey: "nextjs", displayOrder: 1 },
    { id: "react", name: "React", logoKey: "react", displayOrder: 2 },
    { id: "typescript", name: "TypeScript", logoKey: "typescript", displayOrder: 3 },
    { id: "tailwind", name: "Tailwind CSS", logoKey: "tailwind", displayOrder: 4 },
    { id: "supabase", name: "Supabase", logoKey: "supabase", displayOrder: 5 },
    { id: "threejs", name: "Three.js", logoKey: "threejs", displayOrder: 6 },
    { id: "r3f", name: "React Three Fiber", logoKey: "r3f", displayOrder: 7 },
    { id: "gsap", name: "GSAP", logoKey: "gsap", displayOrder: 8 },
    { id: "motion", name: "Motion", logoKey: "motion", displayOrder: 9 },
    { id: "zod", name: "Zod", logoKey: "zod", displayOrder: 10 },
  ];
}

export function getCollaborationServices(): CollaborationService[] {
  return [
    { id: "web", title: "Custom Web Solutions", displayOrder: 1 },
    { id: "ai", title: "AI Automation", displayOrder: 2 },
    { id: "brand", title: "Brand & Graphics Design", displayOrder: 3 },
    { id: "consulting", title: "Digital Consulting", displayOrder: 4 },
  ];
}
