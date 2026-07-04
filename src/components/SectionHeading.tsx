/**
 * HUD-style heading: bracketed mono index, hairline rule, ghost numeral,
 * and an uppercase Space Grotesk headline.
 */
export default function SectionHeading({
  number,
  title,
  subtitle,
}: {
  number: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="relative mb-16">
      {/* Ghost numeral */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -left-2 select-none font-display text-[8rem] font-medium leading-none text-white/[0.035] sm:-top-16 sm:text-[11rem]"
      >
        {number}
      </span>

      <div className="relative">
        <div className="mb-7 flex items-center gap-4">
          <span aria-hidden="true" className="h-px w-10 bg-volt/70" />
          <span className="font-mono text-[11px] tracking-vast text-volt">
            [ {number} ]
          </span>
          <div className="rule flex-1" aria-hidden="true" />
        </div>
        <h2 className="font-display text-4xl font-medium uppercase tracking-tight text-ink sm:text-5xl">
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-5 max-w-xl text-base leading-relaxed text-dim">{subtitle}</p>
        ) : null}
      </div>
    </div>
  );
}
