"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import type { ProjectSummary } from "@/features/projects/types";

export interface SelectedWorkProps {
  projects: ProjectSummary[];
}

const GROUP_SIZE = 3;

/**
 * Data-driven Selected Work showcase with featured + supporting projects and
 * accessible pagination controls (SPEC-002 Section 9).
 */
export function SelectedWork({ projects }: SelectedWorkProps) {
  const [groupIndex, setGroupIndex] = React.useState(0);
  const totalGroups = Math.max(1, Math.ceil(projects.length / GROUP_SIZE));
  const safeIndex = Math.min(groupIndex, totalGroups - 1);

  const visibleProjects = projects.slice(
    safeIndex * GROUP_SIZE,
    safeIndex * GROUP_SIZE + GROUP_SIZE
  );
  const primaryProject = visibleProjects[0];
  const supportingProjects = visibleProjects.slice(1);
  const hasMultipleGroups = totalGroups > 1;

  return (
    <Section
      id="selected-work"
      surface="light"
      aria-labelledby="selected-work-heading"
      className="border-t border-[var(--color-border-subtle)]"
    >
      <Container>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3 w-48">
              <span className="text-caption font-bold uppercase tracking-widest text-[var(--color-text-secondary)]">
                SELECTED WORK
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-[var(--color-border-default)]" />
            </div>
            <h2
              id="selected-work-heading"
              className="text-h1 text-[var(--color-text-primary)]"
            >
              Projects that
              <br />
              make an{" "}
              <span className="text-[var(--brand-primary)]">impact.</span>
            </h2>
          </div>

          {hasMultipleGroups && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous projects"
                disabled={safeIndex === 0}
                onClick={() => setGroupIndex((i) => Math.max(0, i - 1))}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border-default)] bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] transition-colors hover:border-[var(--brand-primary)] disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next projects"
                disabled={safeIndex >= totalGroups - 1}
                onClick={() =>
                  setGroupIndex((i) => Math.min(totalGroups - 1, i + 1))
                }
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border-default)] bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] transition-colors hover:border-[var(--brand-primary)] disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {projects.length === 0 ? (
          <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-default)] bg-[var(--color-bg-secondary)] p-8 text-center">
            <p className="text-body font-medium text-[var(--color-text-primary)]">
              No published projects available yet.
            </p>
            <p className="mt-1 text-small text-[var(--color-text-secondary)]">
              Featured case studies will appear here once published in the CMS.
            </p>
            <Link
              href="/work"
              className="mt-4 inline-flex items-center gap-2 text-small font-semibold text-[var(--brand-primary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] rounded-[var(--radius-sm)]"
            >
              <span>Explore Work Archive</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Large Primary Featured Project */}
            {primaryProject && (
              <article className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 overflow-hidden rounded-[var(--radius-lg)] bg-[var(--brand-off-black)] text-white shadow-[var(--elevation-2)]">
                <div className="sm:col-span-7 flex flex-col justify-between p-6 md:p-8 gap-4">
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-h2 text-white">
                        {primaryProject.title}
                      </h3>
                      <span className="rounded-full border border-[var(--brand-secondary)]/50 bg-[var(--brand-secondary)]/15 px-3 py-0.5 text-caption font-medium text-[var(--brand-secondary)]">
                        {primaryProject.category}
                      </span>
                    </div>

                    <p className="text-small text-[var(--color-text-inverse-muted)]">
                      {primaryProject.shortDescription}
                    </p>

                    <div className="mt-2 flex flex-col gap-1 text-caption text-[var(--color-text-inverse-muted)]">
                      <p>
                        <span className="font-semibold text-white">
                          My Role:
                        </span>{" "}
                        {primaryProject.role}
                      </p>
                      {primaryProject.technologies.length > 0 && (
                        <p>
                          <span className="font-semibold text-white">
                            Tech:
                          </span>{" "}
                          {primaryProject.technologies.join(", ")}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <Link
                      href={`/work/${primaryProject.slug}`}
                      className="inline-flex h-10 items-center gap-2 rounded-[var(--radius-md)] bg-[var(--brand-primary)] px-4 text-small font-semibold text-white transition-colors hover:bg-[var(--color-interactive-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-secondary)]"
                    >
                      <span>View Case Study</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="sm:col-span-5 relative min-h-[220px] bg-[#121615]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={primaryProject.thumbnailUrl}
                    alt={primaryProject.thumbnailAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
              </article>
            )}

            {/* Supporting Projects */}
            {supportingProjects.length > 0 && (
              <div className="lg:col-span-5 flex flex-col gap-4">
                {supportingProjects.map((project, idx) => (
                  <article
                    key={project.id}
                    className="grid grid-cols-12 items-center gap-4 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border-default)] bg-[var(--color-bg-secondary)] p-4 shadow-[var(--elevation-1)]"
                  >
                    <div
                      className={`col-span-5 overflow-hidden rounded-[var(--radius-md)] border-l-4 ${
                        idx === 0
                          ? "border-l-[var(--brand-primary)]"
                          : "border-l-[var(--brand-secondary)]"
                      } bg-[var(--color-bg-muted)] aspect-[4/3]`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.thumbnailUrl}
                        alt={project.thumbnailAlt}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="col-span-7 flex flex-col items-start gap-1.5">
                      <h3 className="font-[family-name:var(--font-inter)] text-body font-bold text-[var(--color-text-primary)]">
                        {project.title}
                      </h3>
                      <p className="text-caption text-[var(--color-text-secondary)]">
                        {project.shortDescription}
                      </p>
                      <Link
                        href={`/work/${project.slug}`}
                        className="mt-1 inline-flex items-center gap-1.5 text-caption font-semibold text-[var(--brand-primary)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] rounded-[var(--radius-sm)]"
                      >
                        <span>View Case Study</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </Container>
    </Section>
  );
}
