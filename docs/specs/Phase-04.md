# SPEC-004 — LOYOHENOCH Expertise Page
**Feature Implementation Specification**

| Document property | Value |
|---|---|
| Project | LOYOHENOCH Personal Portfolio |
| Specification ID | SPEC-004 |
| Feature | Expertise Page |
| Route | `/expertise` |
| Reference image | `LoyohEnoch Expertise Portfolio Landing Page.webp` |
| Reference dimensions | 1024 × 1536 px |
| Status | Ready for repository inspection and implementation review |
| Prerequisite | SPEC-001 — Design System |
| Related specifications | SPEC-002 — Home Page; SPEC-003 — About Page |
| Proposed document path | `docs/specifications/01-public-website/expertise-page.md` |

---

## 1. GOAL

Implement the LOYOHENOCH Expertise Page as a clear presentation of the professional capabilities, technical skills and services offered by the brand.

The page must communicate how three complementary disciplines—Design, Engineering and Innovation—combine to deliver meaningful digital solutions.

The implementation must faithfully reproduce the supplied visual reference while following the established LOYOHENOCH design system, shared components, architecture and engineering standards.

### Primary objectives

1. Introduce the professional expertise through a strong architectural hero.
2. Explain the three main disciplines: Design, Engineering and Innovation.
3. Present the technical skills and tools used to build digital solutions.
4. Connect technical capabilities to practical client services.
5. Provide clear paths to the Work and Contact pages.
6. Reuse the global header, footer and design-system components.
7. Deliver responsive, accessible and performant layouts.
8. Keep technology and service claims accurate.

This specification covers `/expertise` only. It does not implement the Work, Lab, About or Contact pages.

---

## 2. REFERENCE DESIGN ANALYSIS

The supplied reference is a vertically structured editorial page using alternating dark and warm off-white surfaces.

### Main visual regions

| Region | Background | Purpose |
|---|---|---|
| 01. Expertise Hero | Dark architectural environment | Establish the professional capabilities |
| 02. My Expertise | Warm off-white | Explain the three disciplines |
| 03. Technical Skills | Split dark and off-white composition | Present the technology stack |
| 04. Let's Collaborate | Dark architectural composition | Convert expertise into service enquiries |
| 05. Footer | Dark | Global navigation and social links |

### Visual direction

- Swiss editorial composition.
- Strong serif display headings.
- Clean sans-serif supporting text.
- Deep charcoal architectural backgrounds.
- Warm off-white content surfaces.
- Purple and mint accents.
- Thin dividers.
- Geometric artwork.
- Consistent outline iconography.
- Controlled use of rounded surfaces.

Avoid turning the page into a generic technology-logo directory or SaaS feature grid.

### Approved brand tokens

Use the existing design-system tokens:

- Primary purple: `#5F39FF`
- Secondary mint: `#20D9A1`
- Off-white: `#F7F5F2`
- Off-black: `#1A1A1A`
- Supporting slate: `#657892`
- Mist: `#C3E8D6`

Use Inter and Open Sans according to the approved design system. The reference uses expressive serif display headings; reuse the approved display typography established in SPEC-001 rather than introducing an unrelated font.

---

## 3. SKILLS AND DOCUMENTATION TO READ

Before implementation, inspect the actual repository.

Read where available:

- `AGENTS.md`
- `README.md`
- `package.json`
- SPEC-001 Design System.
- SPEC-002 Home Page.
- SPEC-003 About Page.
- Existing route conventions.
- Existing shared layout components.
- Existing button and icon components.
- Existing technology and service content models.
- Existing media and image optimisation conventions.
- Existing SEO and metadata conventions.

Read installed library documentation where relevant.

Do not claim to have inspected files or documentation that are not available.

---

## 4. CODE AND ARCHITECTURE INSPECTION

Inspect the following before modifying the repository.

### 4.1 Routing

Verify:

- Next.js App Router structure.
- Existing `/expertise` route.
- Root layout.
- Route groups.
- Server/client component boundaries.
- Existing metadata conventions.

### 4.2 Shared components

Inspect:

- Site header.
- Site footer.
- Container and section components.
- Button variants.
- Typography components.
- Icon system.
- Card components.
- Responsive grid utilities.
- Background artwork and decorative components.

Reuse existing components wherever possible.

### 4.3 Content architecture

Inspect whether the CMS or application already supports:

- Professional disciplines.
- Skills and capabilities.
- Technology stack entries.
- Services.
- Service descriptions.
- Icons and images.
- Display order.
- Published/draft states.

Do not create duplicate data structures for content that already exists.

### 4.4 Existing assets

Inspect available:

- Hero architectural artwork.
- Technology logos.
- Discipline illustrations.
- Brand graphics.
- Icon assets.
- Fonts.
- Background patterns.

Use approved assets where available.

---

## 5. PAGE STRUCTURE

Implement the following page composition:

```text
Expertise Page
│
├── Site Header
│
├── Expertise Hero
│   ├── Section Label
│   ├── Main Heading
│   ├── Supporting Introduction
│   └── Architectural 3D Artwork
│
├── My Expertise
│   ├── Section Introduction
│   ├── Design
│   ├── Engineering
│   └── Innovation
│
├── Technical Skills
│   ├── Section Introduction
│   ├── Explore My Work CTA
│   └── Technology Grid
│       ├── Next.js
│       ├── React
│       ├── TypeScript
│       ├── Tailwind CSS
│       ├── Supabase
│       ├── Three.js
│       ├── React Three Fiber
│       ├── GSAP
│       ├── Motion
│       └── Zod
│
├── Let's Collaborate
│   ├── Collaboration Introduction
│   ├── Service List
│   ├── Brand Statement
│   └── Get in Touch CTA
│
└── Site Footer
```

---

## 6. HEADER AND NAVIGATION

**Component:** `SiteHeader`

### Reference composition

Left:

- LOYOHENOCH brand mark.
- Wordmark.
- Vertical divider.

Right:

- About.
- Expertise.
- Work.
- The Lab.
- Insights.
- Contact.

The Expertise navigation item is active, indicated by a mint underline.

### Requirements

- Reuse the global header.
- Set Expertise as the active route.
- Preserve the approved logo and wordmark.
- Use the shared navigation configuration.
- Support keyboard navigation.
- Use the existing responsive mobile navigation.
- Maintain sufficient contrast over the dark hero.
- Do not duplicate the global header.

### Navigation destinations

| Label | Route |
|---|---|
| About | `/about` |
| Expertise | `/expertise` |
| Work | `/work` |
| The Lab | `/lab` |
| Insights | `/insights` |
| Contact | `/contact` |

---

## 7. EXPERTISE HERO

**Component:** `ExpertiseHero`

### 7.1 Purpose

Establish the breadth of the professional skill set and communicate the connection between design, development and innovation.

### 7.2 Reference composition

The hero is a full-width dark architectural environment.

Left side:

- Section label.
- Large editorial heading.
- Supporting introduction.

Right side:

- Large geometric architectural artwork.
- Purple vertical structural form.
- Mint translucent geometric forms.
- Circular metallic element.
- Reflective architectural floor.

The reference has no prominent hero CTA. Preserve this restrained composition rather than adding an unnecessary button.

### 7.3 Section label

Display:

`EXPERTISE`

Use small uppercase typography and a thin horizontal divider.

### 7.4 Main heading

Use the exact reference wording:

`Skills that build solutions.`

Visual treatment:

- Two-line desktop composition.
- Large editorial serif typography.
- White primary text.
- Mint accent on `solutions.`
- Strong line-height and controlled width.
- Clear hierarchy.

The heading must remain readable on narrow screens.

### 7.5 Supporting introduction

Use:

`A multidisciplinary skill set spanning design, development and innovation to turn ideas into impactful digital experiences.`

Requirements:

- Sans-serif body typography.
- Controlled maximum width.
- Readable line height.
- White or approved high-contrast text colour.

### 7.6 Architectural artwork

Reproduce the reference's sculptural geometric composition.

Visual elements:

- Deep architectural background.
- Purple upright structural element.
- Mint translucent geometric structures.
- Circular metallic form.
- Solid architectural plinths.
- Reflective floor.
- Controlled lighting and depth.

### 7.7 3D implementation decision

The established project decision is to use one optimised interactive GLB model for the homepage hero, with a static WebP fallback.

Do not introduce a second interactive 3D scene simply to reproduce the Expertise hero.

Preferred implementation order:

1. Reuse an approved static render or existing brand artwork if suitable.
2. Use an optimised static WebP/AVIF architectural composition.
3. Use lightweight CSS/SVG geometry only where it genuinely improves fidelity.
4. Reuse the existing GLB only if the existing scene and implementation architecture support the required composition without introducing unnecessary complexity.

The Expertise hero must not block page rendering.

### 7.8 Responsive behaviour

**Desktop**

- Text aligned left.
- Architectural artwork aligned right.
- Dark background spans the viewport.
- Heading remains the dominant element.

**Tablet**

- Reduce artwork scale.
- Adjust text width.
- Prevent geometric artwork from overlapping text.

**Mobile**

- Stack or reposition the artwork.
- Preserve heading readability.
- Avoid excessive vertical height.
- Ensure the artwork does not obscure the supporting introduction.
- Use a static optimised visual where necessary.

---

## 8. MY EXPERTISE SECTION

**Component:** `MyExpertise`

### 8.1 Purpose

Explain the three professional disciplines and how each contributes to delivering digital solutions.

### 8.2 Reference composition

Warm off-white background.

Left column:

- Section label: `MY EXPERTISE`.
- Large editorial heading.
- Supporting paragraph.

Right side:

- Three discipline columns.
- Icon tiles.
- Discipline titles.
- Descriptions.
- Skill lists.
- Vertical separators.

### 8.3 Section heading

Use:

`Bridging creativity, technology and innovation.`

Visual treatment:

- Three-line desktop composition.
- Serif display typography.
- Purple accent on `innovation.`
- Dark primary text.

### 8.4 Supporting statement

Use:

`I combine design thinking, engineering expertise and AI-driven innovation to create digital solutions that inspire, perform and grow.`

Do not introduce additional unverified claims.

### 8.5 Discipline 1 — Design

**Title:** Design

**Icon:** Pen tool or pen nib.

**Description:**

`Crafting compelling brand experiences and intuitive user interfaces.`

**Skills:**

- Brand Design
- UX/UI Design
- Visual Communication
- Digital Product Design

**Visual treatment:**

- Light purple icon tile.
- Dark outline icon.
- Dark heading.
- Purple skill indicators.
- Warm off-white background.

**Accent:** Primary purple.

### 8.6 Discipline 2 — Engineering

**Title:** Engineering

**Icon:** Code.

**Description:**

`Building robust, scalable and high-performance digital solutions.`

**Skills:**

- Web Development
- Full-Stack Engineering
- APIs & Integrations
- Database Architecture

**Visual treatment:**

- Mint icon tile.
- Dark code icon.
- Dark heading.
- Mint skill indicators.
- Warm off-white background.

**Accent:** Secondary mint.

### 8.7 Discipline 3 — Innovation

**Title:** Innovation

**Icon:** Brain or intelligent technology symbol.

**Description:**

`Exploring and applying intelligent technologies for greater impact.`

**Skills:**

- AI Integration
- Automation
- Emerging Tech
- Smart Solutions

**Visual treatment:**

- Dark icon tile.
- White outline icon.
- Dark heading.
- Dark skill indicators.
- Warm off-white background.

**Accent:** Off-black.

### 8.8 Layout

Desktop:

- Left introduction column.
- Three discipline columns on the right.
- Thin vertical separators.
- Balanced column widths.
- Consistent icon tile dimensions.

Tablet:

- Reduce column gaps.
- Reflow the introduction where needed.
- Avoid cramped descriptions and skill lists.

Mobile:

- Stack the introduction and discipline groups.
- Maintain the order Design → Engineering → Innovation.
- Use horizontal separators instead of desktop vertical dividers.
- Keep skill lists readable.
- Preserve icon tile proportions.

### 8.9 Interaction

Discipline content must be understandable without hover.

If discipline columns are linked, use existing relevant destinations only. Do not invent new routes.

Hover states should be restrained and consistent with the design system.

---

## 9. TECHNICAL SKILLS SECTION

**Component:** `TechnicalSkills`

### 9.1 Purpose

Present the technologies used to design, develop and deliver digital products.

This section must provide a concise visual overview of the technology stack without implying that a logo represents a formal certification.

### 9.2 Reference composition

A split layout.

Left panel:

- Dark background.
- Angled boundary against the light panel.
- Section label: `TECHNICAL SKILLS`.
- Large heading: `Tools I Use`.
- Supporting paragraph.
- Explore My Work CTA.

Right panel:

- Warm off-white background.
- Two rows of five technology tiles.
- Each tile contains a technology logo and name.
- Subtle borders and restrained shadows.

### 9.3 Left panel content

Section label:

`TECHNICAL SKILLS`

Heading:

`Tools I Use`

Supporting text:

`A modern technology stack to build, create and innovate.`

CTA:

`Explore My Work`

Destination:

`/work`

Visual treatment:

- Dark panel.
- White heading.
- White supporting text.
- Purple outlined CTA.
- Directional arrow.
- Diagonal or angled panel boundary.

The angled boundary should be implemented responsively. Do not use fixed-position geometry that creates horizontal overflow.

### 9.4 Technology grid

Display the following ten technologies in the reference order.

| Technology | Display label | Brand asset |
|---|---|---|
| Next.js | Next.js | Approved Next.js mark |
| React | React | Approved React mark |
| TypeScript | TypeScript | Approved TypeScript mark |
| Tailwind CSS | Tailwind CSS | Approved Tailwind mark |
| Supabase | Supabase | Approved Supabase mark |
| Three.js | Three.js | Approved Three.js mark |
| React Three Fiber | React Three Fiber | Approved R3F mark |
| GSAP | GSAP | Approved GSAP mark |
| Motion | Motion | Approved Motion mark |
| Zod | Zod | Approved Zod mark |

### 9.5 Technology tile requirements

Each tile must contain:

- Technology logo.
- Technology name.
- Consistent alignment.
- Predictable dimensions.
- Adequate internal spacing.
- Subtle border.
- Restrained shadow or elevation.
- Clear visual contrast.

Logos must retain their correct proportions and brand colours.

Use official or properly licensed logo assets.

Do not recreate recognisable technology logos using arbitrary text or inaccurate shapes.

### 9.6 Grid layout

Desktop:

- Five columns.
- Two rows.
- Consistent tile dimensions.
- Even horizontal and vertical spacing.

Tablet:

- Three or four columns depending on available width.
- Balanced row lengths.

Mobile:

- Two columns where appropriate.
- One column only where required by exceptionally narrow layouts.
- Maintain legible labels and touch-friendly spacing.

### 9.7 Technology content integrity

The technology list must reflect the actual approved stack and the owner's genuine usage.

Do not:

- Add technologies solely for visual completeness.
- Present logos as certifications.
- Claim advanced proficiency without evidence.
- Add unapproved frameworks or services.

If the actual implementation stack changes, update the list through the established content system.

### 9.8 CMS integration

Inspect the existing CMS architecture.

If a reusable technology or skills content model exists, use it.

If no model exists, initially use a typed, maintainable configuration rather than introducing a new database table without justification.

---

## 10. LET'S COLLABORATE SECTION

**Component:** `ExpertiseCollaboration`

### 10.1 Purpose

Connect the expertise presented above to the services a potential client can request.

The section must make the next step obvious: initiate a conversation about a project.

### 10.2 Reference composition

Full-width dark architectural section with three visual areas.

Left:

- Section label.
- Large heading.
- Supporting sentence.
- Primary CTA.

Middle:

- Four service offerings.
- Mint check icons.
- Thin vertical divider.

Right:

- Editorial brand statement.
- Purple architectural background artwork.

### 10.3 Section label

Display:

`LET'S COLLABORATE`

Use small uppercase typography and a thin horizontal divider.

### 10.4 Heading

Use:

`Ready to turn ideas into reality?`

Visual treatment:

- Large serif typography.
- White primary text.
- Mint accent on `reality?`
- Two-line desktop composition.

### 10.5 Supporting statement

Use:

`Let's work together to create something exceptional.`

### 10.6 Primary CTA

Label:

`Get in Touch`

Destination:

`/contact`

Visual treatment:

- Purple filled button.
- White text.
- Directional arrow.
- Consistent shared button dimensions.
- Accessible focus state.

### 10.7 Service list

Display these four offerings in the reference order.

1. Custom Web Solutions
2. AI Automation
3. Brand & Graphics Design
4. Digital Consulting

Each item includes a mint outline check icon.

Use a semantic list rather than decorative text elements.

The service labels must correspond to actual services the business offers.

### 10.8 Brand statement

Use:

`Design. Engineer. Innovate.`

Visual treatment:

- Editorial italic serif typography.
- White text.
- Three-line desktop composition.
- Short mint underline.

### 10.9 Background artwork

Use restrained purple sweeping architectural forms over a dark base.

The artwork should:

- Remain behind content.
- Preserve text contrast.
- Scale with the viewport.
- Avoid unnecessary animation.
- Reuse existing brand artwork where possible.

Do not introduce another interactive 3D experience.

### 10.10 Responsive behaviour

Desktop:

- Three-column composition.
- Left introduction.
- Middle service list.
- Right brand statement.
- Vertical separators.

Tablet:

- Rebalance the columns.
- Allow the brand statement to move below the service list if necessary.

Mobile:

- Stack the introduction, service list and brand statement.
- Use horizontal separators.
- Keep the CTA visible.
- Avoid excessive section height.
- Maintain legible text over the background artwork.

---

## 11. FOOTER

**Component:** `SiteFooter`

Reuse the global footer implemented for the Home and About pages.

Reference elements:

- LOYOHENOCH logo.
- Brand name.
- Navigation links.
- LinkedIn.
- GitHub.
- YouTube.
- Dynamic copyright year.
- Privacy link.
- Purple and mint geometric artwork.

### Requirements

- Reuse the shared footer.
- Ensure all links navigate correctly.
- Use verified social profile URLs.
- Use dynamic copyright year.
- Support keyboard interaction.
- Use accessible social-link names.
- Stack elements on mobile without overflow.

Do not create an Expertise-specific footer.

---

## 12. RESPONSIVE ENGINEERING

The reference is desktop-oriented. Preserve its hierarchy rather than shrinking the full desktop layout.

### Required viewport tests

- 375 × 812.
- 390 × 844.
- 768 × 1024.
- 1024 × 768.
- 1280 × 800.
- 1440 × 900.
- 1920 × 1080.

### Responsive requirements

- No unintended horizontal scrolling.
- No clipped hero heading.
- No overlap between hero text and artwork.
- No squeezed discipline columns.
- No unreadable skill lists.
- No distorted technology logos.
- No uneven technology tiles.
- No clipped angled panel.
- No overlapping collaboration columns.
- No obscured CTAs.

Use the established design-system breakpoints unless repository inspection justifies a change.

---

## 13. MOTION AND INTERACTION

Use Motion or GSAP only where meaningful.

Permitted:

- Subtle hero artwork reveal.
- Controlled section transitions.
- Technology tile hover feedback.
- CTA hover and focus transitions.
- Subtle collaboration artwork movement.

Avoid:

- Scroll-jacking.
- Excessive parallax.
- Continuous animated decorative backgrounds.
- Unnecessary animated logo tiles.
- Animation that delays content visibility.
- Hover-only information.

Respect `prefers-reduced-motion`.

All functionality must remain usable with animations disabled.

---

## 14. IMAGE AND ASSET REQUIREMENTS

### Hero artwork

Prefer an approved static render or existing brand asset.

If the project has an appropriate reusable 3D asset, evaluate it before creating a new one.

Do not introduce a second interactive 3D scene without explicit approval.

### Discipline icons

Use the established Lucide outline icon system or approved custom icons.

Icons must be visually consistent.

### Technology logos

Use official or appropriately licensed brand marks.

Preserve their correct proportions and colours.

### Collaboration artwork

Reuse the existing LOYOHENOCH purple architectural graphic language.

### Asset organisation

Follow the repository's existing asset conventions.

Optimise images and avoid duplicate assets.

---

## 15. CONTENT AND DATA INTEGRATION

The page should use the existing content architecture where available.

### Suggested content groups

**Expertise introduction**
- Section label.
- Heading.
- Supporting introduction.

**Disciplines**
- Title.
- Description.
- Icon.
- Accent.
- Skills list.
- Display order.

**Technical skills**
- Technology name.
- Logo.
- Display order.
- Optional approved public description.

**Services**
- Service name.
- Description where appropriate.
- Display order.
- Publication status.

### Content integrity

Do not invent:

- Technology certifications.
- Proficiency rankings.
- Years of experience.
- Client counts.
- Project outcomes.
- Service guarantees.
- Professional qualifications.

The reference content is the approved starting point. Any additions must be verified.

### CMS rules

- Reuse existing content models.
- Use published public content only.
- Do not expose draft content.
- Do not introduce unnecessary database tables.
- Keep static content in typed configuration if the existing CMS does not support it and no dynamic editing requirement exists.

---

## 16. SEO AND METADATA

Suggested title:

`Expertise | LOYOHENOCH — Design, Engineering & Innovation`

Suggested description:

`Explore the design, engineering and innovation capabilities behind LOYOHENOCH, from brand design and software development to AI integration and automation.`

Implement:

- Page title.
- Meta description.
- Canonical URL.
- Open Graph title.
- Open Graph description.
- Open Graph image.
- Appropriate social preview metadata.
- Correct indexing behaviour.

Do not introduce unsupported proficiency or certification claims in metadata.

---

## 17. PERFORMANCE REQUIREMENTS

Use the approved project performance targets.

| Metric | Target |
|---|---:|
| LCP | ≤ 2.5 seconds |
| INP | ≤ 200 ms |
| CLS | ≤ 0.1 |

### Requirements

- Optimise hero artwork.
- Avoid unnecessary 3D loading.
- Use responsive image assets.
- Prevent image layout shifts.
- Use SVG or optimised raster assets for logos.
- Avoid loading duplicate icon libraries.
- Use server components by default.
- Limit client-side JavaScript.
- Avoid unnecessary animation dependencies.
- Ensure font loading does not cause layout shifts.

The page must remain usable on slower mobile connections.

---

## 18. ACCESSIBILITY REQUIREMENTS

Target WCAG 2.2 AA.

Requirements:

- Semantic landmarks.
- One primary H1.
- Logical heading hierarchy.
- Keyboard-accessible navigation.
- Visible focus indicators.
- Accessible CTA labels.
- Appropriate text contrast.
- Descriptive labels for meaningful icons.
- Decorative artwork hidden from assistive technologies.
- Technology names available as text, not only logos.
- Logical reading order.
- Reduced-motion support.
- Appropriate touch targets.

### Technology logo accessibility

Each technology tile must expose the technology name to assistive technologies.

Do not rely exclusively on the image's visual appearance.

### Icon accessibility

Decorative check and discipline icons should not create redundant screen-reader announcements.

---

## 19. SECURITY CONSIDERATIONS

The Expertise Page is public-facing.

Requirements:

- Public queries return only approved published content.
- Do not expose private CMS data.
- Do not expose authentication secrets.
- Never expose Supabase service-role credentials.
- Validate externally managed URLs.
- Avoid unsafe HTML rendering.
- Do not expose internal administrative metadata.

No privileged database operations should be performed by the public page.

---

## 20. EXPECTED COMPONENT ARCHITECTURE

Adapt this proposal to the actual repository.

```text
components/
  expertise/
    expertise-hero
    my-expertise
    discipline-column
    technical-skills
    technology-tile
    expertise-collaboration
    service-list
    service-list-item
```

Reuse shared components:

```text
components/
  layout/
    site-header
    site-footer

  ui/
    button
    container
    section-heading
    icon
```

### Component responsibilities

**ExpertiseHero**

Renders the hero heading, introduction and architectural artwork.

**MyExpertise**

Composes the introductory text and three discipline columns.

**DisciplineColumn**

Displays the discipline icon, title, description and skills.

**TechnicalSkills**

Composes the technical skills introduction and technology grid.

**TechnologyTile**

Displays a technology logo and accessible text label.

**ExpertiseCollaboration**

Composes the collaboration heading, service list and brand statement.

**ServiceList**

Displays the four service offerings.

### Architecture rules

- Reuse design-system components.
- Server components by default.
- Separate content from presentation.
- Avoid unnecessary client state.
- Avoid duplicated global components.
- Follow existing naming and folder conventions.

---

## 21. FILES EXPECTED TO CHANGE

The development agent must confirm actual repository paths before editing.

| File or area | Responsibility |
|---|---|
| Expertise route | Compose `/expertise` |
| Expertise components | Implement page sections |
| Shared header | Reuse active Expertise state |
| Shared footer | Reuse global footer |
| Technology assets | Add or reference approved technology logos |
| Hero assets | Add or reference architectural artwork |
| Content integration | Retrieve approved skills and services |
| Page metadata | Add Expertise-specific SEO |
| Responsive styles | Implement tablet and mobile layouts |
| Tests | Add component, accessibility and end-to-end tests |
| Documentation | Record implementation decisions |

Do not duplicate shared components.

Do not modify unrelated features.

---

## 22. TEST-DRIVEN DEVELOPMENT

Follow RED → GREEN → REFACTOR.

### RED — Write failing tests

Cover:

- `/expertise` route rendering.
- Hero section label.
- Hero heading.
- Supporting introduction.
- Hero artwork rendering.
- Three discipline columns.
- Correct discipline descriptions.
- Correct discipline skill lists.
- Ten technology tiles.
- Technology labels.
- Explore My Work destination.
- Four collaboration services.
- Brand statement.
- Get in Touch destination.
- Shared header.
- Active Expertise navigation state.
- Shared footer.
- Responsive layouts.
- Accessibility.
- Reduced-motion behaviour.
- Public-content boundaries.

Verify that tests fail for the expected reasons.

### GREEN — Implement

Implement the minimum correct solution to satisfy the tests.

### REFACTOR — Improve

- Remove duplication.
- Reuse design-system components.
- Improve semantic structure.
- Optimise assets.
- Improve responsive behaviour.
- Preserve passing tests.

Never disable or weaken tests to obtain a passing result.

---

## 23. ACCEPTANCE CRITERIA

### Header

- [ ] Shared header reused.
- [ ] Expertise is the active navigation item.
- [ ] Navigation links work.
- [ ] Mobile navigation works.

### Hero

- [ ] Dark architectural composition.
- [ ] Correct section label.
- [ ] Exact heading: Skills that build solutions.
- [ ] Mint accent on solutions.
- [ ] Supporting introduction present.
- [ ] Architectural artwork matches the reference's visual language.
- [ ] No unnecessary second interactive 3D scene.
- [ ] Responsive layout works.

### My Expertise

- [ ] Warm off-white background.
- [ ] Correct section label.
- [ ] Correct editorial heading.
- [ ] Purple accent on innovation.
- [ ] Supporting statement present.
- [ ] Design column present.
- [ ] Engineering column present.
- [ ] Innovation column present.
- [ ] Correct descriptions.
- [ ] Correct skill lists.
- [ ] Correct accent colours.
- [ ] Responsive layout works.

### Technical Skills

- [ ] Split dark/light composition.
- [ ] Technical Skills section label.
- [ ] Tools I Use heading.
- [ ] Supporting paragraph present.
- [ ] Explore My Work links to `/work`.
- [ ] All ten technologies displayed.
- [ ] Official or approved logos used.
- [ ] Technology labels accessible.
- [ ] Responsive grid works.
- [ ] No logo distortion.

### Collaboration

- [ ] Dark architectural composition.
- [ ] Correct section label.
- [ ] Correct heading.
- [ ] Mint accent on reality.
- [ ] Supporting statement present.
- [ ] All four services displayed.
- [ ] Service icons present.
- [ ] Brand statement present.
- [ ] Get in Touch links to `/contact`.
- [ ] Responsive layout works.

### Footer

- [ ] Shared footer reused.
- [ ] Brand mark and wordmark correct.
- [ ] Navigation works.
- [ ] Social links verified.
- [ ] Dynamic copyright year.
- [ ] Privacy link works.

### Quality

- [ ] WCAG 2.2 AA addressed.
- [ ] No horizontal overflow.
- [ ] No broken assets.
- [ ] No console errors.
- [ ] No unsupported claims.
- [ ] No unnecessary dependencies.
- [ ] Performance targets tested.
- [ ] Production build succeeds.
- [ ] No unrelated features modified.

---

## 24. CHECKS TO RUN

Inspect `package.json` and project instructions before choosing commands.

Use the actual available scripts for:

- TypeScript validation.
- ESLint.
- Unit tests.
- Component tests.
- Playwright tests.
- Accessibility checks.
- Production build.

Expected testing tools, subject to actual installation:

- Vitest.
- React Testing Library.
- Playwright.
- axe-core.

Do not invent scripts.

Record the exact commands and results.

---

## 25. MANUAL TEST PLAN

### Hero

1. Open `/expertise`.
2. Confirm Expertise is active.
3. Inspect the hero heading and supporting introduction.
4. Verify architectural artwork.
5. Resize the browser.
6. Confirm no overlap or clipping.

### My Expertise

1. Inspect the section heading.
2. Verify Design, Engineering and Innovation.
3. Verify all descriptions.
4. Verify the skill lists.
5. Check accent colours and icon consistency.
6. Test tablet and mobile layouts.

### Technical Skills

1. Inspect the split layout.
2. Verify all ten technologies.
3. Confirm the logos are correct.
4. Check the tile grid at each viewport.
5. Test Explore My Work.
6. Verify labels remain accessible when images fail.

### Collaboration

1. Verify the heading and supporting statement.
2. Verify all four service offerings.
3. Verify the brand statement.
4. Test Get in Touch.
5. Check contrast over the background artwork.
6. Test mobile stacking.

### Footer

1. Test navigation.
2. Test social links.
3. Confirm copyright year.
4. Open the privacy page.
5. Verify mobile layout.

### Accessibility

1. Navigate with keyboard only.
2. Verify focus indicators.
3. Inspect heading order.
4. Test screen-reader technology labels.
5. Check contrast.
6. Test reduced-motion settings.

---

## 26. DEFINITION OF DONE

SPEC-004 is complete when:

1. The Expertise Page reproduces the reference's five major regions.
2. The approved design system is reused.
3. The three professional disciplines are presented accurately.
4. All ten reference technologies are represented.
5. Technology logos are correct and accessible.
6. The four services are presented.
7. The Work and Contact CTAs navigate correctly.
8. Shared header and footer are reused.
9. The page is responsive.
10. Accessibility requirements are verified.
11. Performance requirements are tested.
12. Automated tests pass.
13. No unsupported proficiency or certification claims are introduced.
14. No unrelated features are modified.

---

## 27. IMPLEMENTATION REPORT REQUIRED

At completion, provide:

**A. Summary**
- What was implemented.
- How it maps to the supplied Expertise reference.

**B. Files changed**
- Exact file paths.
- Purpose of each change.

**C. Visual verification**
- Desktop screenshot.
- Tablet screenshot.
- Mobile screenshot.
- Documented deviations.

**D. Assets**
- Hero artwork used.
- Discipline icons used.
- Technology logo sources.
- Any missing or unapproved assets.

**E. Content**
- Source of discipline content.
- Source of technology data.
- Source of service information.
- Any content requiring owner approval.

**F. Testing**
- Commands executed.
- Test results.
- Accessibility findings.
- Performance measurements.

**G. Outstanding issues**
- Missing assets.
- Known limitations.
- Required decisions.
- Unresolved defects.

**H. Confirmation**
- Shared components reused.
- No unsupported claims introduced.
- No unnecessary 3D system added.
- No unrelated features modified.

---

## 28. STRICT IMPLEMENTATION RULES

1. Treat the supplied Expertise image as the primary visual reference.
2. Preserve its five-region structure.
3. Reuse SPEC-001 design-system foundations.
4. Reuse the global header and footer.
5. Preserve the approved LOYOHENOCH palette.
6. Preserve the three-discipline model.
7. Display the ten reference technologies accurately.
8. Use correct technology brand assets.
9. Do not imply certifications or proficiency levels.
10. Do not introduce a second interactive 3D scene without approval.
11. Do not sacrifice mobile usability for desktop fidelity.
12. Do not create duplicate shared components.
13. Do not introduce unnecessary dependencies.
14. Do not modify unrelated pages.
15. Do not claim checks passed unless actually executed.
16. Do not generate another feature specification within this task.

## FINAL IMPLEMENTATION INSTRUCTION

Implement `/expertise` as a considered presentation of the capabilities behind LOYOHENOCH.

Preserve the architectural hero, three-discipline expertise section, ten-item technical skills grid and collaboration section. Translate the visual reference into maintainable components using the approved design system.

Prioritise visual fidelity, accurate professional representation, responsive engineering, accessibility, performance and consistency with the rest of the LOYOHENOCH portfolio.