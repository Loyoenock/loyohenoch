"use client";

import * as React from "react";

/**
 * Renders the current copyright year without calling `new Date()` during
 * Next.js 16 cacheComponents server prerendering.
 */
export function CopyrightYear({
  fallbackYear = 2026,
}: {
  fallbackYear?: number;
}) {
  const [year, setYear] = React.useState<number>(fallbackYear);

  React.useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <span suppressHydrationWarning>{year}</span>;
}
