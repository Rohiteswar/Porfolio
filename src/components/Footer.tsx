import { site } from "@/content/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/5 px-5 py-12 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 sm:flex-row">
        <p className="font-display text-xl text-ink">
          {site.name}
        </p>

        <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-6">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="link-sweep text-xs uppercase tracking-airy text-faint transition-colors duration-300 hover:text-dim"
            >
              {item.label}
            </a>
          ))}
          <a
            href={site.contact.github}
            target="_blank"
            rel="noopener"
            className="link-sweep text-xs uppercase tracking-airy text-faint transition-colors duration-300 hover:text-dim"
          >
            GitHub
          </a>
          <a
            href={site.resumeUrl}
            target="_blank"
            rel="noopener"
            className="link-sweep text-xs uppercase tracking-airy text-volt"
          >
            Résumé
          </a>
        </nav>

        <p className="text-xs text-faint">© {year}</p>
      </div>
    </footer>
  );
}
