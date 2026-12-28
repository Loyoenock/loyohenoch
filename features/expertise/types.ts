export interface ExpertiseDiscipline {
  id: "design" | "engineering" | "innovation";
  title: string;
  description: string;
  skills: string[];
  accent: "purple" | "mint" | "dark";
}

export interface TechnicalSkillItem {
  id: string;
  name: string;
  logoKey:
    | "nextjs"
    | "react"
    | "typescript"
    | "tailwind"
    | "supabase"
    | "threejs"
    | "r3f"
    | "gsap"
    | "motion"
    | "zod";
  displayOrder: number;
}

export interface CollaborationService {
  id: string;
  title: string;
  displayOrder: number;
}
