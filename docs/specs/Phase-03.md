# SPEC-003 — LOYOHENOCH About Page
**Implementation Specification**

| Document property | Value |
|---|---|
| Project | LOYOHENOCH Personal Portfolio |
| Specification ID | SPEC-003 |
| Feature | About Page |
| Priority | High |
| Status | Ready for implementation review |
| Reference image | `About.webp` |
| Reference dimensions | 1024 × 1536 px |
| Route | `/about` |
| Prerequisite | SPEC-001 — Design System |
| Proposed document path | `docs/specifications/01-public-website/about-page.md` |

---

## 1. GOAL

Implement the LOYOHENOCH About Page as a personal, editorial and visually distinctive presentation of the professional behind the brand.

The page must communicate the user's identity as a Digital Designer, Software Developer and Creative Technologist, explain the connection between these disciplines, and introduce the principles that guide the user's work.

The implementation must reproduce the visual hierarchy and section composition of the supplied reference while using the approved LOYOHENOCH design system.

The About Page must answer five questions:

1. Who is LOYOHENOCH?
2. What professional background and disciplines define the work?
3. How do design, engineering and innovation connect?
4. What principles guide the user's work?
5. How can a visitor explore professional experience or initiate a collaboration?

### Primary objectives

1. Reproduce the portrait-led hero.
2. Communicate the professional identity and positioning.
3. Present the location and professional information strip.
4. Introduce the three professional disciplines.
5. Present the four values that guide the work.
6. Provide clear links to professional experience and selected work.
7. Reuse the global header, footer and design-system components.
8. Ensure responsive, accessible and performant implementation.
9. Keep all personal and professional claims accurate.

This specification covers only `/about`. It does not implement the Expertise, Work, Experience or Contact pages.

---

## 2. REFERENCE DESIGN ANALYSIS

The reference is a vertically structured editorial page using alternating dark and warm off-white surfaces.

It contains five major visual regions.

| Region | Reference treatment | Purpose |
|---|---|---|
| 01. Hero | Dark architectural background with portrait | Establish professional identity |
| 02. Information strip | Warm off-white horizontal band | Present location, role and purpose |
| 03. My Journey | Warm off-white editorial composition | Explain professional journey and three disciplines |
| 04. What Drives Me | Dark section with purple architectural graphics | Communicate working principles and values |
| 05. Footer | Dark compact horizontal layout | Provide global navigation and social links |

### Visual character

The page combines:

- Large editorial serif headings.
- Clean sans-serif body typography.
- Dark architectural environments.
- Warm off-white content surfaces.
- Purple and mint accents.
- Asymmetric layouts.
- Strong horizontal dividers.
- Carefully controlled image composition.
- Minimal, functional interaction.

### Visual hierarchy

The strongest visual elements are:

1. The hero heading and portrait.
2. The three-discipline introduction.
3. The four values in the dark section.

Maintain this hierarchy. Do not make every section equally visually prominent.

### Design-system alignment

Use the approved LOYOHENOCH design system:

- Purple: `#5F39FF`
- Mint: `#20D9A1`
- Off-white: `#F7F5F2`
- Off-black: `#1A1A1A`
- Slate: `#657892`
- Mist: `#C3E8D6`
- Inter for headings and interface typography.
- Open Sans for body typography.

The reference uses expressive serif typography for major editorial headings. Inspect the available font assets and the implemented design system. If the serif face is not already defined, document and obtain approval for the additional display typeface rather than silently changing the approved Inter/Open Sans roles.

---

## 3. SKILLS AND DOCUMENTATION TO READ

Before implementation, inspect the actual repository.

Read where available:

- `AGENTS.md`
- `README.md`
- `package.json`
- SPEC-001 Design System documentation and implementation.
- SPEC-002 Home Page implementation and documentation.
- Existing route conventions.
- Existing shared header and footer components.
- Existing image and media management conventions.
- Existing profile and experience data models.
- Existing metadata and SEO implementation.
- Existing responsive layout utilities.

Inspect installed skills and current library documentation when relevant.

Do not claim that documentation or source files have been inspected unless they are actually available.

---

## 4. CODE AND ARCHITECTURE INSPECTION

Before modifying files, inspect the following areas.

### 4.1 Routing

Verify:

- Next.js App Router structure.
- Existing `/about` route.
- Route groups and layouts.
- Root layout.
- Server/client component boundaries.
- Not-found and error handling conventions.

### 4.2 Shared design system

Inspect:

- Global design tokens.
- Typography configuration.
- Colour variables.
- Container and section components.
- Button variants.
- Navigation components.
- Footer components.
- Responsive breakpoints.
- Icon conventions.

Extend existing components wherever possible.

Do not recreate global components specifically for the About Page.

### 4.3 Profile and experience content

Inspect the established content architecture for:

- Professional name.
- Profile portrait.
- Professional introduction.
- Location.
- Professional roles.
- Biography.
- Employment history.
- Education.
- Skills.
- Professional values.
- Social links.

Use the existing data model where available.

Do not invent missing personal details or achievements.

### 4.4 Image assets

Inspect:

- Available profile photographs.
- Approved portrait crops.
- Discipline-related images.
- Architectural background assets.
- Existing WebP and AVIF assets.
- Image dimensions and quality.
- Image loading conventions.

Do not assume the reference image itself is the final production asset.

The reference is a visual guide. Production imagery should use approved source assets.

---

## 5. PAGE STRUCTURE

Implement the following logical page structure.

```text
About Page
│
├── Site Header
│
├── About Hero
│   ├── Section Label
│   ├── Main Heading
│   ├── Professional Introduction
│   ├── Collaboration CTA
│   └── Profile Portrait
│
├── Professional Information Strip
│   ├── Location
│   ├── Professional Identity
│   └── Professional Purpose
│
├── My Journey Section
│   ├── Section Introduction
│   ├── Journey Heading
│   ├── Supporting Description
│   ├── Experience CTA
│   └── Three Discipline Cards
│       ├── Design
│       ├── Engineering
│       └── Innovation
│
├── What Drives Me Section
│   ├── Section Introduction
│   ├── Supporting Statement
│   ├── Explore My Work CTA
│   └── Four Professional Values
│       ├── Creativity
│       ├── Technical Excellence
│       ├── Collaboration
│       └── Continuous Growth
│
└── Site Footer
```

The header and footer must remain shared global components.

---

## 6. HEADER AND NAVIGATION

**Component:** `SiteHeader`

### 6.1 Reference composition

The header is positioned over the dark hero.

Left:

- LOYOHENOCH brand mark.
- LOYOHENOCH wordmark.

Right:

- About.
- Expertise.
- Work.
- The Lab.
- Insights.
- Contact.

The About navigation item is active and uses a mint underline.

### 6.2 Implementation requirements

Reuse the shared header implemented for the homepage.

Requirements:

- Use the approved logo asset.
- Use the existing global navigation configuration.
- Set About as the active route.
- Preserve readable contrast.
- Provide keyboard navigation.
- Use the established mobile navigation pattern.
- Avoid duplicate navigation implementations.

### 6.3 Navigation destinations

| Label | Destination |
|---|---|
| About | `/about` |
| Expertise | `/expertise` |
| Work | `/work` |
| The Lab | `/lab` |
| Insights | `/insights` |
| Contact | `/contact` |

Use actual route destinations and ensure links work.

---

## 7. ABOUT HERO

**Component:** `AboutHero`

### 7.1 Purpose

Introduce LOYOHENOCH through a strong personal portrait, professional identity and concise statement of purpose.

The hero must feel personal and confident rather than like a generic agency introduction.

### 7.2 Reference composition

The reference uses:

- Full-width dark architectural environment.
- Header at the top.
- Text composition on the left.
- Large personal portrait on the right.
- Purple and mint architectural panels behind the portrait.
- Large serif headline.
- Collaboration CTA.
- Reflective architectural floor at the bottom.

### 7.3 Section label

Display:

`ABOUT ME`

Use small uppercase typography and a thin horizontal divider.

### 7.4 Main heading

Use the exact reference headline:

`Creative mind. Technical depth.`

Visual treatment:

- Two-line desktop composition.
- Serif display typography.
- White primary text.
- Mint accent on `depth.`
- Strong editorial scale.
- Tight but readable line height.

The headline must remain readable on smaller screens without clipping.

### 7.5 Introduction

Use the reference wording:

"I am a digital designer and software developer passionate about building elegant, functional and impactful digital solutions for businesses and communities."

The text should appear below the heading.

Do not introduce additional claims about the user's experience or achievements.

### 7.6 Primary CTA

Label:

`Let's Collaborate`

Destination:

`/contact`

Visual treatment:

- Purple primary button.
- White text.
- Directional arrow icon.
- Consistent button dimensions.
- Accessible focus state.

### 7.7 Profile portrait

The reference displays a large portrait of the professional on the right.

Requirements:

- Use an approved photograph supplied by the owner.
- Preserve the subject's actual appearance.
- Use a high-quality image with suitable resolution.
- Use an appropriate crop and object positioning.
- Avoid distortion.
- Avoid excessive filters.
- Maintain sufficient contrast between portrait and background.

Do not generate or substitute an artificial portrait for the actual person without explicit approval.

The portrait should visually integrate with the purple and mint architectural panels.

### 7.8 Architectural background

The reference uses:

- Deep black and dark charcoal.
- Vertical architectural panels.
- Subtle lighting.
- Reflective floor.
- Purple vertical geometric panel.
- Transparent mint panel.

Use approved background assets or CSS-based geometric elements where appropriate.

Do not create excessive gradients, decorative blobs or unnecessary glowing effects.

### 7.9 Desktop layout

- Full-width dark hero.
- Text occupies the left portion.
- Portrait occupies the right portion.
- Architectural panels sit behind the portrait.
- Main heading remains the dominant text element.
- CTA sits beneath the introduction.

The portrait must not obscure the heading or CTA.

### 7.10 Responsive behaviour

**Tablet**

- Adjust portrait scale and position.
- Reduce heading size.
- Preserve the text/portrait hierarchy.
- Prevent content overlap.

**Mobile**

- Use a controlled vertical composition.
- Keep the heading and CTA visible.
- Reposition or reduce the portrait.
- Maintain appropriate contrast.
- Avoid placing essential text over visually busy portrait regions.
- Do not force the desktop split composition into a narrow viewport.

If the reference portrait is too wide for mobile, use a dedicated approved portrait crop.

### 7.11 Image loading

- Use Next.js image optimisation.
- Provide image dimensions or a stable aspect ratio.
- Prevent layout shifts.
- Use responsive image sizing.
- Prioritise the hero portrait where it is the main above-the-fold visual.
- Do not lazy-load the primary hero portrait if doing so harms LCP.

---

## 8. PROFESSIONAL INFORMATION STRIP

**Component:** `ProfessionalInfoStrip`

### 8.1 Purpose

Present three concise pieces of professional information immediately after the hero.

### 8.2 Reference composition

A full-width warm off-white horizontal band divided into three groups.

Each group contains an outline icon and text.

### 8.3 Item 1 — Location

Icon:

Map pin.

Label:

`Based in`

Value:

`Uganda`

The location is a country-level professional location. Do not display a private street address.

### 8.4 Item 2 — Professional identity

Icon:

Code symbol.

Value:

`Digital Designer · Software Developer · Creative Technologist`

Allow the text to wrap naturally into two lines at the reference width.

### 8.5 Item 3 — Professional purpose

Icon:

Rocket.

Value:

`Building digital for a better tomorrow`

### 8.6 Visual requirements

- Warm off-white background.
- Dark text.
- Dark outline icons.
- Thin vertical separators.
- Consistent internal spacing.
- Balanced alignment.

### 8.7 Responsive behaviour

Desktop:

- Three horizontally aligned groups.
- Vertical separators between groups.

Tablet:

- Adjust group widths and spacing.
- Allow controlled wrapping.

Mobile:

- Stack the groups or use a compact two-column arrangement where appropriate.
- Replace vertical dividers with suitable horizontal separators.
- Keep icons aligned with their content.
- Prevent text overflow.

---

## 9. MY JOURNEY SECTION

**Component:** `MyJourney`

### 9.1 Purpose

Explain the professional journey through the connected disciplines of design, engineering and innovation.

This section should communicate breadth without presenting the user as three unrelated professionals.

### 9.2 Reference composition

Warm off-white background.

Left column:

- Section label: `MY JOURNEY`.
- Large editorial heading.
- Short description.
- View My Experience CTA.

Right area:

- Three discipline cards.
- Image at the top of each card.
- Outline icon.
- Discipline heading.
- Short description.
- Coloured bottom border.

A vertical divider separates the introduction from the discipline cards.

### 9.3 Main heading

Use the exact reference wording:

`A journey of creativity, code and innovation.`

Visual treatment:

- Three-line desktop composition.
- Serif display typography.
- Purple accent on `innovation.`
- Strong contrast.
- Clear editorial hierarchy.

### 9.4 Supporting description

Use:

"With a background in design and technology, I've dedicated my career to helping businesses grow through innovative digital solutions."

Keep the paragraph concise and readable.

### 9.5 CTA

Label:

`View My Experience`

Destination:

`/experience`

Use the secondary outlined button style:

- Purple border.
- Purple text.
- Directional arrow.
- Visible focus state.

Do not link to a nonexistent route.

### 9.6 Discipline card 1 — Design

**Title:** Design

**Description:**

`Brand identity, UX/UI and visual communication.`

**Reference visual:**

A close-up of a creative design instrument or pen nib against a purple environment.

**Icon:**

Pen or pen-tool outline icon.

**Accent:**

Purple.

**Visual treatment:**

- Image at the top.
- White or warm off-white card body.
- Dark heading.
- Compact description.
- Purple bottom border.

### 9.7 Discipline card 2 — Engineering

**Title:** Engineering

**Description:**

`Web applications, databases and software systems.`

**Reference visual:**

A technical software or code-related image against a mint-green environment.

**Icon:**

Monitor or code-related outline icon.

**Accent:**

Mint.

**Visual treatment:**

- Image at the top.
- White or warm off-white card body.
- Dark heading.
- Compact description.
- Mint bottom border.

### 9.8 Discipline card 3 — Innovation

**Title:** Innovation

**Description:**

`AI, automation and intelligent solutions.`

**Reference visual:**

A luminous neural network or digital brain illustration on a dark background.

**Icon:**

Microchip outline icon.

**Accent:**

Off-black.

**Visual treatment:**

- Image at the top.
- White or warm off-white card body.
- Dark heading.
- Compact description.
- Dark bottom border.

### 9.9 Card behaviour

Each card must be accessible and understandable without hover.

Where the Expertise page provides relevant destinations, cards may link to `/expertise` or an appropriate verified section.

Do not invent separate discipline routes.

Hover effects should be restrained and consistent with the design system.

### 9.10 Responsive behaviour

Desktop:

- Introduction occupies the left column.
- Three cards align horizontally on the right.
- Divider separates the introduction from the cards.

Tablet:

- Reduce card widths and gaps.
- Allow the introduction to occupy a full row if needed.
- Avoid squeezing text into narrow cards.

Mobile:

- Stack the introduction and cards.
- Preserve the card image proportions.
- Keep descriptions readable.
- Maintain clear spacing between cards.
- Remove or reposition the desktop vertical divider.

### 9.11 Content integrity

The discipline descriptions must remain consistent with the user's actual services and skills.

Do not invent specific technologies, qualifications or client achievements within these cards.

---

## 10. WHAT DRIVES ME SECTION

**Component:** `WhatDrivesMe`

### 10.1 Purpose

Present the values and principles that influence the user's design, engineering and collaboration decisions.

This section must communicate professional character and working philosophy.

### 10.2 Reference composition

A full-width dark architectural section.

Left column:

- Section label: `WHAT DRIVES ME`.
- Large editorial heading.
- Supporting statement.
- Explore My Work link.

Right area:

- Four value columns.
- Outline icons.
- Value titles.
- Short descriptions.
- Thin vertical separators.

Background:

- Dark architectural environment.
- Large curved purple forms sweeping across the right and lower background.

### 10.3 Main heading

Use:

`Turning ideas into impact.`

Visual treatment:

- Two-line desktop composition.
- White primary text.
- Mint accent on `impact.`
- Large serif typography.

### 10.4 Supporting statement

Use:

`I combine creativity with technical expertise to build solutions that make a difference.`

Keep the text width controlled.

### 10.5 CTA

Label:

`Explore My Work`

Destination:

`/work`

Use a minimal text-link treatment with:

- White text.
- Directional arrow.
- Mint underline.
- Visible focus state.

### 10.6 Four professional values

Implement four value components in the exact reference order.

#### Value 1 — Creativity

**Icon:** Lightbulb.

**Description:**

`Bringing fresh ideas to life.`

Purpose:

Communicate creative thinking, original ideas and practical visual problem-solving.

#### Value 2 — Technical Excellence

**Icon:** Laptop or monitor.

**Description:**

`Building reliable and scalable solutions.`

Purpose:

Communicate technical discipline, quality engineering and dependable implementation.

#### Value 3 — Collaboration

**Icon:** Users or people.

**Description:**

`Working together for greater impact.`

Purpose:

Communicate the importance of collaboration and understanding the people involved in a project.

#### Value 4 — Continuous Growth

**Icon:** Trending-up or growth chart.

**Description:**

`Always learning, always improving.`

Purpose:

Communicate continuous professional development and improvement.

### 10.7 Value layout

Each value must contain:

- Icon.
- Heading.
- Description.
- Consistent alignment.

Use thin vertical separators between value columns on desktop.

The headings and descriptions must remain readable at smaller sizes.

### 10.8 Background artwork

Use the reference's sweeping purple architectural forms.

Requirements:

- Dark base background.
- Purple curved or diagonal geometric artwork.
- Restrained lighting.
- Strong text contrast.
- No interference with value content.

Use approved visual assets if available.

If CSS or SVG artwork is used, it must remain lightweight and responsive.

Do not introduce a new interactive 3D scene merely to reproduce the decorative background.

### 10.9 Responsive behaviour

Desktop:

- Left introductory column.
- Four horizontally aligned value columns.
- Purple artwork primarily in the background.

Tablet:

- Reflow values into a two-column grid where necessary.
- Maintain the introductory hierarchy.
- Preserve divider alignment.

Mobile:

- Stack the introduction and value components.
- Use horizontal separators or clearly spaced groups.
- Maintain logical reading order.
- Ensure background artwork does not reduce contrast.

---

## 11. FOOTER

**Component:** `SiteFooter`

### 11.1 Reference composition

A compact dark footer with:

- LOYOHENOCH brand mark.
- Brand name.
- Main navigation.
- Social icons.
- Copyright.
- Privacy link.
- Purple and mint geometric accent artwork.

### 11.2 Content

**Brand:** LOYOHENOCH

**Navigation:**

- About.
- Expertise.
- Work.
- The Lab.
- Insights.
- Contact.

**Social links:**

The reference shows:

- LinkedIn.
- GitHub.
- YouTube.

Use only verified, configured profile URLs.

**Copyright:**

Use the current year dynamically.

The reference's 2025 date is illustrative and must not be hardcoded.

**Privacy:**

Link to `/privacy`.

### 11.3 Responsive behaviour

- Stack footer elements on narrow screens.
- Preserve brand visibility.
- Maintain clear navigation.
- Provide accessible social-link names.
- Keep copyright and privacy links readable.
- Avoid horizontal overflow.

Reuse the shared footer rather than implementing a separate About Page footer.

---

## 12. RESPONSIVE ENGINEERING

The supplied reference is a desktop-oriented portrait composition. Reproduce the intended hierarchy on smaller screens rather than scaling the entire page proportionally.

### Required viewport tests

- 375 × 812.
- 390 × 844.
- 768 × 1024.
- 1024 × 768.
- 1280 × 800.
- 1440 × 900.
- 1920 × 1080.

### Global responsive requirements

- No unintended horizontal scrolling.
- No clipped headings.
- No overlapping portrait and text.
- No unreadable information strip.
- No compressed discipline cards.
- No unreadable value columns.
- No obscured CTAs.
- No distorted imagery.
- No unexpected layout shifts.

Use the established design-system breakpoints unless repository inspection identifies a justified need for change.

---

## 13. MOTION AND INTERACTION

Use the approved Motion and GSAP architecture only where it provides meaningful value.

### Permitted interactions

- Subtle hero portrait reveal.
- Restrained architectural background transitions.
- CTA hover feedback.
- Subtle discipline-card hover treatment.
- Controlled section reveal effects.
- Footer link feedback.

### Restrictions

- No unnecessary parallax.
- No scroll-jacking.
- No excessive animated backgrounds.
- No animation that delays essential content.
- No decorative interactions that reduce usability.

Respect `prefers-reduced-motion`.

The page must remain fully usable without animation.

---

## 14. IMAGE AND ASSET REQUIREMENTS

### Hero portrait

Use the owner's approved profile photograph.

Requirements:

- Authentic image.
- Sufficient resolution.
- Appropriate crop.
- Optimised file format.
- Responsive rendering.
- Stable layout dimensions.

### Discipline imagery

Use approved or appropriately licensed images representing:

1. Design.
2. Engineering.
3. Innovation.

Maintain the visual treatment established by the reference.

Avoid unrelated stock images that weaken the brand's visual identity.

### Architectural artwork

Reuse existing LOYOHENOCH brand artwork where available.

The About Page's purple architectural background must not create an unnecessary second 3D rendering system.

### Asset organisation

Follow existing repository asset conventions.

Do not duplicate existing assets under new names without a clear reason.

---

## 15. CONTENT AND DATA INTEGRATION

The page should consume profile content through the existing application architecture.

### Suggested profile content

Subject to inspection of the existing schema, the About Page may use:

- Display name.
- Professional headline.
- Short biography.
- Profile image.
- Location.
- Professional roles.
- Professional purpose.
- Discipline information.
- Professional values.
- Experience page destination.
- Work page destination.
- Social profile links.

### Content rules

- Do not invent professional achievements.
- Do not invent qualifications.
- Do not invent years of experience.
- Do not invent testimonials.
- Do not invent client counts.
- Do not invent social URLs.
- Do not expose private profile or administrative information.

The wording in this specification is grounded in the supplied reference or previously approved brand positioning. Any new biography or career-history claims must be verified against the owner's approved profile content.

### CMS considerations

If the profile data already supports CMS editing, consume it through that system.

Do not create a new profile schema solely for this page.

If a required field is missing, document the schema gap and propose the smallest necessary change for approval.

---

## 16. SEO AND METADATA

Implement page-specific metadata using the established application architecture.

Suggested title:

`About LOYOHENOCH | Digital Designer & Software Developer`

Suggested description:

`Discover the creative journey, professional disciplines and values behind LOYOHENOCH — digital design, software development and intelligent digital solutions.`

Required:

- Page title.
- Meta description.
- Canonical URL.
- Open Graph title.
- Open Graph description.
- Open Graph image.
- Appropriate social preview metadata.
- Correct indexing behaviour.

Use the approved portrait or brand image for social previews where suitable.

Do not add unsupported professional credentials or structured-data claims.

---

## 17. PERFORMANCE REQUIREMENTS

Use the project's approved Core Web Vitals targets.

| Metric | Target |
|---|---:|
| Largest Contentful Paint | ≤ 2.5 seconds |
| Interaction to Next Paint | ≤ 200 ms |
| Cumulative Layout Shift | ≤ 0.1 |

### Image performance

- Use Next.js image optimisation.
- Provide dimensions or stable aspect ratios.
- Use WebP or AVIF where appropriate.
- Serve responsive image sizes.
- Prioritise the hero portrait.
- Lazy-load below-the-fold images.
- Avoid oversized source images.

### Rendering performance

- Use server components by default.
- Limit client components to genuine interactions.
- Avoid unnecessary JavaScript.
- Avoid introducing a 3D renderer for static decorative artwork.
- Prevent font-loading layout shifts.

### Network considerations

Ensure the page remains usable on slower mobile connections.

Do not load unnecessary large decorative assets before the main content.

---

## 18. ACCESSIBILITY REQUIREMENTS

Target WCAG 2.2 AA.

Requirements:

- Semantic page landmarks.
- One primary H1.
- Logical heading hierarchy.
- Keyboard-accessible navigation.
- Visible focus indicators.
- Accessible CTA labels.
- Descriptive portrait alternative text.
- Appropriate decorative-image handling.
- Sufficient text contrast.
- Accessible icon usage.
- Logical reading order.
- Reduced-motion support.
- Appropriate touch target sizes.

### Image alternatives

The hero portrait must have meaningful alternative text when it conveys personal identity.

Discipline images should have concise alternatives if they communicate content not already expressed by adjacent text.

Decorative architectural artwork should use empty alternative text or be hidden from assistive technologies.

Do not make icons the only way to understand a value or information item.

---

## 19. SECURITY CONSIDERATIONS

The About Page is public-facing.

Maintain these security boundaries:

- Public queries must return only approved public profile content.
- Do not expose private CMS records.
- Do not expose authentication secrets.
- Do not expose Supabase service-role credentials.
- Do not rely on hidden UI elements for authorization.
- Avoid unsafe HTML rendering.
- Validate externally managed URLs before rendering.
- Use secure external-link handling where appropriate.

No private residential address or personal contact information should be published without explicit approval.

---

## 20. EXPECTED COMPONENT ARCHITECTURE

Adapt the proposal to the existing repository.

```text
components/
  about/
    about-hero
    professional-info-strip
    professional-info-item
    my-journey
    discipline-card
    what-drives-me
    professional-value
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
```

### Component responsibilities

**AboutHero**

Renders the headline, introduction, portrait and collaboration CTA.

**ProfessionalInfoStrip**

Composes the three professional information items.

**ProfessionalInfoItem**

Displays an icon, label and value.

**MyJourney**

Composes the journey introduction and discipline cards.

**DisciplineCard**

Displays a discipline image, icon, title, description and accent.

**WhatDrivesMe**

Composes the values section and its background artwork.

**ProfessionalValue**

Displays one value, its icon and supporting description.

### Architecture rules

- Reuse shared design-system components.
- Keep presentation separate from data retrieval.
- Use server components by default.
- Avoid unnecessary component fragmentation.
- Do not duplicate the global header or footer.
- Keep content configurable where the existing CMS supports it.

---

## 21. FILES EXPECTED TO CHANGE

The development agent must verify actual repository paths.

| File or area | Responsibility |
|---|---|
| About route | Compose `/about` |
| About components | Implement hero, information strip, journey and values |
| Shared header | Reuse active About navigation state |
| Shared footer | Reuse global footer |
| Profile data integration | Retrieve approved public profile content |
| Media assets | Add or reference approved portrait and discipline images |
| Page metadata | About-specific SEO and social metadata |
| Responsive styles | Implement tablet and mobile layouts |
| Tests | Component, accessibility and end-to-end coverage |
| Documentation | Record implementation details and decisions |

Do not create duplicate shared components.

Do not modify unrelated pages or business logic.

---

## 22. TEST-DRIVEN DEVELOPMENT

Follow the mandatory RED → GREEN → REFACTOR workflow.

### RED — Define and test

Write failing tests for:

- About route rendering.
- Hero heading.
- Professional introduction.
- Collaboration CTA destination.
- Profile portrait.
- Information strip content.
- Three discipline cards.
- Experience CTA destination.
- Four values.
- Explore My Work destination.
- Footer navigation.
- Responsive navigation.
- Image alternatives.
- Reduced-motion behaviour.
- Public-content boundaries.

Confirm that tests fail for the expected reasons.

### GREEN — Implement

Implement the minimum correct solution to satisfy the tests.

### REFACTOR — Improve

- Remove duplicated layout code.
- Reuse design-system tokens.
- Improve semantic structure.
- Optimise image loading.
- Improve responsive composition.
- Preserve passing tests.

Never disable or weaken tests to obtain a passing result.

---

## 23. ACCEPTANCE CRITERIA

### Header

- [ ] Shared header is reused.
- [ ] About is the active navigation item.
- [ ] Navigation links work.
- [ ] Mobile navigation is accessible.

### Hero

- [ ] Dark architectural composition.
- [ ] Correct section label.
- [ ] Exact heading: Creative mind. Technical depth.
- [ ] Mint accent on depth.
- [ ] Approved professional introduction.
- [ ] Authentic approved profile portrait.
- [ ] Purple and mint architectural background elements.
- [ ] Let's Collaborate CTA links to `/contact`.
- [ ] Responsive portrait composition.
- [ ] No layout shift during image loading.

### Professional information strip

- [ ] Location displays Uganda.
- [ ] Professional identity includes all three disciplines.
- [ ] Purpose statement is present.
- [ ] Three information groups align correctly.
- [ ] Responsive layout works.

### My Journey

- [ ] Correct section label.
- [ ] Correct editorial heading.
- [ ] Correct supporting paragraph.
- [ ] View My Experience links to `/experience`.
- [ ] Design card is present.
- [ ] Engineering card is present.
- [ ] Innovation card is present.
- [ ] Each card has its correct description and visual accent.
- [ ] Cards adapt to mobile.

### What Drives Me

- [ ] Correct section label.
- [ ] Correct heading and mint accent.
- [ ] Supporting statement is present.
- [ ] Explore My Work links to `/work`.
- [ ] Creativity value is present.
- [ ] Technical Excellence value is present.
- [ ] Collaboration value is present.
- [ ] Continuous Growth value is present.
- [ ] Purple architectural background remains subordinate.
- [ ] Values remain readable at every viewport.

### Footer

- [ ] Shared footer is reused.
- [ ] Brand mark and wordmark are correct.
- [ ] Navigation works.
- [ ] Social URLs are verified.
- [ ] Copyright year is dynamic.
- [ ] Privacy link works.

### Quality

- [ ] WCAG 2.2 AA requirements addressed.
- [ ] No unintended horizontal scrolling.
- [ ] No broken images.
- [ ] No console errors.
- [ ] No unnecessary client-side rendering.
- [ ] No unsupported personal claims.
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

1. Open `/about`.
2. Verify the brand header.
3. Confirm About is active.
4. Inspect heading and typography.
5. Confirm the portrait is authentic and correctly cropped.
6. Verify the collaboration CTA.
7. Resize the browser.
8. Confirm the portrait does not overlap text.

### Professional information

1. Verify the Uganda location.
2. Verify all three professional roles.
3. Verify the purpose statement.
4. Inspect the information strip on mobile.
5. Confirm separators and icons remain aligned.

### My Journey

1. Inspect the heading and introduction.
2. Verify the experience CTA.
3. Inspect each discipline image.
4. Verify descriptions and accent colours.
5. Test any card links.
6. Resize to mobile.
7. Confirm the cards stack correctly.

### What Drives Me

1. Verify the heading.
2. Inspect the purple background artwork.
3. Verify all four values.
4. Test the Explore My Work CTA.
5. Check contrast.
6. Inspect tablet and mobile layouts.

### Footer

1. Test navigation.
2. Test configured social links.
3. Confirm dynamic copyright.
4. Open the privacy page.
5. Verify mobile layout.

### Accessibility

1. Navigate the entire page with the keyboard.
2. Verify visible focus states.
3. Test screen-reader heading order.
4. Check image alternatives.
5. Check colour contrast.
6. Test reduced-motion settings.

---

## 26. DEFINITION OF DONE

SPEC-003 is complete when:

1. The About Page reproduces the supplied reference's five major visual regions.
2. The approved design system is reused.
3. The portrait and all content assets are approved.
4. All three professional disciplines are presented.
5. All four professional values are presented.
6. The Experience and Work links navigate correctly.
7. The shared header and footer are reused.
8. The page is responsive.
9. Accessibility requirements are verified.
10. Performance requirements are tested.
11. Automated tests pass.
12. No unsupported personal claims are introduced.
13. No unrelated features are modified.

---

## 27. IMPLEMENTATION REPORT REQUIRED

At completion, provide:

**A. Summary**
- What was implemented.
- How it maps to the About Page reference.

**B. Files changed**
- Exact paths.
- Purpose of each change.

**C. Visual verification**
- Desktop screenshot.
- Tablet screenshot.
- Mobile screenshot.
- Any documented deviations.

**D. Content and assets**
- Portrait asset used.
- Discipline images used.
- Profile data source.
- Any missing or unapproved content.

**E. Testing**
- Commands executed.
- Test results.
- Accessibility findings.
- Performance measurements.

**F. Outstanding issues**
- Known limitations.
- Missing assets.
- Content requiring approval.
- Decisions requiring owner input.

**G. Confirmation**
- Confirm shared components were reused.
- Confirm no unsupported claims were introduced.
- Confirm no unrelated features were modified.

---

## 28. STRICT IMPLEMENTATION RULES

1. Treat `About.webp` as the primary visual reference.
2. Preserve the five-region page structure.
3. Reuse SPEC-001 design-system foundations.
4. Reuse the global header and footer.
5. Preserve the approved LOYOHENOCH palette.
6. Use the authentic approved portrait.
7. Do not fabricate personal history or achievements.
8. Do not invent social links or private contact details.
9. Do not introduce unnecessary 3D scenes or animation.
10. Do not sacrifice mobile usability for desktop fidelity.
11. Do not create duplicate shared components.
12. Do not introduce unnecessary dependencies.
13. Do not modify unrelated pages.
14. Do not claim checks passed unless actually executed.
15. Do not proceed to another feature specification as part of this task.

**FINAL INSTRUCTION**

Implement `/about` as a personal, editorial presentation of LOYOHENOCH. Preserve the portrait-led architectural hero, professional information strip, three-discipline journey section and four-value philosophy section. Prioritise fidelity to the supplied reference, authenticity of personal content, accessibility, responsive behaviour, performance and maintainable architecture.