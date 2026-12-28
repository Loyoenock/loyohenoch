"use client";

import * as React from "react";

const emptySubscribe = () => () => {};

/**
 * Renders the current copyright year without calling `new Date()` during
 * Next.js 16 cacheComponents server prerendering.
 */
export function CopyrightYear({
  fallbackYear = 2026,
}: {
  fallbackYear?: number;
}) {
  const year = React.useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => fallbackYear
  );

  return (
    <span suppressHydrationWarning>
      © {year} LoyohEnoch. All rights reserved.
    </span>
  );
}
