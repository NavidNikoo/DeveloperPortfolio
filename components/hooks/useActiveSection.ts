"use client";

import { useEffect, useState } from "react";

/**
 * Tracks which section id is currently the most visible in the viewport.
 *
 * Uses IntersectionObserver to maintain a map of intersection ratios, then
 * picks the highest ratio. Falls back to the first id until the observer
 * fires. The observer rootMargin biases activation slightly above center
 * so the nav indicator changes when a section's heading reaches the upper
 * third of the viewport — feels more natural than waiting for the middle.
 */
export function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState<string>(ids[0] ?? "");

  useEffect(() => {
    if (typeof window === "undefined" || ids.length === 0) return;

    const ratios = new Map<string, number>(ids.map((id) => [id, 0]));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.intersectionRatio);
        }
        let bestId = ids[0];
        let bestRatio = -1;
        for (const [id, ratio] of ratios) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestRatio > 0) setActive(bestId);
      },
      {
        // Activation band: top third → just past middle of viewport.
        rootMargin: "-30% 0px -45% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}
