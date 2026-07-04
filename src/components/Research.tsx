import { site } from "@/content/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Research() {
  const r = site.research;
  return (
    <section id="research" className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <Reveal>
        <SectionHeading number="04" title={r.heading} />
      </Reveal>

      <Reveal>
        <article className="group relative overflow-hidden rounded-lg border border-white/10 bg-panel p-8 transition-colors duration-500 hover:border-volt/30 sm:p-12">
          {/* corner glow on hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-volt/5 blur-3xl transition-opacity duration-700 group-hover:bg-volt/10"
          />
          <p className="mb-4 inline-block rounded-sm border border-volt/30 px-3 py-1 font-mono text-[11px] uppercase tracking-airy text-volt">
            {r.label}
          </p>
          <h3 className="max-w-3xl font-display uppercase tracking-tight text-3xl text-ink sm:text-4xl">
            “{r.paperTitle}”
          </h3>
          <p className="mt-6 max-w-3xl leading-relaxed text-dim">{r.summary}</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {r.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-sm border border-white/10 px-3 py-1 font-mono text-[11px] text-faint"
              >
                {tag}
              </li>
            ))}
          </ul>
          <a
            href={r.url}
            target="_blank"
            rel="noopener"
            className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-volt transition-colors duration-300 hover:text-ink"
          >
            {r.linkLabel}
            <svg
              aria-hidden="true"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17L17 7M17 7H8M17 7v9" />
            </svg>
          </a>
        </article>
      </Reveal>
    </section>
  );
}
