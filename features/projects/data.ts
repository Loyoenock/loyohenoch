import type { ProjectSummary } from "@/features/projects/types";

/**
 * Filters projects to only those that are both PUBLISHED and featured,
 * ordered by displayOrder ascending.
 * Ensures draft/review/archived records never leak to public pages.
 */
export function getPublishedFeaturedProjects(
  projects: ProjectSummary[]
): ProjectSummary[] {
  return projects
    .filter((project) => project.status === "PUBLISHED" && project.featured)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

/**
 * Retrieves published featured projects for the homepage Selected Work section.
 * Returns an empty array until connected to the Supabase CMS repository.
 */
export function getHomepageProjects(
  source: ProjectSummary[] = []
): ProjectSummary[] {
  return getPublishedFeaturedProjects(source);
}
