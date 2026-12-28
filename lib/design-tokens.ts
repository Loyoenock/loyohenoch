/**
 * LOYOHENOCH Design System Tokens (SPEC-001)
 * Single source of truth for brand palette, semantic tokens, typography,
 * spacing, layout, border radii, and elevation levels.
 */

export const brandColors = {
  primary: "#5F39FF",
  secondary: "#20D9A1",
  offWhite: "#F7F5F2",
  offBlack: "#1A1A1A",
  slate: "#657892",
  mist: "#C3E8D6",
} as const;

export const semanticColors = {
  brand: {
    primary: brandColors.primary,
    secondary: brandColors.secondary,
    mist: brandColors.mist,
    slate: brandColors.slate,
  },
  background: {
    primary: brandColors.offWhite,
    secondary: "#FFFFFF",
    muted: "#EDEAE4",
    inverse: brandColors.offBlack,
  },
  text: {
    primary: brandColors.offBlack,
    /** Accessible slate derivative for WCAG 2.2 AA (>= 4.5:1) on off-white */
    secondary: "#4A596E",
    inverse: brandColors.offWhite,
    inverseMuted: "#B8C2D1",
  },
  border: {
    default: "#DCD8D0",
    strong: brandColors.offBlack,
    subtle: "#E8E4DC",
    focus: brandColors.primary,
    inverse: "#2E2E2E",
  },
  interactive: {
    primary: brandColors.primary,
    primaryHover: "#4D26F0",
    primaryText: "#FFFFFF",
    secondary: brandColors.secondary,
    secondaryHover: "#18BE8C",
    secondaryText: brandColors.offBlack,
  },
  status: {
    success: "#0F7A5A",
    successBg: "#E3F6EE",
    warning: "#9A5B00",
    warningBg: "#FEF3C7",
    error: "#B91C1C",
    errorBg: "#FEE2E2",
    info: brandColors.primary,
    infoBg: "#EFEAFF",
    neutral: "#4A596E",
    neutralBg: "#E8ECEF",
  },
} as const;

export const typography = {
  fonts: {
    heading: "var(--font-inter), 'Inter', system-ui, sans-serif",
    body: "var(--font-open-sans), 'Open Sans', system-ui, sans-serif",
  },
  scale: {
    display: { size: "48px", lineHeight: "56px" },
    h1: { size: "36px", lineHeight: "44px" },
    h2: { size: "28px", lineHeight: "36px" },
    h3: { size: "20px", lineHeight: "28px" },
    body: { size: "16px", lineHeight: "24px" },
    small: { size: "14px", lineHeight: "20px" },
    caption: { size: "12px", lineHeight: "16px" },
  },
} as const;

export const spacing = {
  "1": "4px",
  "2": "8px",
  "3": "12px",
  "4": "16px",
  "5": "24px",
  "6": "32px",
  "7": "40px",
  "8": "48px",
  "9": "64px",
  "10": "80px",
  "11": "96px",
  "12": "128px",
} as const;

export const layout = {
  contentMaxWidth: "1200px",
  gridColumns: 12,
  gutterDesktop: "24px",
  gutterMobile: "16px",
} as const;

export const radii = {
  sm: "4px",
  md: "8px",
  lg: "12px",
  xl: "16px",
} as const;

export const elevations = {
  "1": "0 1px 2px 0 rgba(26, 26, 26, 0.05)",
  "2": "0 4px 12px -2px rgba(26, 26, 26, 0.08)",
  "3": "0 10px 24px -4px rgba(26, 26, 26, 0.12)",
  "4": "0 20px 40px -8px rgba(26, 26, 26, 0.18)",
} as const;
