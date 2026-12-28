# LOYOHENOCH Home Page Architecture (SPEC-002)

## Structure
The homepage (`app/page.tsx`) is a Next.js Server Component composed of five alternating dark and warm off-white sections:

1. **Header & Hero (`components/home/home-hero.tsx`, `components/home/hero-scene.tsx`)**:
   - Reuses `SiteHeader` (`variant="dark"`) with routes `/about`, `/expertise`, `/work`, `/lab`, `/insights`, and `/contact`.
   - Displays the `DESIGN / ENGINEERING / INNOVATION` label, `<h1>LOYOHENOCH</h1>`, role headline, approved positioning statement, primary CTA (`#selected-work`), secondary CTA (`/contact`), and `HeroFallback` (ready for single-GLB integration via `three/hero-config.ts`).
2. **About Me (`components/home/home-about.tsx`)**:
   - Asymmetric warm off-white (`#F7F5F2`) layout with Uganda location, full professional identity, and three discipline panels (`DESIGN`, `ENGINEERING`, `INNOVATION`).
3. **Selected Work (`components/home/selected-work.tsx`, `features/projects/data.ts`)**:
   - Strictly data-driven via `getHomepageProjects()` and `getPublishedFeaturedProjects()`, which filter to `status === "PUBLISHED"` and `featured === true` ordered by `displayOrder`.
   - Supports featured + supporting project layout, keyboard-accessible carousel pagination when >3 projects exist, and an honest empty state when no projects are published.
4. **My Approach (`components/home/home-approach.tsx`)**:
   - Full-width dark section presenting the 5 ordered stages (`01 Understand`, `02 Conceptualise`, `03 Design`, `04 Engineer`, `05 Launch`) with horizontal desktop timeline and vertical mobile layout.
5. **Footer (`components/layout/site-footer.tsx`)**:
   - Reuses `SiteFooter` with dynamic copyright year, configurable social links, and `/privacy` link.
