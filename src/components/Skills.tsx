import { site } from "@/content/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <Reveal>
        <SectionHeading
          number="02"
          title={site.skills.heading}
          subtitle={site.skills.subheading}
        />
      </Reveal>

      <div className="grid gap-px overflow-hidden rounded-lg border border-white/5 bg-white/5 sm:grid-cols-2 lg:grid-cols-3">
        {site.skills.groups.map((group, i) => (
          <Reveal
            key={group.label}
            delay={i * 0.06}
            className={`bg-panel p-7 sm:p-8 ${i === 3 ? "lg:col-span-2" : ""}`}
          >
            <h3 className="mb-5 font-mono text-[11px] uppercase tracking-vast text-volt">
              {group.label}
            </h3>
            <ul className="flex flex-wrap gap-2.5">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-sm border border-white/10 bg-void/60 px-3 py-1.5 text-sm text-dim transition-colors duration-300 hover:border-volt/40 hover:text-ink"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
