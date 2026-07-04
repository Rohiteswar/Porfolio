import { site } from "@/content/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="transition-transform duration-300 ease-drift group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
    >
      <path d="M7 17L17 7M17 7H8M17 7v9" />
    </svg>
  );
}

export default function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <Reveal>
        <SectionHeading
          number="03"
          title={site.work.heading}
          subtitle={site.work.subheading}
        />
      </Reveal>

      <div role="list" className="divide-y divide-white/5 border-y border-white/5">
        {site.work.projects.map((project, i) => (
          <Reveal key={project.title} delay={i * 0.05}>
            <article
              role="listitem"
              className="group grid gap-4 py-10 transition-colors duration-500 ease-drift sm:grid-cols-[80px_1fr] sm:gap-8 lg:grid-cols-[100px_1fr_minmax(200px,260px)]"
            >
              <span
                aria-hidden="true"
                className="font-mono text-2xl text-faint transition-colors duration-500 group-hover:text-volt sm:text-3xl"
              >
                {project.index}
              </span>
              <div>
                <h3 className="font-display text-2xl font-medium uppercase tracking-tight text-ink transition-colors duration-500 group-hover:text-volt sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-dim">
                  {project.description}
                </p>
                {project.links.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {project.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener"
                        className="clip-corners group/link inline-flex items-center gap-2 border border-volt/40 bg-volt/5 px-4 py-2 font-mono text-[11px] uppercase tracking-widest text-volt transition-all duration-300 ease-drift hover:border-volt hover:bg-volt/15"
                      >
                        {link.label}
                        <ArrowIcon />
                      </a>
                    ))}
                  </div>
                )}
              </div>
              <ul className="flex flex-wrap content-start gap-2 lg:justify-end">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="h-fit rounded-sm border border-white/10 px-2.5 py-1 font-mono text-[11px] text-faint transition-colors duration-300 group-hover:border-volt/25 group-hover:text-dim"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
