"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { site, type Chapter } from "@/content/site";

/** The WebGL canvas never touches the server bundle. */
const JourneyCanvas = dynamic(() => import("./JourneyCanvas"), { ssr: false });

const CHAPTERS = site.journey.chapters;
const N = CHAPTERS.length;

/* ── One chapter caption, cross-dissolved by scroll position ────────── */
function ChapterOverlay({
  chapter,
  index,
  progress,
}: {
  chapter: Chapter;
  index: number;
  progress: MotionValue<number>;
}) {
  const c = index / (N - 1); // this chapter's center in scroll space
  const w = 0.062; // full fade window (tuned for 8 chapters)
  const core = 0.026; // fully-visible window

  const input =
    index === 0
      ? [0, 0.0001, core, w]
      : index === N - 1
        ? [c - w, c - core, 0.9999, 1]
        : [c - w, c - core, c + core, c + w];
  const output =
    index === 0 ? [1, 1, 1, 0] : index === N - 1 ? [0, 1, 1, 1] : [0, 1, 1, 0];

  const opacity = useTransform(progress, input, output);
  const y = useTransform(
    progress,
    [Math.max(0, c - w), Math.min(1, c + w)],
    [34, -34]
  );

  const left = index % 2 === 0;

  return (
    <div
      className={`pointer-events-none absolute inset-0 flex items-center ${
        left ? "justify-start pl-[7%]" : "justify-end pr-[8%]"
      }`}
    >
      <motion.div
        style={{ opacity, y }}
        className={`chapter-scrim max-w-lg ${left ? "text-left" : "text-right"}`}
      >
        <p className="font-mono text-xs uppercase tracking-vast text-volt">
          [ {chapter.year} ]
        </p>
        <h3 className="mt-4 font-display uppercase tracking-tight text-5xl text-ink xl:text-6xl">
          {chapter.title}
        </h3>
        <p className="mt-6 text-lg leading-relaxed text-dim">{chapter.body}</p>
      </motion.div>
    </div>
  );
}

/* ── Thin timeline rail: 2017 → today ───────────────────────────────── */
function ProgressRail({ progress }: { progress: MotionValue<number> }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const scaleY = useSpring(progress, { stiffness: 70, damping: 22, mass: 0.4 });

  useMotionValueEvent(progress, "change", (v) => {
    const idx = Math.round(v * (N - 1));
    setActiveIdx(Math.max(0, Math.min(N - 1, idx)));
  });

  return (
    <div
      aria-hidden="true"
      className="absolute right-8 top-1/2 flex -translate-y-1/2 flex-col items-center gap-5"
    >
      <div className="relative h-[38vh] w-px bg-white/10">
        <motion.div
          className="absolute left-0 top-0 h-full w-px origin-top bg-volt"
          style={{ scaleY }}
        />
        {CHAPTERS.map((chapter, i) => (
          <span
            key={chapter.id}
            className={`absolute -left-[3px] h-[7px] w-[7px] rounded-full transition-colors duration-500 ${
              i <= activeIdx ? "glow-dot bg-volt" : "bg-white/20"
            }`}
            style={{ top: `calc(${(i / (N - 1)) * 100}% - 3px)` }}
          />
        ))}
      </div>
      <p className="min-w-[80px] text-center font-mono text-[10px] uppercase tracking-airy text-dim">
        [ {CHAPTERS[activeIdx].year} ]
      </p>
    </div>
  );
}

/* ── The tall scroll track + sticky 3D stage ────────────────────────── */
export default function CinematicJourney() {
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [loaded, setLoaded] = useState(false); // mount canvas once near
  const [active, setActive] = useState(false); // run frameloop only in view

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    progressRef.current = v;
  });

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setLoaded(true);
        setActive(entry.isIntersecting);
      },
      { rootMargin: "700px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={trackRef} className="relative" style={{ height: `${N * 110}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        {loaded && (
          <div className="absolute inset-0" aria-hidden="true">
            <JourneyCanvas progressRef={progressRef} active={active} />
          </div>
        )}

        {/* Edge vignette keeps captions readable over the 3D world */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 92% 72% at 50% 50%, transparent 52%, rgba(5, 6, 7,0.8))",
          }}
        />

        {CHAPTERS.map((chapter, i) => (
          <ChapterOverlay
            key={chapter.id}
            chapter={chapter}
            index={i}
            progress={scrollYProgress}
          />
        ))}

        <ProgressRail progress={scrollYProgress} />
      </div>
    </div>
  );
}
