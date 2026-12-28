# LOYOHENOCH Design System Reference (SPEC-001)

## 1. Centralized Design Tokens

All tokens live in `lib/design-tokens.ts` and `app/globals.css`.

### Approved Brand Palette
| Token | CSS Variable | Hex | Usage |
|---|---|---|---|
| Primary (Purple) | `--brand-primary` | `#5F39FF` | Primary CTAs, active nav states, brand marks |
| Secondary (Mint) | `--brand-secondary` | `#20D9A1` | Secondary actions, highlights, positive accents |
| Off-White | `--brand-off-white` | `#F7F5F2` | Public light surfaces & CMS content area |
| Off-Black | `--brand-off-black` | `#1A1A1A` | Hero, footer, CMS sidebar, primary text |
| Slate | `--brand-slate` | `#657892` | Secondary surfaces, muted borders |
| Mist | `--brand-mist` | `#C3E8D6` | Soft accent surfaces |

> **Accessibility note:** For normal body text on `#F7F5F2`, `--color-text-secondary` uses `#4A596E` (contrast > 4.5:1 for WCAG 2.2 AA) while preserving `#657892` as `brandColors.slate`.

### Typography
- **Headings & Display:** `Inter` (`--font-inter`)
- **Body & UI:** `Open Sans` (`--font-open-sans`)
- **Scale:** Display `48/56`, H1 `36/44`, H2 `28/36`, H3 `20/28`, Body `16/24`, Small `14/20`, Caption `12/16` (with responsive `clamp()` on Display, H1, and H2).

### Spacing, Grid, Radii & Elevation
- **Base spacing:** 8px unit (`--space-1`: 4px through `--space-12`: 128px).
- **Layout:** 12-column grid, `--layout-max-width: 1200px`.
- **Border Radii:** `sm` (`4px`), `md` (`8px`), `lg` (`12px`), `xl` (`16px`).
- **Elevation:** Levels `1`–`4` via restrained box-shadows (`--elevation-1` to `--elevation-4`).

## 2. Core Components

- **`Button`** (`components/ui/button.tsx`): `primary`, `secondary`, `link`, `outline`, `ghost`, `destructive` variants; `loading` (`aria-busy`), `disabled`, `showArrow`. Do not rely on color alone for meaning.
- **`Input` / `Textarea`** (`components/ui/input.tsx`, `components/ui/textarea.tsx`): Always provide an explicit `label` (never placeholder-only). Supports `helperText`, `error` (`aria-invalid`, `role="alert"`), and `leadingIcon`.
- **`Select`** (`components/ui/select.tsx`): Radix UI Select with `label`, keyboard navigation, and `error`/`helperText`.
- **`Checkbox`** (`components/ui/checkbox.tsx`): Radix UI Checkbox with 4px radius and associated label.
- **`Tabs`** (`components/ui/tabs.tsx`): Radix UI Tabs with keyboard arrow navigation and purple active indicator.
- **`StatusBadge`** (`components/ui/status-badge.tsx`): `success`, `warning`, `error`, `info`, `neutral` variants pairing semantic color with Lucide icons and text.
- **`ToastProvider` / `useToast`** (`components/ui/toast.tsx`): Accessible `role="status"` / `aria-live="polite"` notifications with dismiss control.

## 3. Public Layout, CMS & 3D Direction

- **Public Layout:** `SiteHeader`, `SiteFooter` (dynamic year), `Container`, `Section`, and `FeaturedProject` (props-driven, no hardcoded project data).
- **CMS Visual Foundation:** `AdminSidebar` (dark sidebar, purple active state), `DashboardMetricCard`, and `RecentEnquiriesCard`. Visual presentation does not replace server-side auth or Supabase RLS.
- **3D Art Direction:** Single-GLB config (`three/hero-config.ts`) and accessible `HeroFallback` (`three/HeroFallback.tsx`). No 3D Studio or scene editor.

## 4. Preview Route

Inspect the live design system at `/design-system` (`app/design-system/page.tsx`).
