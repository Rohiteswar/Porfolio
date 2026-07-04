"use client";

import { site } from "@/content/site";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";
import CinematicJourney from "./CinematicJourney";
import StaticJourney from "./StaticJourney";
import { useJourneyMode } from "./useJourneyMode";

/**
 * The signature feature. One component, two renditions:
 *
 *  - SSR + mobile + reduced-motion → StaticJourney (typographic timeline).
 *    This is what crawlers index: all seven chapters, full text, in the DOM.
 *  - Desktop with WebGL + motion  → CinematicJourney (scroll-driven 3D
 *    fly-through). Upgraded on the client after hydration.
 */
export default function Journey() {
  const mode = useJourneyMode();

  return (
    <section id="journey" aria-label="The Journey — a life story in seven chapters">
      <div className="mx-auto max-w-6xl px-5 pt-24 sm:px-8">
        <Reveal>
          <SectionHeading
            number="01"
            title={site.journey.heading}
            subtitle={site.journey.subheading}
          />
        </Reveal>
      </div>

      {mode === "cinematic" ? <CinematicJourney /> : <StaticJourney />}
    </section>
  );
}
