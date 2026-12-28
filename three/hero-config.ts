/**
 * Approved single-GLB 3D hero configuration (SPEC-001 Section 12 & AGENTS.md 10.3).
 * No 3D Studio, scene editor, or database-driven scene management.
 */
export const heroConfig = {
  modelPath: "/assets/loyohenoch-hero.glb",
  fallbackImagePath: "/Design System.png",
  camera: {
    fov: 38,
    position: [0, 0.8, 5.2] as const,
  },
  motion: {
    idleRotationSpeed: 0.12,
    respectReducedMotion: true,
  },
} as const;
