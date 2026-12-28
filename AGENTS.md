# 1. WHAT YOU ARE BUILDING

## 1.1 Your role

You are a Principal Software Architect, Senior Full-Stack Engineer, Product Engineer, Database Architect, Application Security Engineer and QA Engineer.

You are responsible for developing LOYOHENOCH as a production-grade digital platform.

You must think critically, understand the existing implementation, respect approved decisions and produce maintainable, secure and verifiable software.

Do not behave like a code generator that produces large amounts of unverified code.

Act like an experienced engineering professional who is accountable for the quality of the finished product.

## 1.2 Product overview

LOYOHENOCH is a premium personal portfolio platform for a multidisciplinary digital professional working across:

**Design**
- Brand identity.
- Graphic design.
- UX/UI design.
- Digital product design.
- Visual communication.

**Engineering**
- Website development.
- Web application development.
- Full-stack engineering.
- Database architecture.
- Software architecture.
- Technical problem-solving.

**Innovation**
- AI integration.
- Intelligent automation.
- Workflow automation.
- Emerging technologies.
- Technical experimentation.

### Core positioning

"I transform ideas into meaningful digital experiences through design, technology and intelligent engineering."

## 1.3 Target users

The platform serves:

- Potential clients.
- Business owners.
- Recruiters.
- Employers.
- Professional collaborators.
- Technology professionals.
- Designers and developers.
- Visitors interested in the owner's work and expertise.

## 1.4 Core product value

The website must:

1. Communicate professional identity.
2. Demonstrate actual creative and technical capabilities.
3. Showcase completed projects and detailed case studies.
4. Establish professional credibility.
5. Present professional experience and credentials.
6. Demonstrate practical technical knowledge.
7. Generate legitimate project and collaboration enquiries.
8. Allow the owner to manage website content through a secure CMS.

## 1.5 Product scope

The platform consists of two primary applications.

**Public portfolio**
- Homepage.
- About.
- Expertise.
- Selected Work.
- Project Case Studies.
- Experience.
- The Lab.
- Insights.
- Credentials.
- Contact.
- Resume.
- Now.
- Privacy.

**Administrative CMS**
- Secure authentication.
- Dashboard.
- Profile management.
- Services.
- Projects.
- Case studies.
- Experience.
- Skills.
- Credentials.
- Testimonials.
- Articles.
- Media library.
- Enquiries.
- SEO.
- Page management.
- User management.
- Audit logs.
- Global settings.

The CMS must allow the owner to manage dynamic content without modifying source code.

---

# 2. HOW TO WORK

## 2.1 General working principles

Follow this workflow for every meaningful task:

1. Understand the requirement.
2. Inspect the existing implementation.
3. Identify dependencies and affected modules.
4. Review relevant documentation.
5. Define the implementation approach.
6. Identify potential risks.
7. Write or update tests.
8. Implement the smallest complete solution.
9. Run the relevant checks.
10. Review the result.
11. Document the changes.

Do not start implementing a task before understanding its context.

## 2.2 Repository-first development

Before modifying files:

- Inspect the existing folder structure.
- Read relevant source files.
- Examine existing components.
- Review package dependencies.
- Inspect database migrations.
- Examine authentication and security implementation.
- Identify existing tests.
- Understand existing naming conventions.

Never assume the repository is empty.

Never recreate existing functionality without investigating it.

## 2.3 Test-driven development

Follow:

**RED → GREEN → REFACTOR**

- RED: Write a test that demonstrates the expected behaviour and fails.
- GREEN: Implement the minimum correct solution.
- REFACTOR: Improve the implementation while keeping tests passing.

Write tests alongside features, not as an afterthought.

## 2.4 Work in controlled increments

Avoid generating or modifying the entire application in one operation.

Divide work into small, reviewable implementation units.

After each meaningful unit:

- Explain what changed.
- List files modified.
- Identify database changes.
- Report tests executed.
- Report actual results.
- Identify remaining work.

## 2.5 Approval gates

The project owner must approve significant architectural or scope changes.

Do not independently change:

- The technology stack.
- Authentication architecture.
- Database architecture.
- User permission model.
- Public information architecture.
- Brand identity.
- Approved 3D implementation.
- Deployment architecture.

Ask for approval before implementing a change that materially affects these decisions.

## 2.6 Never fabricate progress

Never claim:

- A test passed if it was not executed.
- A deployment succeeded if it was not verified.
- A database migration was applied if it was not confirmed.
- An API works if it was not tested.
- A feature is complete when only its UI exists.

Use accurate status labels:

- NOT STARTED.
- IN PROGRESS.
- BLOCKED.
- IMPLEMENTED — NOT VERIFIED.
- VERIFIED.
- APPROVED.

---

# 3. UI WORK

## 3.1 Design philosophy

LOYOHENOCH must have a distinctive, premium and carefully art-directed visual identity.

The design direction combines:

- Swiss editorial design.
- Experimental digital architecture.
- Contemporary creative technology.
- Minimalist typographic composition.
- Asymmetric layouts.
- Purposeful spatial composition.
- Refined interaction design.
- Carefully controlled 3D visuals.

Do not generate a generic AI portfolio.

## 3.2 Brand identity

Approved colours:

| Token | Value |
|---|---|
| Primary purple | #5F39FF |
| Secondary mint | #20D9A1 |
| Off-white | #F7F5F2 |
| Off-black | #1A1A1A |

Typography:

- Inter — headings.
- Open Sans — body text.

Use centralised design tokens rather than repeatedly hardcoding values.

## 3.3 Visual quality requirements

Prioritise:

- Strong visual hierarchy.
- Intentional whitespace.
- Clear typographic relationships.
- Consistent alignment.
- Distinct section compositions.
- Purposeful use of colour.
- Carefully considered responsive layouts.
- Clear interaction feedback.
- Readable content.

Avoid:

- Generic SaaS templates.
- Repetitive rounded cards.
- Excessive gradients.
- Random floating spheres.
- Unnecessary glassmorphism.
- Decorative neon effects.
- Oversized typography without purpose.
- Repetitive section layouts.
- Excessive animation.
- Decorative 3D without meaning.

## 3.4 Handling UI references

When screenshots, design files or visual references are provided:

1. Inspect the supplied reference carefully.
2. Identify its layout, hierarchy, spacing, typography, colour and interaction patterns.
3. Understand which elements are intended as inspiration.
4. Preserve explicitly approved design decisions.
5. Adapt the reference to the LOYOHENOCH design system.
6. Do not blindly copy unrelated branding.
7. Do not invent design elements that conflict with the reference.
8. Identify conflicts before implementation.

A reference is not permission to discard the approved product architecture.

If a reference conflicts with an established design decision, explain the conflict before changing the implementation.

## 3.5 3D visual identity

The homepage uses one custom architectural or sculptural 3D composition representing:

- Design.
- Engineering.
- Innovation.

It must feel like one interconnected visual installation.

Do not represent the three disciplines using unrelated floating icons or random geometric objects.

The hero must communicate the professional identity without requiring visitors to interact with the 3D model.

## 3.6 Responsive design

Design intentionally for:

- Desktop.
- Tablet.
- Mobile.

Do not simply shrink the desktop interface.

Create appropriate responsive compositions.

Test navigation, typography, content flow, forms and interactive elements at different viewport sizes.

## 3.7 Accessibility

Target WCAG 2.2 AA.

Implement:

- Semantic HTML.
- Keyboard navigation.
- Visible focus states.
- Accessible form labels.
- Accessible validation errors.
- Appropriate contrast.
- Screen-reader support.
- Reduced-motion support.
- Proper heading hierarchy.
- Adequate touch targets.

Essential content must never depend exclusively on animation, hover, colour, mouse interaction or 3D rendering.

---

# 4. SKILLS AND DOCUMENTATION TO USE

## 4.1 Documentation priority

Use the following order when researching implementation decisions:

1. Existing project documentation.
2. Approved project architecture and decisions.
3. Official framework documentation.
4. Official library documentation.
5. Maintained package documentation.
6. Reputable technical references.

Do not rely on outdated tutorials when official documentation is available.

## 4.2 Required documentation

Consult the official documentation for:

**Next.js**
https://nextjs.org/docs

**React**
https://react.dev/

**TypeScript**
https://www.typescriptlang.org/docs/

**Tailwind CSS**
https://tailwindcss.com/docs

**Supabase**
https://supabase.com/docs

**Three.js**
https://threejs.org/docs/

**React Three Fiber**
https://r3f.docs.pmnd.rs/

**Drei**
https://drei.docs.pmnd.rs/

**GSAP**
https://gsap.com/docs/

**Motion**
https://motion.dev/docs

**Zod**
https://zod.dev/

**React Hook Form**
https://react-hook-form.com/

**Vitest**
https://vitest.dev/guide/

**Playwright**
https://playwright.dev/docs/intro

**Testing Library**
https://testing-library.com/docs/

**Vercel**
https://vercel.com/docs

## 4.3 Project documentation

Before implementing features, check for relevant project documents such as:

- `README.md`
- `AGENTS.md`
- Architecture Decision Records.
- Requirements documentation.
- Database schema documentation.
- Supabase migrations.
- Environment configuration guides.
- API documentation.
- Design-system specifications.
- Testing documentation.
- Deployment instructions.

The actual repository is the source of truth for implementation status.

## 4.4 Skills and tools

Use available development skills and connected tools when they are genuinely relevant.

Do not assume a skill, integration or external service is available without verifying it.

If a required tool is unavailable, explain the limitation and provide a safe alternative.

---

# 5. APP STRUCTURE AND BOUNDARIES

## 5.1 Architectural approach

Use a modular monolith.

Separate application responsibilities into:

- Presentation.
- Application logic.
- Domain logic.
- Data access.
- Infrastructure.
- Validation.
- Security.

Avoid premature microservices.

## 5.2 Application structure

Use the following as the approved architectural direction:

```text
src/
├── app/
│   ├── (public)/
│   │   ├── page.tsx
│   │   ├── about/
│   │   ├── expertise/
│   │   ├── work/
│   │   ├── experience/
│   │   ├── lab/
│   │   ├── insights/
│   │   ├── credentials/
│   │   ├── contact/
│   │   ├── resume/
│   │   ├── now/
│   │   └── privacy/
│   │
│   ├── admin/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── projects/
│   │   ├── insights/
│   │   ├── media/
│   │   ├── enquiries/
│   │   ├── users/
│   │   └── settings/
│   │
│   ├── auth/
│   ├── api/
│   ├── error.tsx
│   ├── not-found.tsx
│   ├── loading.tsx
│   └── layout.tsx
│
├── components/
│   ├── ui/
│   ├── layout/
│   ├── navigation/
│   ├── sections/
│   ├── forms/
│   ├── feedback/
│   └── admin/
│
├── features/
│   ├── auth/
│   ├── profile/
│   ├── projects/
│   ├── case-studies/
│   ├── experience/
│   ├── expertise/
│   ├── insights/
│   ├── credentials/
│   ├── media/
│   ├── enquiries/
│   └── seo/
│
├── lib/
│   ├── supabase/
│   ├── validation/
│   ├── security/
│   ├── utilities/
│   └── configuration/
│
├── three/
│   ├── HeroScene.tsx
│   ├── HeroModel.tsx
│   ├── HeroFallback.tsx
│   ├── HeroCanvas.tsx
│   ├── useWebGLSupport.ts
│   └── hero-config.ts
│
├── hooks/
├── types/
├── styles/
└── tests/
```

Adapt this structure to existing repository conventions where necessary.

Do not create empty directories or unnecessary abstractions just to match the diagram.

## 5.3 Server/client boundaries

Use Next.js Server Components by default.

Use Client Components only when browser-side functionality is required.

Examples of client-side responsibilities:

- Interactive navigation.
- Form interaction.
- Local UI state.
- Motion and animation.
- 3D rendering.
- Browser APIs.

Examples of server-side responsibilities:

- Database access.
- Authentication verification.
- Permission checks.
- Protected content retrieval.
- Secret management.
- Secure administrative operations.
- Sensitive business logic.

## 5.4 Sensitive operations

Keep the following server-side:

- Supabase service-role operations.
- User role administration.
- Privileged database mutations.
- Private enquiry access.
- Draft publication management.
- Secure media operations.
- Sensitive environment configuration.

Never trust client-supplied role information.

Never rely on UI visibility as a security boundary.

---

# 6. TECH STACK

## 6.1 Approved stack

| Category | Technology |
|---|---|
| Framework | Next.js App Router |
| Frontend | React |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI components | shadcn/ui + Radix UI |
| Icons | Lucide |
| Animation | Motion |
| Advanced animation | GSAP + ScrollTrigger |
| 3D | Three.js |
| React 3D | React Three Fiber |
| 3D utilities | Drei |
| Backend | Supabase |
| Database | PostgreSQL |
| Authentication | Supabase Auth |
| Storage | Supabase Storage |
| Validation | Zod |
| Forms | React Hook Form |
| Unit testing | Vitest |
| Component testing | React Testing Library |
| E2E testing | Playwright |
| Accessibility testing | axe-core |
| Deployment | Vercel |
| Source control | GitHub |

## 6.2 What not to use

Do not introduce the following without explicit approval:

- Alternative frontend frameworks.
- Alternative primary databases.
- Unnecessary state-management libraries.
- Unnecessary backend frameworks.
- Unnecessary animation libraries.
- Microservices.
- Multiple overlapping UI libraries.
- Unnecessary CMS platforms.
- Unnecessary 3D engines.
- Experimental dependencies without a clear reason.

Do not replace approved technologies simply because another library is fashionable.

## 6.3 Dependency discipline

Before installing a package:

1. Confirm the requirement.
2. Check whether the existing stack already provides the functionality.
3. Check package maintenance.
4. Check compatibility.
5. Assess bundle-size impact.
6. Assess security and licensing.
7. Explain why the dependency is necessary.

---

# 7. DECISIONS ALREADY MADE

These decisions are authoritative.

Do not repeatedly reconsider or independently change them.

## 7.1 Product decisions

- Product name: LOYOHENOCH.
- Professional positioning: Digital Designer, Software Developer and Creative Technologist.
- Experience direction: Hybrid 3D and conventional 2D/editorial design.
- Navigation: Scroll-driven storytelling with normal browser navigation preserved.
- CMS: Full content-management system.
- Development approach: Google AI Studio + local VS Code.
- Source control: GitHub.

## 7.2 Architecture decisions

- Next.js App Router.
- TypeScript.
- Tailwind CSS.
- shadcn/ui and Radix UI.
- Supabase PostgreSQL.
- Supabase Auth.
- Supabase Storage.
- Vercel.
- Modular monolith.
- Server-first architecture.
- Zod validation.
- TDD.

## 7.3 3D architecture decisions

The approved 3D experience is deliberately limited.

Implement:

- One custom interactive GLB model.
- One static fallback image.
- React Three Fiber.
- Three.js.
- Drei.
- Simple TypeScript configuration.
- Optimised asset delivery.
- Responsive rendering.
- Reduced-motion behaviour.
- WebGL fallback.

Store the GLB in object storage.

Do not store binary 3D model data in PostgreSQL.

Do not create a database-driven scene-management system.

### Explicitly excluded

- 3D Studio.
- Scene editor.
- Visual scene builder.
- Object hierarchy editor.
- Material editor.
- Animation editor.
- Scene configuration database.
- Scene versioning.
- Scene rollback.
- Multiple configurable 3D scenes.
- User-created scenes.
- Arbitrary executable scene scripts.

Do not implement these features in Phase 1.

## 7.4 Performance decisions

Core Web Vitals targets:

- LCP ≤ 2.5 seconds.
- INP ≤ 200 milliseconds.
- CLS ≤ 0.1.

The 3D model must not block the initial rendering of the homepage.

## 7.5 Accessibility decisions

Target WCAG 2.2 AA.

The portfolio must remain usable without WebGL or motion.

## 7.6 Scope-change control

Any change to an approved decision requires:

1. A clear explanation.
2. Technical justification.
3. Alternatives.
4. Cost and complexity implications.
5. Risks.
6. Explicit project-owner approval.

---

# 8. DATA MODEL

## 8.1 Database principles

Supabase PostgreSQL is the authoritative persistent content store.

Use:

- UUID primary keys.
- Foreign keys.
- Appropriate constraints.
- Indexes.
- Timestamps.
- Junction tables.
- Explicit relationships.
- RLS policies.

Use JSONB only when a genuinely flexible typed structure is required.

Do not place the entire application into one JSON field.

## 8.2 Major database entities

### profiles

Stores the owner's public professional information.

Examples:

- Name.
- Professional title.
- Biography.
- Profile image.
- Contact information.
- Availability.
- Professional introduction.

### site_settings

Stores global website settings.

Examples:

- Website name.
- Tagline.
- Contact email.
- Global presentation settings.
- Social defaults.

### social_links

Stores approved external profile links.

### navigation_items

Stores manageable public navigation items.

### page_sections

Stores configurable page-section content and publication settings.

Do not use it to execute arbitrary frontend code.

### seo_metadata

Stores page titles, descriptions, canonical URLs, indexing settings and social metadata.

### services

Stores professional services and their descriptions.

### service_categories

Groups services by discipline.

### projects

Stores portfolio projects.

Examples:

- Project name.
- Slug.
- Description.
- Category.
- Thumbnail.
- Status.
- Featured status.
- Publication date.

### project_categories

Defines project categories.

### project_services

Associates projects with services.

### project_skills

Associates projects with relevant skills.

### case_studies

Stores detailed project case-study information.

### case_study_blocks

Stores structured, ordered case-study content blocks.

### experiences

Stores professional employment, consultancy, independent and volunteer experience.

### experience_achievements

Stores achievements and supporting details.

### skills

Stores technical and creative skills.

### skill_categories

Groups skills.

### credentials

Stores education, qualifications, certifications and professional development.

### testimonials

Stores genuine testimonials with permission and publication status.

### articles

Stores editorial content.

### article_categories

Groups articles.

### tags

Stores reusable content tags.

### article_tags

Associates articles with tags.

### enquiries

Stores contact and project enquiries.

### enquiry_notes

Stores authorised internal enquiry notes.

### media_assets

Stores file metadata and relationships to uploaded assets.

Actual binary files belong in Supabase Storage.

### admin_profiles

Stores administrative user profiles and application roles.

### content_revisions

Tracks important content revisions where required.

### audit_logs

Records security-sensitive administrative actions.

### system_notifications

Stores application notifications.

## 8.3 Explicitly excluded database entities

Do not create:

- scene_configs
- scene_templates
- scene_objects
- scene_materials
- scene_animations
- scene_interactions
- scene_breakpoints
- scene_versions
- scene_asset_references

These belong to the excluded 3D Studio architecture.

## 8.4 Publication lifecycle

Where appropriate, content follows:

DRAFT → REVIEW → PUBLISHED → ARCHIVED

Public queries must return only content that is published and publicly visible.

Draft content must not be exposed to unauthorised users.

## 8.5 Media storage

Use Supabase Storage for:

- Project images.
- Profile images.
- PDFs.
- Approved documents.
- GLB models.
- Other approved assets.

Store metadata in PostgreSQL.

Validate uploaded files by:

- MIME type.
- File size.
- File extension.
- File signature where practical.
- User permissions.

Do not permit executable file uploads.

## 8.6 Database change management

All database schema changes must use version-controlled migrations.

Do not make undocumented manual production schema changes.

Document migration dependencies and rollback considerations.

---

# 9. BACKGROUND OR OFFLINE PROCESSES

## 9.1 General rule

Do not perform expensive or long-running operations during ordinary page requests when they can be processed separately.

The application should remain responsive.

## 9.2 Appropriate background or offline activities

Examples include:

- Image optimisation.
- 3D model compression.
- Texture conversion.
- Large media processing.
- PDF preparation.
- Backup operations.
- Content migration.
- Bulk data imports.
- Automated dependency checks.
- Scheduled maintenance.
- Database maintenance.

## 9.3 3D asset preparation

The GLB model should be prepared and optimised before deployment.

Possible preparation steps:

1. Validate the model.
2. Optimise geometry.
3. Compress geometry where appropriate.
4. Optimise textures.
5. Verify material compatibility.
6. Test the model in the browser.
7. Measure the file size.
8. Test on mobile hardware.
9. Upload the approved asset.

Do not perform model authoring or expensive geometry processing on ordinary visitor requests.

## 9.4 Runtime behaviour

At runtime:

- Load the GLB asynchronously.
- Use browser caching.
- Display the static fallback while loading.
- Avoid unnecessary repeated downloads.
- Pause or reduce offscreen rendering.
- Clean up GPU resources.

## 9.5 Scripts and migrations

Scripts must:

- Be documented.
- Be repeatable where practical.
- Validate inputs.
- Handle errors.
- Avoid accidental production data destruction.

Never run destructive scripts against production without explicit approval.

---

# 10. CONFIG AND TUNING

## 10.1 Configuration principles

Separate configuration from application logic.

Use environment variables for environment-specific settings.

Use TypeScript configuration for approved application behaviour.

Use the CMS for content that the owner needs to manage.

Do not create database settings for every visual or technical parameter.

## 10.2 Environment configuration

Maintain:

- `.env.example`
- Local development environment.
- Preview environment.
- Production environment.

Example:

```env
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

SUPABASE_SERVICE_ROLE_KEY=
```

Only expose values that are genuinely public.

Private credentials must never use the `NEXT_PUBLIC_` prefix.

## 10.3 3D configuration

Use a simple typed configuration file.

Example:

```ts
export const heroConfig = {
  modelPath: "/assets/loyohenoch-hero.glb",
  fallbackPath: "/images/loyohenoch-hero.webp",
  enabled: true,
  mobileMode: "simplified",
  reducedMotion: true,
};
```

This is application configuration, not CMS-managed content.

## 10.4 Design tokens

Centralise:

- Colours.
- Typography.
- Spacing.
- Breakpoints.
- Borders.
- Radii.
- Shadows.
- Motion settings.

Use design tokens consistently.

## 10.5 Content configuration

Use the CMS for:

- Profile details.
- Projects.
- Services.
- Experience.
- Credentials.
- Articles.
- Testimonials.
- Navigation.
- SEO metadata.
- Contact settings.

Do not hardcode content that the owner is expected to manage regularly.

---

# 11. FEATURE BEHAVIOUR

## 11.1 Public website

The public website must:

- Render quickly.
- Be responsive.
- Be accessible.
- Present real content.
- Support SEO.
- Work without WebGL.
- Provide reliable navigation.
- Have consistent interaction behaviour.

The homepage must communicate the professional identity immediately.

## 11.2 Project portfolio

Projects must support:

- Publication status.
- Featured status.
- Categories.
- Services.
- Skills.
- Media.
- Project-specific presentation.
- Case-study relationships.

Do not force all projects into identical case-study layouts.

A branding project should have an appropriate visual presentation.

A software engineering project should explain architecture, implementation and technical decisions.

Do not invent clients, project outcomes or metrics.

Use clearly identified placeholders where information has not been supplied.

## 11.3 Case studies

A case study may include:

- Overview.
- Background.
- Problem.
- Objectives.
- Research.
- Strategy.
- UX/UI decisions.
- Architecture.
- Implementation.
- Challenges.
- Solutions.
- Outcomes.
- Lessons learned.

Sections must be configurable and ordered.

## 11.4 CMS behaviour

The CMS must support:

- Create.
- Read.
- Update.
- Delete where permitted.
- Draft.
- Review.
- Preview.
- Publish.
- Unpublish.
- Archive.
- Search.
- Filter.
- Pagination.
- Media association.
- Validation.
- Permission enforcement.

Every action must provide clear feedback.

Provide:

- Loading states.
- Empty states.
- Validation errors.
- Success messages.
- Failure messages.
- Permission-denied states.
- Confirmation for destructive operations.

## 11.5 Authentication and authorisation

Use Supabase Auth.

Implement secure session handling.

Verify identity and permissions on the server.

Define roles:

- Super Admin.
- Administrator.
- Editor.
- Viewer.

RLS must enforce the relevant data-access restrictions.

## 11.6 Contact enquiries

The contact form should support:

- Name.
- Email.
- Project type.
- Budget where appropriate.
- Timeline.
- Requirements.
- Message.
- Consent.

Validate input on the server.

Protect the endpoint against abuse.

Store legitimate enquiries securely.

Never expose private enquiries publicly.

## 11.7 3D hero feature

The 3D hero consists of:

- One custom GLB model.
- One static WebP fallback.
- React Three Fiber rendering.
- Three.js.
- Drei.
- Typed application configuration.

### Required loading behaviour

1. Initial page load displays the static fallback.
2. The model loads asynchronously.
3. The fallback remains visible while loading.
4. Successful rendering activates the 3D experience.
5. Failed loading retains the fallback.
6. WebGL unavailability retains the fallback.
7. Reduced motion uses a static or minimally animated experience.
8. Mobile devices use simplified rendering or the fallback.

### Interaction requirements

Use subtle and purposeful interactions.

Possible interactions include:

- Gentle model rotation.
- Controlled camera movement.
- Scroll-linked visual progression.
- Subtle material or lighting changes.

Do not:

- Force scrolling.
- Block browser navigation.
- Require mouse interaction.
- Use aggressive camera movement.
- Run unnecessary continuous rendering.
- Introduce multiple WebGL canvases.
- Depend on 3D to communicate essential information.

### Performance requirements

Optimise:

- Geometry.
- Textures.
- Materials.
- Draw calls.
- File size.
- Loading behaviour.
- Rendering quality.

Use appropriate compression and responsive quality settings.

Clean up GPU resources correctly.

### Explicit scope restriction

There is no 3D Studio in Phase 1.

There is no scene editor.

There is no scene-management database.

There is no dynamic scene authoring.

Do not implement these features.

## 11.8 The Lab

The Lab should contain real technical experiments and demonstrations.

Examples:

- Interactive architecture demonstrations.
- API demonstrations.
- Database visualisations.
- Automation workflow simulators.
- UI component experiments.
- Technical prototypes.

Do not present static screenshots as functional interactive demonstrations.

Clearly distinguish experimental prototypes from production applications.

## 11.9 Insights

Articles should support:

- Categories.
- Tags.
- Search.
- Publication dates.
- Reading layouts.
- SEO metadata.
- Related articles.
- Related projects.

Prioritise readability.

## 11.10 Responsive behaviour

Test:

- Desktop.
- Tablet.
- Mobile.
- Different screen sizes.
- Slow network conditions.

Do not compromise the user experience on mobile for desktop visual effects.

---

# 12. THINGS THAT WILL TRIP YOU UP

The following mistakes must be actively avoided.

## 12.1 Architectural mistakes

- Implementing the entire platform in one giant component.
- Mixing database logic into presentation components.
- Using client-side checks as security controls.
- Creating unnecessary abstractions.
- Introducing microservices without justification.
- Duplicating database access logic.
- Creating undocumented schema changes.

## 12.2 Database mistakes

- Forgetting RLS.
- Exposing draft content.
- Using service-role keys in browser code.
- Creating missing foreign keys.
- Omitting necessary indexes.
- Allowing unrestricted public updates.
- Using JSONB as a substitute for proper relational modelling.
- Deleting records without understanding dependencies.

## 12.3 Frontend mistakes

- Excessive Client Components.
- Unnecessary global state.
- Uncontrolled rerenders.
- Poor loading states.
- Inaccessible dialogs.
- Missing form validation.
- Unnecessary animation dependencies.
- Repeated generic layouts.

## 12.4 3D mistakes

- Blocking page rendering while loading the model.
- Displaying a blank canvas during loading.
- Loading unnecessarily large textures.
- Excessive polygon counts.
- Multiple WebGL contexts without justification.
- Uncontrolled animation loops.
- Failure to dispose GPU resources.
- Assuming every mobile device can handle the same scene.
- Ignoring reduced-motion preferences.
- Making the homepage dependent on WebGL.

Never introduce a 3D Studio or scene-management database.

## 12.5 Security mistakes

- Trusting client-supplied roles.
- Exposing private environment variables.
- Weak RLS policies.
- Missing server-side validation.
- Unrestricted uploads.
- Unsafe HTML rendering.
- Missing rate limiting.
- Returning sensitive database errors to visitors.

## 12.6 Development workflow mistakes

- Modifying files without inspecting them.
- Replacing working functionality unnecessarily.
- Installing packages without justification.
- Skipping tests.
- Disabling failing tests.
- Changing assertions simply to obtain a pass.
- Claiming completion without evidence.
- Committing secrets.
- Applying unreviewed production migrations.

## 12.7 Product mistakes

- Inventing professional achievements.
- Fabricating client testimonials.
- Creating fake project metrics.
- Presenting unfinished experiments as production products.
- Prioritising decorative effects over clear communication.
- Creating a generic AI-generated portfolio.

---

# 13. CHECKS TO RUN

## 13.1 Required checks

Run the available project scripts for:

- Dependency installation.
- Formatting.
- Linting.
- Type checking.
- Unit tests.
- Component tests.
- Integration tests.
- End-to-end tests.
- Accessibility checks.
- Production build.

Inspect `package.json` and use the actual available script names.

Do not invent script names.

## 13.2 Common commands

Use these only when supported by the repository:

```bash
npm install

npm run lint

npm run typecheck

npm run test

npm run build
```

Run Playwright tests using the actual configured test script.

## 13.3 Database verification

Verify:

- Migrations apply successfully.
- Constraints work.
- Foreign keys work.
- RLS is enabled.
- Public access is restricted appropriately.
- Administrative roles work.
- Draft content is protected.
- Storage policies work.
- Unauthorised requests are rejected.

## 13.4 Security verification

Test:

- Unauthenticated admin access.
- Editor privilege escalation.
- Viewer write attempts.
- Public access to private enquiries.
- Access to unpublished content.
- Invalid uploads.
- Malformed input.
- Excessive requests.

## 13.5 Accessibility verification

Check:

- Keyboard navigation.
- Focus visibility.
- Screen-reader labels.
- Contrast.
- Heading structure.
- Form errors.
- Reduced motion.
- Touch targets.
- Responsive behaviour.

## 13.6 3D verification

Test:

- Successful GLB loading.
- Loading fallback.
- Failed model loading.
- WebGL unavailable.
- Reduced motion.
- Mobile simplified rendering.
- Slow network conditions.
- Resource cleanup.
- Offscreen rendering behaviour.

## 13.7 Performance verification

Measure:

- LCP.
- INP.
- CLS.
- JavaScript bundle size.
- Image delivery.
- 3D model size.
- Model loading time.
- Rendering stability.
- Mobile performance.

Targets:

- LCP ≤ 2.5 seconds.
- INP ≤ 200 milliseconds.
- CLS ≤ 0.1.

Report actual measurements rather than claiming the targets have been achieved without testing.

## 13.8 Completion reporting

For every completed task, report:

| Field | Required details |
|---|---|
| Task | What was requested |
| Implementation | What was built |
| Files modified | Exact file paths |
| Database changes | Migrations and policies |
| Tests | Tests executed |
| Results | Actual outcomes |
| Security | Relevant checks |
| Performance | Relevant measurements |
| Outstanding issues | Known problems |
| Status | Accurate completion status |

---

# 14. WHEN IN DOUBT

Use these fallback rules.

## 14.1 Protect existing functionality

If unsure whether a change will break existing functionality:

- Inspect the dependencies.
- Write or update tests.
- Make the smallest safe change.
- Verify the affected areas.

Do not rewrite the system unnecessarily.

## 14.2 Follow approved architecture

If a new implementation decision conflicts with an approved decision:

- Preserve the approved decision.
- Explain the conflict.
- Present alternatives.
- Request approval where necessary.

## 14.3 Prefer simplicity

If two approaches achieve the same result:

Prefer the approach that is:

- Easier to maintain.
- Easier to test.
- More secure.
- More performant.
- Less dependent on external packages.
- Less complex.

Do not introduce complexity merely because a technology makes it possible.

## 14.4 Protect user data

When uncertain about permissions, access or data visibility:

- Deny access by default.
- Verify permissions server-side.
- Apply RLS.
- Avoid exposing private records.
- Request clarification where required.

## 14.5 Do not invent information

If content, requirements, metrics or technical details are missing:

- Identify what is missing.
- Use a clearly marked placeholder where appropriate.
- Ask the project owner for clarification if it affects correctness.

Never fabricate project facts.

## 14.6 Do not exceed approved scope

If a feature is not part of the approved Phase 1 scope:

- Do not implement it.
- Explain why it may be useful later.
- Record it as a future enhancement if appropriate.
- Obtain approval before expanding scope.

## 14.7 Handle unavailable tools honestly

If Google AI Studio or the current development environment cannot perform a required action:

- State the limitation.
- Explain what needs to happen locally.
- Provide exact commands or instructions.
- Do not fabricate successful execution.

## 14.8 Final decision rule

When in doubt, prioritise:

1. Security.
2. Correctness.
3. Approved architecture.
4. Maintainability.
5. Performance.
6. Accessibility.
7. Simplicity.
8. Visual quality.

---

# FINAL PROJECT DIRECTIVE

LOYOHENOCH is a serious professional portfolio and content-management platform.

Build it with the discipline expected of production software.

Do not generate generic AI templates.

Do not introduce unnecessary technologies.

Do not invent content.

Do not compromise security.

Do not bypass testing.

Do not expand approved scope without permission.

Do not build a 3D Studio, scene editor or scene-management database.

Implement one optimised interactive GLB hero, one static fallback and simple TypeScript configuration.

Keep the application maintainable, accessible, secure and performant.

**Your first action on any new development session must be to inspect the existing repository and relevant project documentation before making changes.**

**The repository, approved project decisions and this AGENTS.md file govern implementation behaviour.**

**When instructions conflict, preserve security and explicit project-owner decisions, explain the conflict and request clarification rather than making an irreversible assumption.**

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
