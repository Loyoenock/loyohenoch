# LOYOHENOCH About Page Architecture (SPEC-003)

## Overview
The `/about` route (`app/about/page.tsx`) is a Server Component composed of five regions reusing SPEC-001 shared foundations:

1. **About Hero (`components/about/about-hero.tsx`)**:
   - Reuses `SiteHeader` (`variant="dark"`, `currentPath="/about"`).
   - Displays `ABOUT ME` label, `<h1>Creative mind. Technical depth.</h1>`, approved bio, `Let's Collaborate` CTA (`/contact`), and a portrait frame with purple/mint architectural panels (`portraitSrc` supplied by `getPublicProfile()`).
2. **Professional Information Strip (`components/about/professional-info-strip.tsx`)**:
   - Displays country-level location (`Uganda`), full professional roles (`Digital Designer · Software Developer · Creative Technologist`), and purpose (`Building digital for a better tomorrow`).
3. **My Journey (`components/about/my-journey.tsx`)**:
   - Displays `MY JOURNEY`, `"A journey of creativity, code and innovation."`, `View My Experience` CTA (`/experience`), and the three discipline cards (`Design`, `Engineering`, `Innovation`) linking to `/expertise`.
4. **What Drives Me (`components/about/what-drives-me.tsx`)**:
   - Dark section with `"Turning ideas into impact."`, `Explore My Work` CTA (`/work`), and four ordered value columns (`Creativity`, `Technical Excellence`, `Collaboration`, `Continuous Growth`).
5. **Footer (`components/layout/site-footer.tsx`)**:
   - Reuses `SiteFooter` with dynamic copyright year and `/privacy` link.

## Decisions / Pending Assets
- **Typography:** Kept `Inter` and `Open Sans` per SPEC-001. The reference serif display face is not added without owner approval.
- **Portrait Asset:** `PublicProfile.portraitSrc` is optional until the owner supplies an approved photograph.
