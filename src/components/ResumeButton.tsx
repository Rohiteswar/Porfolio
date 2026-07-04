import { site } from "@/content/site";

/**
 * The single résumé access point, repeated in header / hero / contact / footer.
 * Always the external link, always a new tab, never inline content.
 */
export default function ResumeButton({
  variant = "solid",
  className = "",
}: {
  variant?: "solid" | "ghost";
  className?: string;
}) {
  const base =
    "clip-corners group inline-flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-widest transition-all duration-300 ease-drift";
  const styles =
    variant === "solid"
      ? "bg-volt px-6 py-3.5 text-void hover:shadow-[0_0_36px_rgba(200,241,105,0.4)] hover:brightness-110"
      : "border border-volt/40 bg-volt/5 px-5 py-3 text-volt hover:border-volt hover:bg-volt/15";

  return (
    <a
      href={site.resumeUrl}
      target="_blank"
      rel="noopener"
      className={`${base} ${styles} ${className}`}
    >
      Download Resume
      <svg
        aria-hidden="true"
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-transform duration-300 ease-drift group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      >
        <path d="M7 17L17 7M17 7H8M17 7v9" />
      </svg>
    </a>
  );
}
