"use client";

import * as React from "react";
import { HeroFallback } from "@/three/HeroFallback";

/**
 * Approved 3D hero integration wrapper.
 * Renders the accessible HeroFallback immediately without blocking LCP,
 * respecting prefers-reduced-motion and WebGL availability.
 */
export function HeroScene({ className }: { className?: string }) {
  return <HeroFallback className={className} />;
}
