import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
  brandColors,
  semanticColors,
  typography,
  spacing,
  layout,
  radii,
  elevations,
} from "@/lib/design-tokens";

describe("Design System Tokens (SPEC-001)", () => {
  it("defines the six approved brand colours", () => {
    expect(brandColors).toEqual({
      primary: "#5F39FF",
      secondary: "#20D9A1",
      offWhite: "#F7F5F2",
      offBlack: "#1A1A1A",
      slate: "#657892",
      mist: "#C3E8D6",
    });
  });

  it("maps semantic colour tokens to CSS variables / approved palette", () => {
    expect(semanticColors.brand.primary).toBe("#5F39FF");
    expect(semanticColors.brand.secondary).toBe("#20D9A1");
    expect(semanticColors.background.primary).toBe("#F7F5F2");
    expect(semanticColors.background.inverse).toBe("#1A1A1A");
    expect(semanticColors.text.primary).toBe("#1A1A1A");
    expect(semanticColors.text.inverse).toBe("#F7F5F2");
    expect(semanticColors.status.success).toBeDefined();
    expect(semanticColors.status.warning).toBeDefined();
    expect(semanticColors.status.error).toBeDefined();
    expect(semanticColors.status.info).toBeDefined();
  });

  it("defines Inter and Open Sans typography scale", () => {
    expect(typography.fonts.heading).toContain("Inter");
    expect(typography.fonts.body).toContain("Open Sans");

    expect(typography.scale.display).toEqual({ size: "48px", lineHeight: "56px" });
    expect(typography.scale.h1).toEqual({ size: "36px", lineHeight: "44px" });
    expect(typography.scale.h2).toEqual({ size: "28px", lineHeight: "36px" });
    expect(typography.scale.h3).toEqual({ size: "20px", lineHeight: "28px" });
    expect(typography.scale.body).toEqual({ size: "16px", lineHeight: "24px" });
    expect(typography.scale.small).toEqual({ size: "14px", lineHeight: "20px" });
    expect(typography.scale.caption).toEqual({ size: "12px", lineHeight: "16px" });
  });

  it("defines 8px base spacing scale and 12-col / 1200px layout", () => {
    expect(spacing["1"]).toBe("4px");
    expect(spacing["2"]).toBe("8px");
    expect(spacing["4"]).toBe("16px");
    expect(spacing["6"]).toBe("32px");
    expect(spacing["8"]).toBe("48px");
    expect(spacing["12"]).toBe("128px");

    expect(layout.contentMaxWidth).toBe("1200px");
    expect(layout.gridColumns).toBe(12);
  });

  it("defines 4px–16px border radii and 4 elevation levels", () => {
    expect(radii).toEqual({
      sm: "4px",
      md: "8px",
      lg: "12px",
      xl: "16px",
    });

    expect(Object.keys(elevations)).toEqual(["1", "2", "3", "4"]);
  });

  it("declares centralized CSS custom properties in app/globals.css", () => {
    const css = fs.readFileSync(
      path.resolve(process.cwd(), "app/globals.css"),
      "utf-8"
    );
    expect(css).toContain("#5F39FF");
    expect(css).toContain("#20D9A1");
    expect(css).toContain("#F7F5F2");
    expect(css).toContain("#1A1A1A");
    expect(css).toContain("#657892");
    expect(css).toContain("#C3E8D6");
    expect(css).toContain("--layout-max-width: 1200px");
  });
});
