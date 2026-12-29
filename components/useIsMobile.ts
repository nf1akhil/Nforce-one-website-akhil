"use client";

import { useEffect, useState } from "react";

/**
 * True while the viewport is at or below the given breakpoint (default: below
 * Tailwind's `lg`, i.e. phones and small tablets). Used to swap heavy,
 * desktop-tuned scroll choreography for the clean static layout on small
 * screens — the same layout reduced-motion users get.
 *
 * Starts `false` on the server and on first paint (we can't know the width
 * during SSR), then resolves on mount, so desktop stays flash-free and mobile
 * settles to the static layout immediately.
 */
export function useIsMobile(query = "(max-width: 1023px)"): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setIsMobile(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [query]);

  return isMobile;
}
