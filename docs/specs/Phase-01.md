# SPEC-001 — LOYOHENOCH Design System
**Implementation Specification**

| Document property | Value |
|---|---|
| Project | LOYOHENOCH Personal Portfolio |
| Specification ID | SPEC-001 |
| Feature | Design System |
| Priority | Foundation / Critical |
| Status | Ready for implementation review |
| Reference | `LOYOHENOCH Design System Board.webp` |
| Reference dimensions | 1536 × 1024 px |
| Proposed document path | `docs/specifications/00-project-foundation/design-system.md` |
| Implementation approach | Test-Driven Development (RED → GREEN → REFACTOR) |

---

## 1. GOAL

Implement a cohesive, scalable and distinctive design system for the LOYOHENOCH portfolio and CMS.

The system must translate the supplied Design System Board into reusable design tokens, layout foundations, typography rules, UI components, interaction states and implementation standards.

The design system must support three connected professional disciplines:

- **Design** — Branding, graphic design, visual communication and digital product design.
- **Engineering** — Software development, websites, applications and technical architecture.
- **Innovation** — AI integration, workflow automation and intelligent digital solutions.

The result must establish one recognisable visual identity across the public portfolio, CMS administration interface, responsive layouts and 3D experience.

### Primary implementation objectives

1. Establish centralised design tokens.
2. Define typography, spacing, grids and responsive behaviour.
3. Implement consistent shapes, borders and elevation.
4. Build reusable and accessible core UI components.
5. Establish public navigation and page-layout conventions.
6. Define the visual direction for the CMS interface.
7. Establish the 3D art direction and integration boundaries.
8. Document usage rules to prevent inconsistent styling.
9. Ensure the design system is maintainable and extensible.

**Important:** This specification establishes the design foundation. It does not author or implement every individual portfolio page or CMS feature.

---

## 2. REFERENCE DESIGN ANALYSIS

The uploaded board is organised into eight visual sections.

| Section | Reference content | Implementation responsibility |
|---|---|---|
| 01 | Colours | Brand palette and semantic colour tokens |
| 02 | Typography | Font families, type scale and hierarchy |
| 03 | Spacing & Grid | Spacing scale, columns and content widths |
| 04 | Shapes & Elevation | Radius, borders and elevation levels |
| 05 | Core Components | Buttons, fields, selects, tabs, checkboxes, status and notifications |
| 06 | Navigation & Layout | Public navigation, featured project and footer |
| 07 | CMS Admin Interface | Dashboard layout and administrative UI language |
| 08 | 3D Art Direction | Architectural 3D composition and brand integration |

### 2.1 Overall visual character

The reference establishes a combination of:

- Swiss-inspired editorial composition.
- Minimalist typography.
- Strong contrast between dark and light surfaces.
- Architectural spatial composition.
- Restrained use of purple and mint.
- Precise alignment and structured layouts.
- Clean component presentation.
- Purposeful 3D artwork.

The visual language should communicate professional competence across design, engineering and innovation.

### 2.2 Visual principles

**Precision over decoration**

Every visual element must have a purpose. Avoid decorative elements that do not improve communication, hierarchy or interaction.

**Editorial hierarchy**

Use strong headings, controlled text widths, consistent alignment and intentional whitespace.

**Restrained colour**

Purple and mint should identify important brand elements and interactions. They should not become decorative background colours throughout every section.

**Spatial balance**

Use asymmetry where it creates visual interest, but maintain clear alignment and predictable reading flow.

**Functional consistency**

Components must behave consistently across public pages and administrative screens.

---

## 3. SKILLS AND DOCUMENTATION TO READ

Before implementation, inspect the actual repository and identify its existing development conventions.

Read relevant installed skills and project documentation where available.

Required documentation to inspect:

- `AGENTS.md`
- `README.md`
- `package.json`
- Tailwind configuration
- Global CSS and theme configuration
- Existing component documentation
- Existing design-system documentation
- Next.js and React conventions used by the repository
- shadcn/ui configuration and component conventions

Check installed library versions before using version-specific APIs.

Do not assume that a file, component, configuration or documentation resource exists. Report missing resources rather than inventing their contents.

---

## 4. CODE AND ARCHITECTURE INSPECTION

Before changing code, inspect:

### Application foundation

- Next.js App Router structure.
- Root layout.
- Route groups.
- Global stylesheets.
- Font loading.
- Theme configuration.
- Tailwind CSS configuration.
- TypeScript configuration.

### Existing UI architecture

- shadcn/ui installation and configuration.
- Radix UI components.
- Existing shared components.
- Button and form implementations.
- Navigation components.
- Existing responsive utilities.
- Icon library and conventions.

### 3D implementation

- Three.js installation.
- React Three Fiber setup.
- Drei utilities.
- Existing 3D scene components.
- Current asset-loading strategy.
- Existing static fallback implementation.

### CMS architecture

- Existing dashboard layout.
- Sidebar and header components.
- Data tables and forms.
- Notification and status components.
- Existing role-based UI boundaries.

### Inspection rules

1. Extend existing components when they already satisfy the requirement.
2. Avoid creating duplicate component libraries.
3. Do not replace the established application architecture unnecessarily.
4. Do not install another UI framework.
5. Do not introduce new dependencies without a documented technical reason.
6. Record the existing implementation before proposing changes.

---

## 5. DESIGN SYSTEM FOUNDATIONS

### 5.1 Brand identity

**Brand:** LOYOHENOCH

**Professional identity:** Digital Designer · Software Developer · Creative Technologist.

**Positioning statement:**

"I transform ideas into meaningful digital experiences through design, technology and intelligent engineering."

The design system must visually connect the three disciplines without treating them as unrelated brands.

### 5.2 Colour system

Implement the following reference palette.

| Token | Colour | Hex | Primary use |
|---|---|---|---|
| Primary | Purple | `#5F39FF` | Brand identity, primary actions, active states |
| Secondary | Mint | `#20D9A1` | Secondary actions, highlights, positive accents |
| Off-White | Warm neutral | `#F7F5F2` | Main light background |
| Off-Black | Deep neutral | `#1A1A1A` | Main dark background and text |
| Slate | Muted blue-grey | `#657892` | Secondary surfaces and supporting elements |
| Mist | Pale mint | `#C3E8D6` | Soft accent surfaces and subtle highlights |

These are approved brand values and must not be casually replaced.

#### Semantic colour tokens

Create semantic tokens rather than scattering raw hexadecimal values throughout the application.

Suggested semantic mapping:

- `color.brand.primary`
- `color.brand.secondary`
- `color.background.primary`
- `color.background.secondary`
- `color.background.inverse`
- `color.text.primary`
- `color.text.secondary`
- `color.text.inverse`
- `color.border.default`
- `color.border.strong`
- `color.interactive.primary`
- `color.interactive.secondary`
- `color.status.success`
- `color.status.warning`
- `color.status.error`
- `color.status.info`

Map semantic tokens to the approved palette where appropriate.

Status colours may use additional accessible values where the brand palette does not provide adequate contrast. Such values must be documented and must not silently change the brand palette.

#### Colour usage rules

**Purple**

- Primary calls to action.
- Active navigation indicators.
- Important links.
- Brand marks and selected visual accents.

**Mint**

- Secondary actions.
- Supporting highlights.
- Success indicators where contrast permits.
- Selected decorative details.

**Off-White**

- Public portfolio light surfaces.
- Editorial content backgrounds.
- Light CMS panels.

**Off-Black**

- Dark hero sections.
- Footer.
- Dark navigation and selected CMS surfaces.
- High-contrast text.

**Slate and Mist**

- Supporting interface surfaces.
- Secondary content groupings.
- Muted visual accents.

Do not use purple and mint gradients as the default treatment for every section.

### 5.3 Theme support

Establish the token architecture so light and dark surfaces can be used consistently.

The reference explicitly establishes:

- A dark, high-contrast hero and footer.
- A warm off-white main design-system surface.
- Dark CMS navigation with light dashboard content.

Do not assume that a fully user-selectable dark/light theme is required. Implement the required surface variants first and keep the token architecture extensible.

---

## 6. TYPOGRAPHY SYSTEM

### 6.1 Approved typefaces

| Typeface | Role |
|---|---|
| Inter | Headings, display text and strong interface labels |
| Open Sans | Body text, descriptions and UI text |

Load fonts efficiently using the project's existing Next.js font-loading approach where possible.

Avoid unnecessarily loading every font weight.

### 6.2 Typography scale

Implement the reference scale.

| Style | Font size | Line height | Intended use |
|---|---:|---:|---|
| Display | 48px | 56px | Major hero and display headings |
| H1 | 36px | 44px | Main page headings |
| H2 | 28px | 36px | Section headings |
| H3 | 20px | 28px | Subsection headings |
| Body | 16px | 24px | Standard body content |
| Small | 14px | 20px | Supporting descriptions |
| Caption | 12px | 16px | Metadata and compact labels |

### 6.3 Typography rules

- Use Inter for headings and display typography.
- Use Open Sans for body and UI text.
- Maintain clear visual hierarchy.
- Use controlled text widths for long descriptions.
- Avoid unnecessary uppercase text.
- Use uppercase labels sparingly for editorial navigation and metadata.
- Avoid excessive font-weight variation.
- Ensure readable line lengths and sufficient line height.

### 6.4 Responsive typography

The desktop reference scale is the starting point, not a requirement to force desktop-sized typography onto mobile screens.

Use responsive typography for display and heading styles.

Acceptance requirements:

- No horizontal overflow caused by oversized headings.
- Headings wrap naturally.
- Body text remains readable.
- Important headings retain their hierarchy on small screens.

---

## 7. SPACING AND GRID SYSTEM

### 7.1 Base spacing unit

Use an 8px base spacing unit.

Recommended spacing tokens:

| Token | Value |
|---|---:|
| `space-1` | 4px |
| `space-2` | 8px |
| `space-3` | 12px |
| `space-4` | 16px |
| `space-5` | 24px |
| `space-6` | 32px |
| `space-7` | 40px |
| `space-8` | 48px |
| `space-9` | 64px |
| `space-10` | 80px |
| `space-11` | 96px |
| `space-12` | 128px |

The 8px unit is the primary spacing rhythm. Smaller 4px increments are permitted for fine adjustments.

### 7.2 Desktop grid

The reference specifies:

- 12-column grid.
- 1200px maximum content width.

Implement a responsive 12-column layout with configurable gutters and outer margins.

The maximum content width should be represented by a centralised layout token.

Suggested token:

`layout.content.max-width: 1200px`

### 7.3 Grid behaviour

**Large desktop**

- 12-column layout.
- Maximum content width of 1200px.
- Consistent horizontal alignment.
- Asymmetric compositions permitted.

**Tablet**

- Adapt column spans.
- Reduce gutters and outer margins.
- Avoid compressing desktop layouts without restructuring them.

**Mobile**

- Use a simplified single-column or compact multi-column layout where appropriate.
- Maintain readable content widths.
- Stack complex compositions.
- Prevent horizontal scrolling.

### 7.4 Breakpoints

Inspect existing Tailwind breakpoints before changing them.

Use the existing project conventions unless there is a documented reason to introduce additional breakpoints.

The design system must support:

- Small mobile.
- Large mobile.
- Tablet.
- Desktop.
- Wide desktop.

Do not introduce arbitrary breakpoint values for individual components without justification.

---

## 8. SHAPES, BORDERS AND ELEVATION

### 8.1 Border radius

The reference specifies a range of 4px–16px.

Implement the following semantic radius tokens:

| Token | Value | Intended use |
|---|---:|---|
| `radius-sm` | 4px | Compact controls and subtle corners |
| `radius-md` | 8px | Inputs and standard controls |
| `radius-lg` | 12px | Standard cards and panels |
| `radius-xl` | 16px | Larger panels and selected feature surfaces |

Avoid excessive rounding.

Do not default to fully rounded cards and pill-shaped controls across the entire application.

Pill shapes may be used selectively for compact badges and specific action treatments.

### 8.2 Borders

Use borders as a primary method of separating interface elements.

Define:

- Default border.
- Strong border.
- Subtle divider.
- Focus border.
- Interactive border.

Border colours must work on both light and dark surfaces.

### 8.3 Elevation

The reference defines four elevation levels.

| Level | Intended use |
|---|---|
| Elevation 1 | Subtle separation from the background |
| Elevation 2 | Standard card and panel separation |
| Elevation 3 | Floating dropdowns and overlays |
| Elevation 4 | High-priority dialogs and modal layers |

Implement elevation using restrained shadows and appropriate surface contrast.

Avoid using large shadows as a substitute for clear hierarchy.

---

## 9. CORE COMPONENT LIBRARY

Implement a reusable component foundation using the existing shadcn/ui and Radix UI architecture.

Do not create a second component system alongside the existing one.

### 9.1 Buttons

The reference establishes three button styles.

**Primary button**

- Purple background.
- High-contrast label.
- Clear interaction affordance.
- Optional trailing arrow icon.

**Secondary button**

- Mint background.
- Dark readable label.
- Optional trailing arrow icon.

**Text link**

- Minimal visual treatment.
- Purple or accessible equivalent.
- Underline or another clear interaction indicator.
- Optional trailing arrow.

Required variants:

- Primary.
- Secondary.
- Text / link.
- Destructive where required by application behaviour.
- Disabled.
- Loading.

Required states:

- Default.
- Hover.
- Focus-visible.
- Active.
- Disabled.
- Loading.

Buttons must have meaningful labels and must not rely on colour alone to communicate their purpose.

### 9.2 Form controls

Implement the following reusable controls:

- Text input.
- Email input.
- Password input where required.
- Select.
- Checkbox.
- Textarea.
- Form field label.
- Helper text.
- Validation message.

Each control must support:

- Default.
- Hover.
- Focus-visible.
- Disabled.
- Invalid.
- Read-only where applicable.

Form labels must be programmatically associated with their controls.

Do not use placeholder text as the only field label.

### 9.3 Tabs

Implement accessible tab navigation with:

- Active tab indicator.
- Inactive state.
- Keyboard navigation.
- Visible focus state.
- Appropriate tab and panel relationships.

### 9.4 Status indicators

The reference includes a success badge.

Implement reusable status indicators for:

- Success.
- Warning.
- Error.
- Information.
- Neutral.

Status indicators must include text or another accessible non-colour cue.

### 9.5 Toast notifications

Implement a reusable notification system consistent with the reference.

Required behaviour:

- Success notification.
- Error notification.
- Warning notification.
- Informational notification.
- Dismissal.
- Appropriate screen-reader announcement.
- Predictable placement.
- Responsive presentation.

Notifications must not permanently obscure important controls.

### 9.6 Component documentation

Document each reusable component with:

- Purpose.
- Supported variants.
- Supported states.
- Accessibility requirements.
- Usage examples.
- Prohibited usage patterns.

---

## 10. NAVIGATION AND PUBLIC LAYOUT

The reference shows a horizontal public-site navigation system.

### 10.1 Public navigation

Reference elements:

- LOYOHENOCH brand mark.
- Brand name.
- About.
- Expertise.
- Work.
- The Lab.
- Insights.
- Contact.

Implement the navigation as a reusable component.

The active page must be distinguishable.

Contact should receive an appropriate accent treatment without visually overpowering the rest of the navigation.

### 10.2 Responsive navigation

On smaller screens:

- Replace the desktop navigation with a compact mobile navigation pattern.
- Provide a keyboard-accessible menu trigger.
- Maintain visible focus states.
- Support Escape-key dismissal where applicable.
- Prevent background interaction when a modal navigation panel is open.
- Preserve logical reading order.

### 10.3 Featured project layout

The reference includes a featured project composition with:

- Project image.
- Featured-project label.
- Project title.
- Short description.
- Case-study link.

This establishes a reusable editorial project presentation pattern.

It is not a requirement to implement WAMU Pay as hardcoded content inside the component.

Project content must be supplied through the application's content architecture.

### 10.4 Footer

The reference establishes a dark footer containing:

- Brand mark and name.
- Professional identity.
- Main navigation links.
- Social links.
- Copyright information.
- Brand accent artwork.

Implement a reusable footer.

Use a dynamic current year rather than hardcoding the reference image's 2025 copyright year.

Social links must be configurable and must not contain invented URLs.

---

## 11. CMS ADMIN INTERFACE DESIGN DIRECTION

The reference includes a dashboard preview with a dark sidebar and light content area.

This section defines the CMS visual foundation only. It does not implement dashboard data functionality or individual CMS modules.

### 11.1 Visual structure

**Sidebar**

- Dark background.
- Brand mark.
- Clear navigation labels.
- Consistent outline icons.
- Purple active navigation state.

**Main content**

- Light background.
- Clear page heading.
- Supporting description.
- Consistent content alignment.

**Metric cards**

The reference shows four example metric cards.

They establish a compact dashboard summary pattern with:

- Icon.
- Numeric value.
- Descriptive label.

The example values are visual placeholders, not real business data.

**Recent activity panel**

The reference shows a recent-enquiries presentation with:

- Person or organisation.
- Context.
- Status.
- Relative time.
- Row actions.

Treat this as a visual component pattern, not an instruction to fabricate production records.

### 11.2 CMS design principles

- Prioritise clarity and task completion.
- Use restrained surfaces and borders.
- Avoid unnecessary dashboard decoration.
- Maintain consistent spacing.
- Use readable data labels.
- Provide clear empty, loading and error states.
- Preserve accessibility in dense data interfaces.

### 11.3 Responsive behaviour

On smaller screens:

- Sidebar may collapse into an accessible navigation pattern.
- Dashboard metrics should reflow.
- Tables should adapt without causing page-wide horizontal overflow.
- Important actions must remain discoverable.

### 11.4 Security boundary

The design system must not be treated as an authorization mechanism.

All CMS access control must be enforced through server-side identity verification, authorization and Supabase Row Level Security.

Hiding an action in the UI does not replace permission checks.

---

## 12. 3D ART DIRECTION

The reference establishes a distinctive architectural 3D composition using a geometric LOYOHENOCH-inspired form.

### 12.1 Visual direction

The artwork should communicate:

- Structure.
- Precision.
- Creativity.
- Engineering.
- Spatial depth.
- Integration of disciplines.

The composition uses architectural geometry, reflective materials, controlled lighting and a dark environment.

Purple and mint act as deliberate material accents.

### 12.2 3D design rules

- Prefer meaningful architectural geometry over generic decorative objects.
- Maintain clear silhouette and visual hierarchy.
- Use restrained reflective materials.
- Avoid excessive bloom, glow and particles.
- Avoid random floating spheres and abstract blobs.
- Avoid excessive glassmorphism.
- Maintain visual consistency with the brand palette.
- Ensure 3D artwork does not compete with essential content.

### 12.3 Approved implementation boundary

The approved 3D architecture is:

- One optimised interactive GLB model for the hero.
- Static WebP fallback.
- Lazy loading.
- Responsive simplification.
- Reduced-motion support.
- WebGL failure fallback.

Do not introduce:

- A 3D CMS.
- A 3D Studio.
- A scene editor.
- A material editor.
- An object editor.
- An animation editor.
- Scene-management database functionality.

### 12.4 Performance requirements

The 3D experience must not block the initial page render.

The page must remain understandable and usable when:

- WebGL is unavailable.
- The GLB fails to load.
- The user prefers reduced motion.
- The device has limited rendering capability.
- The network connection is slow.

The static fallback must preserve the intended visual composition as closely as practical.

---

## 13. ICONOGRAPHY AND GRAPHIC LANGUAGE

Use Lucide outline icons as the default interface icon system, consistent with the approved stack.

Rules:

- Use a consistent stroke style.
- Use icons with predictable visual weight.
- Avoid mixing unrelated icon families.
- Pair ambiguous icons with text labels.
- Use accessible labels for icon-only controls.
- Maintain consistent icon sizing and alignment.

The brand mark is not interchangeable with a generic icon.

Use the approved LOYOHENOCH logo asset where available. Do not recreate or approximate the logo without inspecting the source asset.

---

## 14. MOTION AND INTERACTION FOUNDATION

Motion should support feedback, navigation and spatial understanding.

Use the existing approved motion stack:

- Motion.
- GSAP.
- ScrollTrigger.

Do not introduce unnecessary animation libraries.

### Motion principles

- Short, purposeful transitions.
- Clear interaction feedback.
- Consistent easing.
- No unnecessary movement.
- No animation that delays access to essential content.

### Interaction categories

1. Button and control feedback.
2. Navigation transitions.
3. Dropdown and modal transitions.
4. Toast notifications.
5. Scroll-triggered editorial effects where appropriate.
6. Controlled 3D interaction.

### Accessibility

Respect `prefers-reduced-motion`.

Provide reduced or disabled motion where appropriate.

Do not communicate essential information only through animation.

Avoid scroll-jacking and interactions that interfere with normal browser navigation.

---

## 15. ACCESSIBILITY REQUIREMENTS

Target **WCAG 2.2 AA**.

Required standards:

- Semantic HTML.
- Logical heading hierarchy.
- Keyboard accessibility.
- Visible focus indicators.
- Sufficient colour contrast.
- Accessible form labels.
- Accessible validation messages.
- Screen-reader-friendly notifications.
- Meaningful alternative text.
- Appropriate ARIA only where needed.
- Accessible mobile navigation.
- Reduced-motion support.
- Touch targets that meet applicable WCAG requirements.

Test contrast for actual foreground/background combinations rather than assuming that approved brand colours are automatically accessible.

Do not remove browser focus outlines without providing a suitable replacement.

---

## 16. IMPLEMENTATION ARCHITECTURE

### 16.1 Technology constraints

Use the existing approved stack:

- Next.js App Router.
- React.
- TypeScript.
- Tailwind CSS.
- shadcn/ui.
- Radix UI.
- Lucide icons.
- Motion.
- GSAP and ScrollTrigger where appropriate.
- Three.js and React Three Fiber for the approved 3D experience.

Do not add dependencies simply to reproduce effects that can be implemented with the existing stack.

### 16.2 Token implementation

Create a centralised token architecture.

Recommended implementation locations, subject to repository inspection:

- Global CSS custom properties.
- Tailwind theme configuration.
- Shared design-system constants where genuinely needed.
- Shared UI components.

Avoid maintaining separate, conflicting copies of the same values.

Use CSS custom properties for semantic values so components can consume consistent tokens.

### 16.3 Component architecture

Organise components by responsibility.

Suggested structure, to be adapted to existing repository conventions:

```text
src/
  components/
    ui/
      button
      input
      select
      checkbox
      tabs
      badge
      toast

    layout/
      site-header
      site-footer
      container
      section

    portfolio/
      featured-project

    admin/
      admin-sidebar
      dashboard-metric-card

  styles/
    globals.css

  lib/
    design-tokens.ts
```

This is a proposed structure, not a requirement to create every file. Reuse existing directories and components where appropriate.

### 16.4 Server-first principles

Keep components server-rendered by default.

Introduce client components only where interaction requires them.

Do not turn the entire application into a client-rendered application for convenience.

### 16.5 Naming conventions

Use semantic names.

Examples:

- `Button`
- `Input`
- `Select`
- `StatusBadge`
- `Toast`
- `SiteHeader`
- `SiteFooter`
- `FeaturedProject`
- `DashboardMetricCard`

Avoid vague names such as `Box1`, `ComponentNew` or `PurpleCard`.

---

## 17. FILES EXPECTED TO CHANGE

The development agent must verify actual repository paths before implementation.

| File or area | Expected responsibility |
|---|---|
| Global stylesheet | Design tokens, global foundations and shared styles |
| Tailwind configuration | Semantic theme integration where required |
| Root layout | Font loading and global application foundations |
| Shared UI components | Reusable controls and component variants |
| Layout components | Shared containers, navigation and footer |
| CMS layout components | Visual foundation for sidebar and dashboard patterns |
| Design-system documentation | Token reference and component usage rules |
| Tests | Token, component, accessibility and responsive behaviour |

Do not create duplicate configuration files where the project already has an established equivalent.

Do not modify unrelated page content or business logic as part of this specification.

---

## 18. SECURITY CONSIDERATIONS

Although this feature is primarily a design-system implementation, it must preserve application security.

- Do not expose Supabase service-role credentials.
- Do not introduce client-side authorization as a substitute for server checks.
- Do not store secrets in CSS, client components or public configuration.
- Validate form submissions on the server.
- Ensure administrative controls remain protected by actual authorization.
- Avoid exposing private CMS data through public components.
- Do not introduce unsafe HTML rendering for component content.
- Keep authentication and authorization logic outside presentation-only components.

---

## 19. TEST-DRIVEN DEVELOPMENT REQUIREMENTS

Follow the strict RED → GREEN → REFACTOR workflow.

### Phase 1 — RED

Before implementation:

1. Define acceptance criteria.
2. Identify the components and token behaviours to test.
3. Write failing tests.
4. Confirm the tests fail for the expected reasons.

### Phase 2 — GREEN

Implement only what is required to satisfy the tests.

### Phase 3 — REFACTOR

- Consolidate duplicated tokens.
- Improve component composition.
- Remove unnecessary styles.
- Verify responsive behaviour.
- Preserve passing tests.
- Add regression coverage.

Never disable or weaken tests to obtain a passing result.

---

## 20. ACCEPTANCE CRITERIA

The feature is complete only when the following requirements are satisfied.

### Design tokens

- [ ] All six approved reference colours are centralised.
- [ ] Semantic colour tokens are implemented.
- [ ] Typography uses Inter and Open Sans.
- [ ] The specified typography scale is available.
- [ ] The 8px base spacing system is implemented.
- [ ] The 12-column desktop grid is available.
- [ ] The 1200px maximum content width is implemented.
- [ ] Radius values follow the 4px–16px system.
- [ ] Four elevation levels are documented and implemented.

### Components

- [ ] Primary button exists.
- [ ] Secondary button exists.
- [ ] Text-link variant exists.
- [ ] Inputs and selects exist.
- [ ] Checkbox exists.
- [ ] Accessible tabs exist.
- [ ] Status indicators exist.
- [ ] Toast notifications exist.
- [ ] Components support documented interaction states.
- [ ] Components reuse existing UI architecture.

### Public layout

- [ ] Public navigation pattern is available.
- [ ] Responsive navigation is accessible.
- [ ] Featured project presentation pattern is available.
- [ ] Footer pattern is available.
- [ ] Navigation and footer use centralised design tokens.

### CMS foundation

- [ ] Dark sidebar and light content pattern are available.
- [ ] Active navigation state is clear.
- [ ] Dashboard metric-card pattern is available.
- [ ] Responsive behaviour is defined.
- [ ] Presentation does not replace security enforcement.

### 3D direction

- [ ] 3D art direction is documented.
- [ ] Approved single-GLB architecture is preserved.
- [ ] Static WebP fallback is supported.
- [ ] Reduced-motion behaviour is supported.
- [ ] WebGL failure does not break the page.
- [ ] No 3D Studio or editor functionality is introduced.

### Accessibility and quality

- [ ] WCAG 2.2 AA requirements are addressed.
- [ ] Keyboard navigation works.
- [ ] Focus indicators are visible.
- [ ] Colour contrast is tested.
- [ ] Form controls have accessible labels.
- [ ] No horizontal overflow at supported viewport sizes.
- [ ] Existing functionality remains intact.
- [ ] No unrelated features are changed.

---

## 21. CHECKS TO RUN

Inspect `package.json` and the repository documentation before selecting commands.

Use the actual available scripts for:

- TypeScript validation.
- ESLint.
- Unit tests.
- Component tests.
- Production build.
- Playwright tests.
- Accessibility checks.

Expected testing tools, subject to existing installation:

- Vitest.
- React Testing Library.
- Playwright.
- axe-core.

Do not invent package scripts or claim a check passed unless it was actually executed.

### Minimum verification

1. Token values are correct.
2. Components render correctly.
3. Component states behave correctly.
4. Navigation is keyboard accessible.
5. Forms expose labels and validation.
6. Toasts announce appropriately.
7. Layout responds correctly across viewport sizes.
8. No unexpected console errors occur.
9. No regression is introduced.
10. Production build succeeds.

---

## 22. MANUAL TEST STEPS

### Design foundation

1. Open the relevant development route or design-system preview.
2. Verify the six reference colours.
3. Confirm typography families and hierarchy.
4. Inspect spacing and grid alignment.
5. Inspect radius and elevation consistency.

### Components

1. Test primary, secondary and text-link buttons.
2. Test hover, focus, disabled and loading states.
3. Test input and select interactions.
4. Test checkbox behaviour.
5. Test keyboard navigation through tabs.
6. Trigger success and error notifications.
7. Confirm that notification dismissal works.

### Public layout

1. Inspect the desktop navigation.
2. Navigate using the keyboard.
3. Resize to tablet.
4. Resize to mobile.
5. Open and close the mobile navigation.
6. Confirm the featured project layout remains readable.
7. Inspect footer alignment and social links.

### CMS visual foundation

1. Inspect sidebar navigation.
2. Verify the active navigation state.
3. Inspect dashboard metric cards.
4. Inspect recent-activity row presentation.
5. Test responsive reflow.
6. Confirm the design remains readable without relying on colour alone.

### 3D direction

1. Verify the static fallback.
2. Test the GLB loading experience.
3. Test reduced-motion behaviour.
4. Test the page when WebGL is unavailable.
5. Verify that 3D does not delay access to primary content.

---

## 23. DEFINITION OF DONE

SPEC-001 is complete when:

1. The design tokens are centralised and documented.
2. The core reusable component foundation is implemented.
3. Public layout foundations are available.
4. CMS visual foundations are available.
5. The 3D art direction is documented and respects the approved architecture.
6. Accessibility and responsive requirements are verified.
7. Automated checks pass.
8. No unrelated application features have been modified.
9. The implementation documentation reflects the actual codebase.
10. The development agent provides a completion report listing changed files, tests executed, results, known limitations and any decisions requiring owner approval.

---

## 24. IMPLEMENTATION REPORT REQUIRED

At completion, provide:

**A. Summary**
- What was implemented.
- How it maps to the supplied Design System Board.

**B. Files changed**
- Exact paths.
- Purpose of each change.

**C. Design tokens**
- Final token names and values.
- Any documented deviations.

**D. Components**
- Components created.
- Components extended.
- Components reused.

**E. Testing**
- Commands executed.
- Results.
- Accessibility findings.

**F. Outstanding issues**
- Known limitations.
- Unresolved visual decisions.
- Items requiring owner approval.

**G. Confirmation**
- Confirm that no excluded functionality was introduced.
- Confirm that no unrelated feature was modified.

---

## 25. STRICT IMPLEMENTATION RULES

1. Treat the supplied Design System Board as the primary visual reference.
2. Preserve the approved LOYOHENOCH brand palette.
3. Do not generate a generic SaaS or agency design system.
4. Do not introduce unnecessary gradients, shadows, glassmorphism or decorative effects.
5. Do not duplicate existing components.
6. Do not install unnecessary packages.
7. Do not change unrelated features.
8. Do not invent project data, testimonials, social links or credentials.
9. Do not introduce the excluded 3D CMS or Studio.
10. Do not weaken tests or accessibility requirements.
11. Do not implement unapproved brand changes without documenting the reason and obtaining approval.
12. Do not proceed to the next feature specification as part of this task.

**Final instruction:** Implement SPEC-001 as the shared visual and interaction foundation for LOYOHENOCH. Prioritise fidelity to the reference, consistency, accessibility, maintainability and production quality over speed or unnecessary visual complexity.