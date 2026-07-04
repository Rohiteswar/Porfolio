import { site } from "@/content/site";

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-void/70 backdrop-blur-md">
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          aria-label={`${site.name} — back to top`}
          className="font-mono text-base font-semibold tracking-widest text-ink transition-colors duration-300 hover:text-volt"
        >
          {site.monogram}
          <span className="animate-pulse-slow text-volt">_</span>
        </a>

        {/* Absolutely centered — immune to logo/button width differences */}
        <nav
          aria-label="Primary"
          className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-7 md:flex"
        >
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="link-sweep font-mono text-[11px] uppercase tracking-widest text-dim transition-colors duration-300 hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* GitHub — logo + name, HUD cut-corner style */}
        <a
          href={site.contact.github}
          target="_blank"
          rel="noopener"
          className="clip-corners group inline-flex items-center gap-2.5 border border-volt/40 bg-volt/5 px-5 py-3 font-mono text-xs font-medium uppercase tracking-widest text-volt transition-all duration-300 ease-drift hover:border-volt hover:bg-volt/15"
        >
          <svg
            aria-hidden="true"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="transition-transform duration-300 ease-drift group-hover:scale-110"
          >
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
          </svg>
          GitHub
        </a>
      </div>
    </header>
  );
}
