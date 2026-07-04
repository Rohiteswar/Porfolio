"use client";

import { Canvas } from "@react-three/fiber";
import type { MutableRefObject } from "react";
import Scene from "./Scene";

/**
 * Loaded with `dynamic(..., { ssr: false })` and only after the journey
 * approaches the viewport — never in the critical path, never on mobile.
 */
export default function JourneyCanvas({
  progressRef,
  active,
}: {
  progressRef: MutableRefObject<number>;
  active: boolean;
}) {
  return (
    <Canvas
      camera={{ fov: 60, near: 0.1, far: 80, position: [0, 0, 8] }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={active ? "always" : "never"}
      style={{ background: "transparent" }}
    >
      <Scene progressRef={progressRef} />
    </Canvas>
  );
}
