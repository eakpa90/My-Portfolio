"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Github, Mail, MapPin } from "lucide-react";
import { SITE } from "@/lib/data";

const SNIPPETS = {
  python: {
    file: "campusflow-next — models.py",
    lines: [
      "def calculate_priority(urgency, affected_users):",
      '    clean = urgency.strip().casefold()',
      "",
      '    if clean == "high" or affected_users > 50:',
      '        return "critical"',
      '    elif clean == "medium" or affected_users > 10:',
      '        return "high"',
      "    return default_priority(...)",
    ],
    footer: "↓ from CampusFlow Helpdesk CLI · Python",
  },
  go: {
    file: "sudok — main.go",
    lines: [
      "func (s *Sudoku) Solve() bool {",
      "    row, col, found := s.FindEmpty()",
      "    if !found { return true }",
      "",
      "    for num := 1; num <= 9; num++ {",
      "        if s.IsSafe(row, col, num) {",
      "            s[row][col] = num",
      "            if s.Solve() { return true }",
      "        }",
      "    }",
      "}",
    ],
    footer: "↓ backtracking solver · Go",
  },
} as const;

type Lang = keyof typeof SNIPPETS;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Hero() {
  const [lang, setLang] = useState<Lang>("python");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => {
      setLang((cur) => (cur === "python" ? "go" : "python"));
    }, 6000);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  const snippet = SNIPPETS[lang];

  return (
    <section id="home" className="relative overflow-hidden pt-16">
      {/* Ambient background */}
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <div
        className="drift absolute -top-32 right-[-10%] h-96 w-96 rounded-full bg-accent/15 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-[-12%] h-80 w-80 rounded-full bg-accent2/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pb-28 lg:pt-24 [&>*]:min-w-0">
        <motion.div variants={container} initial="hidden" animate="show" className="min-w-0">
          <motion.p variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Available for software engineering opportunities
            </span>
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]"
          >
            Building Digital Solutions{" "}
            <span className="bg-gradient-to-r from-accent to-accent2 bg-clip-text text-transparent">
              Through Code.
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-lg leading-relaxed text-mist"
          >
            I&apos;m <strong className="font-semibold text-slate-100">Elias Akpa</strong>,
            a software developer passionate about building reliable applications,
            solving practical problems, and transforming ideas into functional
            software.
          </motion.p>

          <motion.p
            variants={item}
            className="mt-4 inline-flex items-center gap-1.5 text-sm text-slate-500"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            {SITE.location} · Python &amp; Go · Full-Stack Development
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition hover:bg-accent2 focus-visible:bg-accent2"
            >
              View My Projects
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-slate-500 hover:bg-white/[0.08]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Let&apos;s Connect
            </a>
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Elias Akpa on GitHub (opens in a new tab)"
              className="inline-flex items-center gap-2 rounded-xl px-3 py-3.5 text-sm font-medium text-fog transition hover:text-white"
            >
              <Github className="h-5 w-5" aria-hidden="true" />
              <span className="font-mono">{SITE.githubHandle}</span>
            </a>
          </motion.div>

          <motion.dl
            variants={item}
            className="mt-12 grid max-w-lg grid-cols-3 divide-x divide-line border-y border-line py-5"
          >
            {[
              { value: "23", label: "Public GitHub repos" },
              { value: "Python · Go", label: "Primary languages" },
              { value: "L2E Fellow", label: "Learn2Earn, ’26" },
            ].map((stat) => (
              <div key={stat.label} className="min-w-0 px-3 first:pl-0 sm:px-4">
                <dt className="mt-1 text-[10px] uppercase tracking-wider text-slate-500 sm:text-[11px]">
                  {stat.label}
                </dt>
                <dd className="break-words font-display text-sm font-semibold text-white sm:text-lg">
                  {stat.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Developer-inspired visual: an editor card cycling real project code */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-w-0"
        >
          <div
            className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-accent/20 via-transparent to-accent2/20 blur-xl"
            aria-hidden="true"
          />
          <div className="relative overflow-hidden rounded-2xl border border-line bg-coal/95 shadow-2xl shadow-black/50">
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              </div>
              <div
                role="tablist"
                aria-label="Code language"
                className="flex rounded-lg border border-line bg-panel p-1"
              >
                {(Object.keys(SNIPPETS) as Lang[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={lang === key}
                    onClick={() => setLang(key)}
                    className={`rounded-md px-3 py-1 font-mono text-xs transition ${
                      lang === key
                        ? "bg-accent/20 text-white"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {key === "python" ? "Python" : "Go"}
                  </button>
                ))}
              </div>
            </div>

            <p className="border-b border-line/60 px-5 py-2.5 font-mono text-xs text-slate-500">
              {snippet.file}
            </p>

            <div className="min-h-[300px] px-5 py-5" aria-live="off">
              <AnimatePresence mode="wait">
                <motion.pre
                  key={lang}
                  initial={{ opacity: 0, x: reduceMotion ? 0 : 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: reduceMotion ? 0 : -10 }}
                  transition={{ duration: 0.35 }}
                  className="overflow-x-auto font-mono text-[12.5px] leading-[1.75] text-slate-300 sm:text-[13px]"
                >
                  {snippet.lines.map((line, i) => (
                    <div key={i} className="flex gap-4 whitespace-pre">
                      <span className="w-5 shrink-0 select-none text-right text-slate-600">
                        {i + 1}
                      </span>
                      <code>{line || " "}</code>
                    </div>
                  ))}
                  <div className="flex gap-4">
                    <span className="w-5" aria-hidden="true" />
                    <span className="caret text-accent" aria-hidden="true">
                      ▋
                    </span>
                  </div>
                </motion.pre>
              </AnimatePresence>
            </div>

            <p className="border-t border-line px-5 py-3 font-mono text-xs text-slate-500">
              {snippet.footer}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
