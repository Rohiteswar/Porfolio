import { site } from "@/content/site";
import Reveal from "./Reveal";
import ResumeButton from "./ResumeButton";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <Reveal>
        <SectionHeading number="05" title={site.contactSection.heading} />
      </Reveal>

      <Reveal>
        <p className="max-w-2xl text-lg leading-relaxed text-dim">
          {site.contactSection.lede}
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <p className="mt-8 flex items-center gap-3 font-mono text-[11px] uppercase tracking-airy text-faint">
          <span
            aria-hidden="true"
            className="glow-dot inline-block h-1.5 w-1.5 rounded-full bg-volt"
          />
          {site.location}
        </p>
        <div className="mt-10 flex flex-col gap-6">
          <a
            href={`mailto:${site.contact.email}`}
            className="group w-fit font-display text-3xl text-ink transition-colors duration-300 hover:text-volt sm:text-5xl"
          >
            {site.contact.email}
            <span className="mt-2 block h-px w-full origin-left scale-x-0 bg-volt transition-transform duration-500 ease-drift group-hover:scale-x-100" />
          </a>
          <a
            href={site.contact.linkedin}
            target="_blank"
            rel="noopener"
            className="link-sweep w-fit text-dim transition-colors duration-300 hover:text-ink"
          >
            {site.contact.linkedinLabel}
          </a>
          <a
            href={site.contact.github}
            target="_blank"
            rel="noopener"
            className="link-sweep w-fit text-dim transition-colors duration-300 hover:text-ink"
          >
            {site.contact.githubLabel}
          </a>
        </div>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="mt-14">
          <ResumeButton />
        </div>
      </Reveal>
    </section>
  );
}
