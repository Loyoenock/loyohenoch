import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Geometric LOYOHENOCH brand mark combining primary purple and secondary mint.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("h-7 w-7 shrink-0", className)}
    >
      <path
        d="M6 5H13V20H24V27H6V5Z"
        fill="#5F39FF"
      />
      <path
        d="M16 5H26V17H19V11H16V5Z"
        fill="#20D9A1"
      />
      <rect x="19" y="19" width="7" height="8" fill="#20D9A1" />
    </svg>
  );
}
