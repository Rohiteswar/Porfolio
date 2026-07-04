"use client";

import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/content/site";

/**
 * The minimal journey: same seven chapters, told through typography and
 * light fades. Served to mobile, reduced-motion users, non-WebGL browsers —
 * and to crawlers, since this is the SSR default.
 */
export default function StaticJourney() {
  const reduced = useReducedMotion();

  return (
    <div className="mx-auto max-w-3xl px-5 sm:px-8">
      <ol className="relative border-l border-white/10">
        {site.journey.chapters.map((chapter, i) => {
          const inner = (
            <div className="pb-16 pl-8 sm:pl-12">
              <span
                aria-hidden="true"
                className="glow-dot absolute -left-[5px] mt-2 block h-2.5 w-2.5 rounded-full bg-volt"
              />
              <p className="font-mono text-xs uppercase tracking-vast text-volt">
                [ {chapter.year} ]
              </p>
              <h3 className="mt-3 font-display uppercase tracking-tight text-3xl text-ink sm:text-4xl">
                {chapter.title}
              </h3>
              <p className="mt-4 leading-relaxed text-dim">{chapter.body}</p>
            </div>
          );

          return (
            <li key={chapter.id} className="relative">
              {reduced ? (
                inner
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.7,
                    delay: Math.min(i * 0.04, 0.2),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {inner}
                </motion.div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
