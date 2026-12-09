import { Github, Mail } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-coal/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-10 text-center sm:px-8">
        <a href="#home" className="font-display text-lg font-bold tracking-tight text-white">
          elias<span className="text-accent">.</span>akpa
        </a>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-mist transition hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Elias Akpa on GitHub (opens in a new tab)"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-slate-300 transition hover:border-accent hover:text-white"
          >
            <Github className="h-5 w-5" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${SITE.email}`}
            aria-label={`Email Elias Akpa at ${SITE.email}`}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-slate-300 transition hover:border-accent hover:text-white"
          >
            <Mail className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>

        <p className="max-w-md text-xs leading-relaxed text-slate-500">
          © {new Date().getFullYear()} Elias Akpa · {SITE.location} · Built with
          Next.js, TypeScript, Tailwind CSS and Framer Motion.
        </p>
        <p className="font-mono text-[11px] text-slate-600">
          {"$ exit 0"} — thanks for stopping by.
        </p>
      </div>
    </footer>
  );
}
