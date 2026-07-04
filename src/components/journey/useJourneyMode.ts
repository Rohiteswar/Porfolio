"use client";

import { useEffect, useState } from "react";

export type JourneyMode = "static" | "cinematic";

/**
 * Decides which journey to render.
 *  - "cinematic": desktop, fine pointer, WebGL available, motion allowed
 *  - "static":    mobile / reduced motion / no WebGL — and the SSR default,
 *                 so crawlers always index the full typographic story.
 */
export function useJourneyMode(): JourneyMode {
  const [mode, setMode] = useState<JourneyMode>("static");

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const webglOk = (() => {
      try {
        const canvas = document.createElement("canvas");
        return Boolean(
          canvas.getContext("webgl2") ?? canvas.getContext("webgl")
        );
      } catch {
        return false;
      }
    })();

    const decide = () =>
      setMode(desktop.matches && !reduced.matches && webglOk ? "cinematic" : "static");

    decide();
    desktop.addEventListener("change", decide);
    reduced.addEventListener("change", decide);
    return () => {
      desktop.removeEventListener("change", decide);
      reduced.removeEventListener("change", decide);
    };
  }, []);

  return mode;
}
