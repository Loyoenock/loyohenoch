export type PublicationStatus = "DRAFT" | "REVIEW" | "PUBLISHED" | "ARCHIVED";

export interface ProjectSummary {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  category: string;
  featured: boolean;
  thumbnailUrl: string;
  thumbnailAlt: string;
  role: string;
  technologies: string[];
  status: PublicationStatus;
  displayOrder: number;
}
