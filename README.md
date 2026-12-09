# Elias Akpa — Portfolio

Personal portfolio website for **Elias Akpa**, Software Engineer | Python & Go
Developer | Full-Stack Developer, based in Makurdi, Nigeria.

Built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion and
Lucide icons. Every project, skill and credential on the site is drawn from the
public repositories at [github.com/eakpa90](https://github.com/eakpa90) or from
stated experience — no fabricated projects, metrics, testimonials or demo links.

## Sections

- **Hero** — intro, availability indicator, and a code card cycling real
  snippets from CampusFlow (Python) and the Sudoku solver (Go)
- **About** — background from accountancy into software engineering
- **Skills** — Programming (Python, Go, JavaScript) · Frontend (HTML5, CSS3,
  JavaScript) · Tools (Git, GitHub, VS Code, Command Line)
- **Projects** — CampusFlow Helpdesk CLI, ATM Design simulation, Sudoku Solver
  (Go), Go Reload text processor, Quart Checker (Go), Terminal Calculator
- **Experience & Education** — Software Engineering Fellow at Learn2Earn
  (Feb 2026 – Present); previous accountancy background; HND Accountancy,
  Benue State Polytechnic
- **Contact** — email, GitHub, and a validated form that opens the visitor's
  mail client addressed to eliasakpa90@gmail.com

## Run it

Requires Node.js 18.18+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm run start
```

## Structure

```
app/          App Router pages, layout, metadata (SEO/Open Graph), globals
components/   Nav, Hero, About, Skills, Projects, Experience, Contact, Footer
lib/data.ts   Single source of truth: profile, skills, projects, links
public/       Elias-Akpa-CV.pdf (downloadable CV)
```

## Notes

- The downloadable CV (`public/Elias-Akpa-CV.pdf`) is generated from the same
  verified details used on the site.
- Set `NEXT_PUBLIC_SITE_URL` when a production domain is available so Open
  Graph URLs resolve against it; until then they fall back to the GitHub
  profile URL.
