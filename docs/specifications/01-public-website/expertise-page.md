# LOYOHENOCH Expertise Page Architecture (SPEC-004)

## Overview
The `/expertise` route (`app/expertise/page.tsx`) is a Server Component composed of five regions reusing SPEC-001 shared foundations:

1. **Expertise Hero (`components/expertise/expertise-hero.tsx`)**:
   - Reuses `SiteHeader` (`variant="dark"`, `currentPath="/expertise"`).
   - Displays `EXPERTISE` label, `<h1>Skills that build solutions.</h1>`, supporting introduction, and `HeroFallback` (no second 3D scene).
2. **My Expertise (`components/expertise/my-expertise.tsx`)**:
   - Warm off-white section with `"Bridging creativity, technology and innovation."` and three discipline columns (`Design`, `Engineering`, `Innovation`) with icon tiles, descriptions, and skill lists.
3. **Technical Skills (`components/expertise/technical-skills.tsx`)**:
   - Split dark/light section with responsive angled boundary, `Tools I Use` heading, `Explore My Work` CTA (`/work`), and 10 technology tiles (`Next.js`, `React`, `TypeScript`, `Tailwind CSS`, `Supabase`, `Three.js`, `React Three Fiber`, `GSAP`, `Motion`, `Zod`).
4. **Let's Collaborate (`components/expertise/expertise-collaboration.tsx`)**:
   - Dark section with `"Ready to turn ideas into reality?"`, `Get in Touch` CTA (`/contact`), four semantic service items, and `"Design. Engineer. Innovate."` brand statement.
5. **Footer (`components/layout/site-footer.tsx`)**:
   - Reuses global `SiteFooter`.
