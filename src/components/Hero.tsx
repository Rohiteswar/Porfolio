"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { site } from "@/content/site";
import ResumeButton from "./ResumeButton";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reduced = useReducedMotion();
  const spotRef = useRef<HTMLDivElement>(null);

  /** macOS-chip cursor companion (hover on the name) */
  const [tagVisible, setTagVisible] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const chipX = useSpring(mx, { stiffness: 320, damping: 26, mass: 0.5 });
  const chipY = useSpring(my, { stiffness: 320, damping: 26, mass: 0.5 });

  const fade = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 1.1, delay, ease },
        };

  /** Cursor spotlight + chip tracking — writes to nodes, zero re-renders. */
  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced) return;
    if (spotRef.current) {
      spotRef.current.style.background = `radial-gradient(620px circle at ${e.clientX}px ${e.clientY}px, rgba(200,241,105,0.06), transparent 65%)`;
    }
    mx.set(e.clientX + 20);
    my.set(e.clientY - 16);
  };

  return (
    <section
      id="top"
      onMouseMove={onMove}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 text-center"
    >
      {/* Fine architectural grid, faded toward the edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(231,234,228,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(231,234,228,0.05) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 75% 60% at 50% 45%, black 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 60% at 50% 45%, black 30%, transparent 75%)",
        }}
      />

      {/* Quiet ambient atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 45% at 50% 36%, rgba(111,224,216,0.07), transparent 65%), radial-gradient(ellipse 45% 30% at 50% 64%, rgba(200,241,105,0.05), transparent 70%)",
        }}
      />

      {/* Cursor spotlight layer */}
      <div ref={spotRef} aria-hidden="true" className="pointer-events-none absolute inset-0" />

      {/* macOS-style chip that rides with the cursor over the name */}
      {!reduced && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-[70] flex items-center gap-2.5 rounded-[10px] bg-white px-3.5 py-2 shadow-[0_14px_44px_rgba(0,0,0,0.5)]"
          style={{ x: chipX, y: chipY }}
          initial={false}
          animate={{
            opacity: tagVisible ? 1 : 0,
            scale: tagVisible ? 1 : 0.8,
          }}
          transition={{ duration: 0.18, ease: "easeOut" }}
        >
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
            <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
            <span className="h-2 w-2 rounded-full bg-[#28c840]" />
          </span>
          <span className="whitespace-nowrap font-mono text-[11px] font-medium text-[#1c1e1a]">
            {site.hero.cursorTag}
          </span>
        </motion.div>
      )}

      {/* HUD readout */}
      <motion.p
        {...fade(0.1)}
        className="mb-6 font-mono text-[10px] tracking-airy text-faint"
      >
        [ SYS // ONLINE ]&nbsp;&nbsp;[ STATUS // OPEN TO WORK ]
      </motion.p>

      <motion.p
        {...fade(0.2)}
        className="mb-10 max-w-md font-mono text-[11px] uppercase leading-relaxed tracking-vast text-volt sm:max-w-none sm:text-xs"
      >
        {/* dot flows inline with the text, so it hugs the first word even
            when the line wraps on narrow screens */}
        <span
          className="glow-dot mr-3 inline-block h-1.5 w-1.5 -translate-y-[1px] rounded-full bg-volt align-middle"
          aria-hidden="true"
        />
        {site.hero.kicker}
      </motion.p>

      {/* The one and only h1 — corner-bracketed, half solid, half outline.
          Hovering it hides the cursor and summons the macOS chip. */}
      <motion.div
        {...fade(0.35)}
        onMouseEnter={() => setTagVisible(true)}
        onMouseLeave={() => setTagVisible(false)}
        className={`relative px-6 py-4 sm:px-10 sm:py-6 ${reduced ? "" : "cursor-none"}`}
      >
        {/* HUD corner brackets */}
        <span aria-hidden="true" className="absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-volt/60" />
        <span aria-hidden="true" className="absolute right-0 top-0 h-5 w-5 border-r-2 border-t-2 border-volt/60" />
        <span aria-hidden="true" className="absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-volt/60" />
        <span aria-hidden="true" className="absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-volt/60" />

        <h1 className="text-glow font-display text-[clamp(2.9rem,8.4vw,7.6rem)] font-medium uppercase leading-[0.94] tracking-tight text-ink">
          {site.shortName}
          <br />
          <span className="text-outline">Velagapudi</span>
        </h1>

      </motion.div>

      {/* Mobile: location as a quiet HUD line under the name — no chrome */}
      <motion.p
        {...fade(0.45)}
        className="mt-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-airy text-faint md:hidden"
      >
        <span className="glow-dot h-1 w-1 rounded-full bg-volt" aria-hidden="true" />
        {site.location}
      </motion.p>

      <motion.p
        {...fade(0.5)}
        className="mt-10 max-w-2xl text-balance text-base leading-relaxed text-dim sm:text-lg"
      >
        {site.hero.tagline}
      </motion.p>

      <motion.div
        {...fade(0.65)}
        className="mt-11 flex flex-col items-center gap-5 sm:flex-row"
      >
        <ResumeButton />
        <span className="clip-corners border border-white/10 bg-panel/60 px-4 py-2.5 font-mono text-[10px] uppercase tracking-wide text-faint">
          {site.hero.availability}
        </span>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#journey"
        {...fade(0.9)}
        className="group absolute bottom-8 flex flex-col items-center gap-3 font-mono text-[10px] uppercase tracking-airy text-faint transition-colors duration-300 hover:text-volt"
      >
        {site.hero.scrollPrompt}
        <span
          aria-hidden="true"
          className="relative block h-10 w-px overflow-hidden bg-white/10"
        >
          <motion.span
            className="absolute left-0 top-0 h-4 w-px bg-volt"
            animate={reduced ? undefined : { y: [-16, 40] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}
