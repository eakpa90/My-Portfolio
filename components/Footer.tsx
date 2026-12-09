import { Github, Mail } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-line/70">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 px-5 py-10 sm:px-8">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <li key={`${link.label}-${link.href}`}>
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
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-slate-300 transition hover:border-slate-500 hover:text-white"
          >
            <Github className="h-5 w-5" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${SITE.email}`}
            aria-label={`Email Elias Akpa at ${SITE.email}`}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-slate-300 transition hover:border-slate-500 hover:text-white"
          >
            <Mail className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>

        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} Elias Akpa · {SITE.location}
        </p>
      </div>
    </footer>
  );
}
