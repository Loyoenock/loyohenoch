# SPEC-002 — LOYOHENOCH Home Page
**Implementation Specification**

| Document property | Value |
|---|---|
| Project | LOYOHENOCH Personal Portfolio |
| Specification ID | SPEC-002 |
| Feature | Home Page |
| Priority | Critical |
| Status | Ready for implementation review |
| Reference image | `LoyohEnoch_ Digital Design Portfolio.webp` |
| Reference dimensions | 1024 × 1536 px |
| Route | `/` |
| Prerequisite | SPEC-001 — Design System |
| Proposed document path | `docs/specifications/01-public-website/home-page.md` |

---

## 1. GOAL

Implement the LOYOHENOCH public homepage as a distinctive, premium digital portfolio that communicates the professional identity of a Digital Designer, Software Developer and Creative Technologist.

The homepage must immediately establish:

- Who LOYOHENOCH is.
- What professional disciplines LOYOHENOCH works across.
- What value the work delivers.
- Which projects demonstrate that capability.
- How ideas are transformed into working digital solutions.
- How potential clients, employers and collaborators can make contact.

The implementation must closely reproduce the supplied homepage reference while applying the approved design system, responsive engineering practices and production-quality interaction patterns.

This must not become a generic personal portfolio, agency landing page or SaaS template.

### Primary objectives

1. Reproduce the visual hierarchy and composition of the supplied reference.
2. Establish a strong and distinctive first-screen experience.
3. Integrate the approved 3D hero asset.
4. Present the three professional disciplines clearly.
5. Showcase selected projects through an editorial project layout.
6. Communicate the user's professional process.
7. Provide clear navigation and conversion paths.
8. Deliver a responsive, accessible and performant implementation.
9. Integrate dynamic content through the established portfolio architecture.

---

## 2. REFERENCE DESIGN ANALYSIS

The reference is a vertically composed editorial homepage using alternating dark and warm off-white surfaces.

It contains five primary sections.

| Section | Visual treatment | Primary purpose |
|---|---|---|
| 01. Hero | Full-width dark architectural 3D composition | Establish identity and capture attention |
| 02. About Me | Warm off-white, asymmetric editorial layout | Explain professional identity and disciplines |
| 03. Selected Work | Warm off-white project showcase | Demonstrate capability through real work |
| 04. My Approach | Dark section with purple architectural graphics | Explain the five-stage working process |
| 05. Footer | Dark, compact navigation and social links | Provide navigation and contact pathways |

### Overall visual character

The design combines:

- Strong editorial typography.
- Large-scale architectural 3D artwork.
- Dark and light section transitions.
- Purple and mint brand accents.
- Asymmetric compositions.
- Structured whitespace.
- High-contrast text.
- Purposeful imagery.
- Clear, restrained interactions.

### Visual implementation principle

Preserve the reference's distinctive composition and visual rhythm.

Do not simply place the same content into generic full-width cards.

---

## 3. SKILLS AND DOCUMENTATION TO READ

Before implementation, inspect the repository and read the actual project instructions.

Required inspection:

- `AGENTS.md`
- `README.md`
- `package.json`
- SPEC-001 Design System implementation and documentation, if available.
- Existing homepage implementation.
- Root layout and route conventions.
- Existing navigation and footer components.
- Existing project and portfolio data structures.
- Existing 3D hero implementation.
- Existing image and asset management conventions.
- Existing SEO and metadata implementation.

Inspect relevant installed skills and library documentation where needed.

Do not claim to have read documentation that is unavailable.

---

## 4. CODE INSPECTION AND ARCHITECTURE REVIEW

Before modifying the application, inspect the following.

### 4.1 Routing

Verify:

- Next.js App Router implementation.
- Homepage route.
- Root layout.
- Existing route groups.
- Server and client component boundaries.

### 4.2 Design system

Verify that the homepage can consume:

- Approved colour tokens.
- Typography tokens.
- Spacing tokens.
- Layout containers.
- Button variants.
- Shared navigation styles.
- Shared footer styles.
- Responsive utilities.

Do not redefine the design system inside the homepage.

### 4.3 Content architecture

Inspect how the application stores and retrieves:

- Professional profile.
- Services and expertise.
- Projects.
- Project images.
- Project descriptions.
- Featured project selection.
- Social links.
- Navigation configuration.
- Global site settings.

Homepage content should use the established data architecture rather than being duplicated in unrelated components.

### 4.4 3D architecture

Inspect:

- Existing GLB asset.
- Current hero scene component.
- React Three Fiber setup.
- Drei usage.
- Loading and error boundaries.
- Static fallback.
- Responsive behaviour.
- Reduced-motion handling.

The approved 3D architecture remains one optimised interactive GLB model with a static WebP fallback.

Do not introduce a 3D Studio, scene editor or scene-management database.

---

## 5. PAGE STRUCTURE

Implement the homepage in this exact logical order:

```text
Home Page
│
├── Header / Navigation
│
├── Hero Section
│
├── About Me Section
│   ├── Introduction
│   ├── Professional Information
│   └── Three Discipline Panels
│
├── Selected Work Section
│   ├── Section Introduction
│   ├── Featured Project
│   └── Supporting Projects
│
├── My Approach Section
│   ├── Section Introduction
│   └── Five Process Stages
│
└── Footer
```

The header belongs to the hero's visual composition, but must remain a reusable global layout component.

---

## 6. HEADER AND NAVIGATION

### 6.1 Reference composition

The header is positioned over the dark hero environment.

Left side:

- LOYOHENOCH brand mark.
- LOYOHENOCH wordmark.

Right side:

- About.
- Expertise.
- Work.
- The Lab.
- Insights.
- Contact.

Contact receives a restrained mint accent and underline treatment.

### 6.2 Implementation requirements

Create or reuse a shared `SiteHeader` component.

The component must:

- Use the approved logo asset.
- Display the brand name consistently.
- Link navigation items to their actual application routes.
- Provide a clear active or current-page state.
- Maintain readable contrast against the hero.
- Support keyboard navigation.
- Adapt to smaller screens.

### 6.3 Navigation destinations

Use the existing route structure:

| Navigation label | Destination |
|---|---|
| About | `/about` |
| Expertise | `/expertise` |
| Work | `/work` |
| The Lab | `/lab` |
| Insights | `/insights` |
| Contact | `/contact` |

Do not create duplicate routes for homepage sections.

If a navigation item is intended to point to a homepage section instead, make that decision explicit and preserve predictable navigation behaviour.

### 6.4 Mobile navigation

On smaller screens:

- Replace the horizontal navigation with a compact menu.
- Use an accessible menu trigger.
- Maintain clear open and closed states.
- Support keyboard interaction.
- Support Escape-key dismissal.
- Keep focus within modal navigation when applicable.
- Return focus to the trigger when the menu closes.
- Prevent content from being obscured.

---

## 7. HERO SECTION

**Component:** `HomeHero`

### 7.1 Purpose

The hero is the primary visual and communication anchor of the homepage.

It must immediately communicate the LOYOHENOCH professional identity while presenting the approved architectural 3D artwork.

### 7.2 Reference composition

The hero uses:

- Full-width dark background.
- Brand header.
- Small uppercase discipline label.
- Large LOYOHENOCH heading.
- Professional role headline.
- Short positioning statement.
- Two calls to action.
- Large architectural 3D object occupying the right side.
- Scroll indicator at the bottom left.

### 7.3 Content structure

#### Discipline label

Display:

`DESIGN / ENGINEERING / INNOVATION`

Use small uppercase typography, restrained letter spacing and a subtle horizontal divider.

#### Primary heading

Display:

`LOYOHENOCH`

This must be the primary H1.

The name should be visually dominant without causing overflow on mobile.

#### Professional role headline

The reference displays:

`Digital Designer & Software Developer`

The established professional identity also includes:

`Creative Technologist`

Preserve all three disciplines in the homepage content.

The implementation may use the reference's two-line headline and communicate Creative Technologist through the surrounding content, provided that the complete professional identity remains clear and discoverable.

#### Supporting statement

Use the approved positioning statement:

"I transform ideas into meaningful digital experiences through design, technology and intelligent engineering."

Do not replace it with generic marketing copy.

#### Primary CTA

Label:

`Explore Selected Work`

Destination:

`#selected-work`

Behaviour:

- Scroll to the selected-work section.
- Use native anchor semantics.
- Respect reduced-motion preferences.
- Maintain keyboard accessibility.

#### Secondary CTA

Label:

`Let's Collaborate`

Destination:

`/contact`

Behaviour:

- Navigate to the contact page.
- Use the approved secondary/text-link treatment.
- Include a subtle directional icon.

#### Scroll indicator

Display a compact scroll cue at the bottom-left of the hero.

It should communicate that more content is available below.

The indicator must not be essential to navigation.

### 7.4 3D artwork

The right side of the hero uses the LOYOHENOCH architectural 3D composition.

The reference artwork features:

- Geometric architectural forms.
- A strong purple structural element.
- Transparent mint architectural panels.
- A circular metallic form.
- Concrete and metallic materials.
- Controlled lighting.
- Reflective flooring.
- A dark architectural environment.

The implementation must use the approved GLB asset if it exists.

Do not recreate the object with unrelated generic 3D primitives simply to approximate the reference.

### 7.5 Desktop layout

- Header at the top.
- Text composition primarily on the left.
- 3D composition primarily on the right.
- Dark visual environment across the full section.
- Clear separation between text and artwork.
- CTAs grouped beneath the supporting statement.
- Scroll indicator near the lower-left edge.

The 3D artwork must not obscure the heading or CTAs.

### 7.6 Responsive layout

**Tablet**

- Reduce typography and artwork scale.
- Adjust text and model positioning.
- Preserve readable content.
- Prevent overlap.

**Mobile**

- Use a controlled vertical composition.
- Keep the brand and navigation accessible.
- Prioritise the name and professional role.
- Scale or reposition the 3D model.
- Preserve CTA visibility.
- Avoid forcing the desktop two-column composition into a narrow screen.

If the full 3D composition is too expensive or visually crowded on mobile, use the approved static fallback or a simplified presentation.

### 7.7 Loading behaviour

- Render essential hero text immediately.
- Do not block page content while the GLB loads.
- Display a suitable static fallback.
- Handle model-loading failure gracefully.
- Avoid layout shifts.
- Respect reduced-motion preferences.

---

## 8. ABOUT ME SECTION

**Component:** `HomeAbout`

### 8.1 Purpose

Introduce the professional behind LOYOHENOCH and explain the relationship between design, engineering and innovation.

### 8.2 Reference composition

The section uses a warm off-white background.

Left side:

- Small section label: `ABOUT ME`.
- Large two-line heading.
- Short professional introduction.
- Learn More link.

Middle area:

- Vertical divider.
- Location.
- Professional identity.
- Professional purpose.

Right side:

- Three discipline panels.
- Each panel contains an image.
- Discipline title.
- Short description.
- Coloured bottom accent.

### 8.3 Main heading

Use:

`Creative mind. Technical depth.`

Use mint to accent the word `depth.`

Maintain the reference's bold editorial typography.

### 8.4 Introduction

Use concise content that communicates the user's actual professional identity.

Suggested approved content:

"I am a digital designer and software developer passionate about building elegant, functional and impactful digital solutions for businesses and communities."

Do not invent years of experience, client numbers or achievements.

### 8.5 Professional information

The reference presents three compact information items.

**Location**

`Based in Uganda`

**Professional identity**

`Digital Designer · Software Developer · Creative Technologist`

**Purpose**

`Building digital for a better tomorrow`

Use appropriate Lucide icons.

These items should align consistently and remain readable on smaller screens.

### 8.6 Three discipline panels

Implement three reusable panels.

#### Panel 1 — Design

Description:

`Branding, graphics, UX/UI and visual communication.`

Reference visual:

A dark, refined design-related image with a creative visual instrument.

Accent:

Purple.

#### Panel 2 — Engineering

Description:

`Web applications, databases and software systems.`

Reference visual:

A dark green technical/software development image.

Accent:

Mint.

#### Panel 3 — Innovation

Description:

`AI, automation and intelligent solutions.`

Reference visual:

An abstract digital brain/network visual.

Accent:

Off-black.

### 8.7 Interaction

The panels may link to `/expertise` or an appropriate discipline detail route.

Do not introduce unnecessary hover animations.

Each panel must remain understandable without hover.

### 8.8 Responsive behaviour

- Desktop: introduction and information on the left, discipline panels on the right.
- Tablet: reorganise the information and panels without compressing content.
- Mobile: stack the introduction, information and discipline panels.
- Images must preserve their intended aspect ratio.
- Descriptions must remain readable.

---

## 9. SELECTED WORK SECTION

**Component:** `SelectedWork`

Section anchor:

`selected-work`

### 9.1 Purpose

Showcase real work as evidence of professional capability.

This section is a major portfolio conversion area.

It must allow visitors to understand the nature of the work, the user's role and the value of each project.

### 9.2 Reference composition

The section uses a warm off-white background.

Top area:

- Small label: `SELECTED WORK`.
- Large heading: `Projects that make an impact.`
- Purple accent on the word `impact.`
- Compact previous/next navigation controls.

Main area:

- Large featured project on the left.
- Two smaller supporting projects on the right.

### 9.3 Featured project

The supplied reference uses WAMU Pay as the featured project.

The card includes:

- Project image.
- Project name.
- Category badge.
- Short description.
- User's role.
- Technology information.
- View Case Study CTA.

Reference content:

**Project:** WAMU Pay

**Category:** Fintech

**Description:** WhatsApp-native financial services platform for Uganda.

**Role:** Product Design & Development

**Technology:** WhatsApp, Flutter, Supabase.

The development agent must verify the actual project record and technology information before publishing. Do not silently substitute technologies or invent implementation details.

The project image should use the actual approved asset.

### 9.4 Supporting projects

The reference shows two supporting projects.

**Project 1 — LEIR Listening Portal**

Description:

`Diagnostic interview application for MGLSD.`

CTA:

`View Case Study`

**Project 2 — Loyoh Designs**

Description:

`Creative design and branding solutions.`

CTA:

`View Case Study`

Use the corresponding actual project records and image assets.

### 9.5 Project data requirements

The selected-work section must be content-driven.

Do not permanently hardcode the reference projects into the component.

Use the existing portfolio data model.

Expected project fields, subject to schema inspection:

- Title.
- Slug.
- Short description.
- Category.
- Featured status.
- Thumbnail or cover image.
- User role.
- Technologies.
- Publication status.
- Display order.

Only published projects should be visible publicly.

Draft or unpublished project content must never leak into public homepage queries.

### 9.6 Featured project selection

The homepage should support configurable featured projects.

Suggested behaviour:

1. Retrieve published projects marked as featured.
2. Order by configured display order.
3. Present the primary project in the large layout.
4. Present supporting projects in smaller layouts.
5. Handle fewer than three available projects gracefully.
6. Display a useful empty state when no projects are published.

Do not fabricate sample projects to fill empty spaces in production.

### 9.7 Carousel controls

The reference shows previous and next controls.

If the homepage supports multiple featured project groups, implement working previous/next controls.

Requirements:

- Keyboard accessible.
- Clearly labelled.
- Correctly update the displayed project.
- Provide appropriate disabled states.
- Maintain predictable focus behaviour.
- Respect reduced-motion preferences.

Do not implement decorative arrows that do nothing.

If only one project group exists, hide or disable the controls appropriately.

### 9.8 Project navigation

Each project must link to its actual case-study route:

`/work/[slug]`

The CTA must use the project's real slug.

### 9.9 Responsive behaviour

Desktop:

- Large featured project on the left.
- Supporting projects stacked on the right.

Tablet:

- Reduce image and content proportions.
- Preserve project hierarchy.

Mobile:

- Stack project presentations.
- Keep titles and descriptions readable.
- Maintain accessible navigation.
- Prevent images from forcing horizontal overflow.

---

## 10. MY APPROACH SECTION

**Component:** `HomeApproach`

### 10.1 Purpose

Communicate the working process used to transform ideas into reliable digital solutions.

### 10.2 Reference composition

The section uses:

- Full-width dark background.
- Purple architectural graphic flowing across the background.
- Introduction on the left.
- Five process stages arranged horizontally on desktop.
- Numbered circular indicators.
- Connecting horizontal lines.

### 10.3 Section heading

Label:

`MY APPROACH`

Main heading:

`From idea to impact.`

Use mint to accent `impact.`

Supporting statement:

`A proven process that turns ideas into reliable, scalable and successful digital solutions.`

CTA:

`Discover My Process`

The CTA must link to the relevant process information. Use the existing route if one exists; otherwise, use an appropriate section or `/about` anchor. Do not create an unnecessary new route.

### 10.4 Five process stages

Implement the following five stages in the specified order.

| Number | Stage | Description |
|---|---|---|
| 01 | Understand | Explore needs and opportunities. |
| 02 | Conceptualise | Shape ideas into strategies. |
| 03 | Design | Create exceptional experiences. |
| 04 | Engineer | Build with precision and purpose. |
| 05 | Launch | Deliver and optimise. |

Each stage must contain:

- Number.
- Stage name.
- Short description.
- Consistent alignment.

### 10.5 Desktop behaviour

- Introduction occupies the left portion.
- Five stages run horizontally.
- Circular numbers align consistently.
- Connecting lines visually link the stages.
- Background artwork remains subordinate to the content.

### 10.6 Responsive behaviour

On smaller screens, do not compress five stages into unreadable columns.

Use a vertical or compact timeline layout.

Maintain:

- Number visibility.
- Stage order.
- Clear connecting structure.
- Readable descriptions.
- Appropriate spacing.

### 10.7 Background artwork

Use the approved brand-aligned purple architectural visual if available.

Avoid generic gradient blobs or randomly generated decorative shapes.

The artwork must not reduce text contrast.

---

## 11. FOOTER

**Component:** `SiteFooter`

### 11.1 Reference composition

The footer uses a full-width dark background and compact horizontal layout.

It contains:

- Brand mark.
- Brand name.
- Main navigation.
- Social links.
- Copyright.
- Privacy link.

### 11.2 Required content

**Brand**

LOYOHENOCH

**Navigation**

- About.
- Expertise.
- Work.
- The Lab.
- Insights.
- Contact.

**Social links**

Use only verified and configured social URLs.

The reference shows LinkedIn, GitHub and YouTube icons. Include them only where the actual profile destinations are configured.

**Copyright**

Use a dynamically generated current year.

**Privacy**

Link to `/privacy`.

### 11.3 Responsive behaviour

On mobile:

- Reorganise the footer vertically.
- Preserve the brand.
- Keep navigation discoverable.
- Present social links with accessible labels.
- Keep copyright and privacy links readable.

---

## 12. RESPONSIVE ENGINEERING

The reference is a desktop-oriented composition. The implementation must adapt its visual structure to different screen sizes rather than simply scale the entire page.

### Required viewport checks

Test at minimum:

- 375 × 812.
- 390 × 844.
- 768 × 1024.
- 1024 × 768.
- 1280 × 800.
- 1440 × 900.
- 1920 × 1080.

### Global requirements

- No unintended horizontal scrolling.
- No overlapping navigation.
- No clipped headings.
- No text hidden behind the 3D model.
- No inaccessible CTAs.
- No distorted project images.
- No unreadable process timeline.
- No layout shifts caused by late-loading assets.

The implementation should be fluid between these reference viewport sizes.

---

## 13. ANIMATION AND INTERACTION

Use the approved motion stack and existing project conventions.

### Appropriate motion

- Subtle hero model movement.
- Controlled 3D pointer interaction where suitable.
- Button hover feedback.
- Project transition effects.
- Subtle section reveal effects.
- Navigation transitions.
- Controlled scroll-based visual effects.

### Restrictions

- No scroll-jacking.
- No unnecessary parallax.
- No excessive animation.
- No delayed display of essential content.
- No animation that prevents normal navigation.
- No animation that compromises readability.

Respect `prefers-reduced-motion`.

The homepage must remain fully usable without animation.

---

## 14. SEO AND METADATA

Implement homepage metadata using the project's established metadata architecture.

Required:

- Descriptive page title.
- Meta description.
- Canonical URL.
- Open Graph title.
- Open Graph description.
- Open Graph image.
- Appropriate social preview metadata.
- Favicon and brand assets.
- Structured data where appropriate and supported by verified information.

Suggested title:

`LOYOHENOCH | Digital Designer, Software Developer & Creative Technologist`

Suggested description:

`Explore LOYOHENOCH — digital design, software development and intelligent digital solutions built through creativity, technology and engineering.`

Do not add invented awards, credentials, testimonials or business claims to structured data.

---

## 15. PERFORMANCE REQUIREMENTS

The homepage must meet the project's approved performance targets:

| Metric | Target |
|---|---:|
| Largest Contentful Paint | ≤ 2.5 seconds |
| Interaction to Next Paint | ≤ 200 ms |
| Cumulative Layout Shift | ≤ 0.1 |

### Image optimisation

- Use Next.js image optimisation where appropriate.
- Provide correct image dimensions.
- Use responsive image sizing.
- Use modern image formats where supported.
- Avoid loading unnecessary high-resolution assets.
- Lazy-load below-the-fold imagery.

### 3D optimisation

- Lazy-load the hero scene where appropriate.
- Keep the static WebP fallback available.
- Avoid loading the same model multiple times.
- Use sensible rendering settings.
- Avoid unnecessary post-processing.
- Test on lower-powered devices.
- Do not block meaningful content while loading the model.

### Rendering strategy

Use server components by default.

Limit client-side JavaScript to interactive elements.

Avoid turning the entire homepage into a client component.

---

## 16. ACCESSIBILITY REQUIREMENTS

Target WCAG 2.2 AA.

Required:

- Semantic section structure.
- One clear primary H1.
- Logical heading hierarchy.
- Keyboard-accessible navigation.
- Visible focus states.
- Accessible CTA labels.
- Descriptive project image alternatives.
- Decorative images hidden from assistive technologies where appropriate.
- Accessible carousel controls.
- Sufficient colour contrast.
- Reduced-motion support.
- Accessible mobile navigation.
- Logical reading order.
- Touch targets meeting applicable accessibility requirements.

Do not rely on purple, mint or other colour differences alone to communicate meaning.

The 3D scene must not be the only way a user can understand the hero's content.

---

## 17. SECURITY AND DATA INTEGRATION

The homepage is public-facing, but it consumes data from the application's content system.

Required boundaries:

- Public queries must return published content only.
- Draft and unpublished projects must remain private.
- Do not expose private CMS records.
- Do not expose Supabase service-role credentials.
- Do not implement administrative permissions in the browser alone.
- Validate any dynamic content before rendering where appropriate.
- Use trusted internal routes for project links.
- Avoid unsafe HTML rendering.

The public homepage must not expose internal CMS metadata, private enquiries or administrative information.

---

## 18. EXPECTED COMPONENT ARCHITECTURE

Adapt the following proposal to the actual repository.

```text
components/
  layout/
    site-header
    site-footer

  home/
    home-hero
    hero-scene
    hero-fallback
    home-about
    discipline-card
    selected-work
    featured-project
    supporting-project-card
    project-carousel-controls
    home-approach
    approach-step

  ui/
    button
    container
    section-heading
```

### Component responsibilities

**HomeHero**

Handles hero content, CTA composition and the 3D visual integration.

**HeroScene**

Handles the approved GLB rendering and associated loading/error states.

**HeroFallback**

Displays the static WebP alternative.

**HomeAbout**

Displays the professional introduction and supporting information.

**DisciplineCard**

Displays one of the three professional disciplines.

**SelectedWork**

Retrieves and organises the featured public project records.

**FeaturedProject**

Displays the primary project presentation.

**SupportingProjectCard**

Displays supporting projects.

**HomeApproach**

Displays the process introduction and five stages.

**ApproachStep**

Displays one process stage.

**SiteHeader**

Provides global navigation.

**SiteFooter**

Provides global footer content.

Avoid creating components for simple markup that does not benefit from reuse.

---

## 19. FILES EXPECTED TO CHANGE

The development agent must inspect the actual repository before confirming these paths.

| File or area | Responsibility |
|---|---|
| Homepage route | Compose the homepage |
| Homepage components | Implement the five sections |
| Shared header | Public navigation |
| Shared footer | Global footer |
| Project data integration | Retrieve published featured projects |
| 3D hero integration | Load approved GLB and fallback |
| Homepage metadata | SEO and social previews |
| Responsive styles | Adapt layouts |
| Unit/component tests | Verify behaviour and rendering |
| End-to-end tests | Verify complete homepage experience |

Do not create duplicate header, footer, button or container implementations if reusable equivalents already exist.

Do not modify unrelated pages as part of this specification.

---

## 20. TEST-DRIVEN DEVELOPMENT

Follow strict RED → GREEN → REFACTOR.

### RED

Write tests before implementation.

Cover:

- Homepage section rendering.
- Navigation destinations.
- Hero heading and CTA links.
- Discipline presentation.
- Selected project retrieval.
- Supporting project links.
- Empty project states.
- Process stage ordering.
- Footer links.
- Responsive navigation behaviour.
- Accessibility requirements.
- 3D fallback behaviour.

Confirm that the tests fail for the expected reasons.

### GREEN

Implement the smallest correct solution to satisfy the tests.

### REFACTOR

- Reuse shared components.
- Remove duplicated styles.
- Improve composition.
- Verify responsive layouts.
- Optimise asset loading.
- Preserve all passing tests.

Never weaken or disable tests to achieve a passing result.

---

## 21. ACCEPTANCE CRITERIA

### Header

- [ ] Correct brand mark and wordmark.
- [ ] Correct navigation labels.
- [ ] Correct route destinations.
- [ ] Contact accent treatment.
- [ ] Accessible mobile navigation.
- [ ] No overlap with hero content.

### Hero

- [ ] Full-width dark composition.
- [ ] LOYOHENOCH H1.
- [ ] Correct professional identity.
- [ ] Approved positioning statement.
- [ ] Primary and secondary CTAs work.
- [ ] 3D artwork uses the approved asset.
- [ ] Static fallback works.
- [ ] Content remains accessible without WebGL.
- [ ] No layout shift during model loading.

### About

- [ ] Correct heading and introduction.
- [ ] Uganda location information.
- [ ] Professional identity.
- [ ] Three discipline panels.
- [ ] Correct descriptions and accents.
- [ ] Responsive layout.

### Selected Work

- [ ] Correct section heading.
- [ ] Featured project is data-driven.
- [ ] Supporting projects are data-driven.
- [ ] Correct project images.
- [ ] Project roles and technology information are verified.
- [ ] Case-study links work.
- [ ] Carousel controls work when multiple project groups exist.
- [ ] Unpublished projects are not exposed.
- [ ] Empty and insufficient-data states work.

### My Approach

- [ ] Five stages appear in the correct order.
- [ ] Descriptions are correct.
- [ ] Desktop timeline works.
- [ ] Mobile timeline is readable.
- [ ] Background artwork does not reduce contrast.

### Footer

- [ ] Correct brand.
- [ ] Correct navigation.
- [ ] Verified social links.
- [ ] Dynamic copyright year.
- [ ] Privacy link.
- [ ] Responsive layout.

### Quality

- [ ] WCAG 2.2 AA requirements addressed.
- [ ] No horizontal overflow.
- [ ] No broken images.
- [ ] No console errors.
- [ ] No unnecessary client-side rendering.
- [ ] Performance targets tested.
- [ ] Production build succeeds.
- [ ] Existing application functionality remains intact.

---

## 22. CHECKS TO RUN

Inspect `package.json` before selecting commands.

Use the actual available project scripts for:

- TypeScript validation.
- ESLint.
- Unit tests.
- Component tests.
- Playwright.
- Accessibility checks.
- Production build.

Expected tools, subject to repository installation:

- Vitest.
- React Testing Library.
- Playwright.
- axe-core.

Do not invent package scripts.

Report the actual commands executed and their results.

---

## 23. MANUAL TEST PLAN

### Hero

1. Open `/`.
2. Confirm the header and hero composition.
3. Verify the professional identity.
4. Test both CTAs.
5. Confirm the 3D model loads.
6. Simulate a failed model load.
7. Confirm the fallback appears.
8. Test reduced-motion behaviour.

### About

1. Inspect the introduction.
2. Verify all professional information.
3. Inspect the three discipline panels.
4. Test panel links.
5. Resize the viewport.
6. Confirm readable mobile presentation.

### Selected Work

1. Verify the featured project.
2. Verify supporting projects.
3. Open each case study.
4. Test previous/next controls.
5. Test the section with only one project.
6. Test the section with no published projects.
7. Confirm unpublished content is not displayed.

### My Approach

1. Confirm all five stages.
2. Check stage order.
3. Inspect connecting lines.
4. Resize to tablet and mobile.
5. Verify readable descriptions.

### Footer

1. Verify navigation destinations.
2. Open social links.
3. Verify privacy navigation.
4. Confirm the current year.
5. Inspect mobile layout.

### Responsive verification

Test all specified viewport sizes.

Confirm that no important text, image, navigation item or CTA is clipped, obscured or inaccessible.

---

## 24. DEFINITION OF DONE

SPEC-002 is complete when:

1. The homepage reproduces the major visual composition of the supplied reference.
2. The approved design system is reused.
3. All five homepage sections are implemented.
4. The 3D hero follows the approved architecture.
5. Project content is connected to the established content system.
6. Public content respects publication status.
7. Navigation and CTAs work.
8. Responsive layouts are verified.
9. Accessibility requirements are addressed.
10. Performance requirements are tested.
11. Automated tests pass.
12. No unrelated features are modified.

---

## 25. IMPLEMENTATION REPORT REQUIRED

At completion, provide:

**A. Summary**
- What was implemented.
- How it maps to the supplied homepage reference.

**B. Files changed**
- Exact file paths.
- Purpose of each change.

**C. Visual verification**
- Desktop screenshots.
- Tablet screenshots.
- Mobile screenshots.
- Any documented visual deviations.

**D. Content integration**
- Data sources used.
- Project records displayed.
- Publication filtering behaviour.

**E. 3D implementation**
- GLB asset used.
- Static fallback used.
- Loading strategy.
- Performance observations.

**F. Testing**
- Commands executed.
- Results.
- Accessibility findings.
- Performance measurements.

**G. Outstanding issues**
- Known limitations.
- Missing assets.
- Content requiring confirmation.
- Decisions requiring owner approval.

---

## 26. STRICT IMPLEMENTATION RULES

1. Treat the supplied homepage image as the primary visual reference.
2. Use SPEC-001 as the design foundation where implemented.
3. Preserve the approved LOYOHENOCH brand identity.
4. Do not generate a generic AI portfolio layout.
5. Do not replace the architectural 3D direction with generic decorative graphics.
6. Do not invent project details or achievements.
7. Do not hardcode production project records into reusable components.
8. Do not expose unpublished CMS content.
9. Do not introduce unnecessary animation or dependencies.
10. Do not compromise mobile usability for desktop fidelity.
11. Do not introduce a 3D CMS or Studio.
12. Do not modify unrelated application features.
13. Do not claim tests or visual checks passed unless they were actually performed.
14. Do not proceed to another feature specification within this task.

**FINAL INSTRUCTION**

Implement the LOYOHENOCH homepage as a carefully engineered digital portfolio experience. Preserve the reference's architectural hero, editorial composition, three-discipline identity, selected-project presentation and five-stage process. Prioritise visual fidelity, content accuracy, responsive behaviour, accessibility, performance and maintainability.