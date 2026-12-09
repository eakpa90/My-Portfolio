export const SITE = {
  name: "Elias Akpa",
  firstName: "Elias",
  title: "Software Engineer | Python & Go Developer | Full-Stack Developer",
  location: "Makurdi, Nigeria",
  email: "eliasakpa90@gmail.com",
  github: "https://github.com/eakpa90",
  githubHandle: "@eakpa90",
  // Prefixed with /My-Portfolio only in the GitHub Pages build
  // (NEXT_PUBLIC_BASE_PATH is set by the deploy workflow).
  cvPath: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/Elias-Akpa-CV.pdf`,
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

export type SkillGroup = {
  id: string;
  title: string;
  blurb: string;
  skills: { name: string; note: string }[];
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "programming",
    title: "Programming",
    blurb: "Languages I write backend and command-line software in.",
    skills: [
      { name: "Python", note: "CLI apps, simulations, structured data & tests" },
      { name: "Go (Golang)", note: "Solvers, text processing & small utilities" },
      { name: "JavaScript", note: "Interactivity for the web" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    blurb: "The web fundamentals behind interfaces like this one.",
    skills: [
      { name: "HTML5", note: "Semantic, accessible page structure" },
      { name: "CSS3", note: "Layout, responsive design & motion" },
      { name: "JavaScript", note: "DOM interaction & client-side behaviour" },
    ],
  },
  {
    id: "tools",
    title: "Development Tools",
    blurb: "How I work day to day — version control and the terminal.",
    skills: [
      { name: "Git", note: "Version control for every project" },
      { name: "GitHub", note: "23 public repositories & collaboration" },
      { name: "VS Code", note: "Primary editor" },
      { name: "Command Line", note: "Running, testing & inspecting code" },
    ],
  },
];

export type Project = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  technologies: string[];
  repo: string;
  language: "Python" | "Go";
  /** Short, real terminal / code visual rendered on the card */
  visual: { kind: "terminal" | "code"; file: string; lines: string[] };
};

export const PROJECTS: Project[] = [
  {
    id: "campusflow",
    name: "CampusFlow Helpdesk CLI",
    tagline: "Terminal-based IT helpdesk management system",
    description:
      "A modular Python helpdesk for campus IT tickets — with automated priority calculation, staff workload limits, a strict ticket workflow, search, status reports, and persistent JSON storage.",
    highlights: [
      "Priority engine derives critical / high / medium / low from urgency and affected users",
      "Workload balancing caps active tickets per staff member (default 3)",
      "Enforced lifecycle: open → in_progress → resolved, with reopening",
      "Input normalisation and validation, covered by unit tests",
    ],
    technologies: ["Python", "JSON storage", "CLI", "unittest"],
    repo: "https://github.com/eakpa90/campusflow-next",
    language: "Python",
    visual: {
      kind: "code",
      file: "campusflow/models.py",
      lines: [
        "def calculate_priority(urgency, affected_users):",
        "    clean = urgency.strip().casefold()",
        '    if clean == "high" or affected_users > 50:',
        '        return "critical"',
        '    elif clean == "medium" or affected_users > 10:',
        '        return "high"',
        "    ...",
      ],
    },
  },
  {
    id: "atm",
    name: "ATM Design — Defensive Simulation",
    tagline: "Algorithmic thinking applied to “withdraw money from an ATM”",
    description:
      "A modular Python simulation that separates the problem, the algorithm, and the program — with documented pseudocode and flowchart, plus automated tests for the failure cases.",
    highlights: [
      "Separate Card, Account, HardwareInterface, BankServer & ATMController classes",
      "Defensive handling: card-read retries, PIN attempts, expiry & blacklist checks",
      "Bank authorisation with hold / commit / rollback on failure",
      "Hardware faults (cash jam, retained card) modelled explicitly",
    ],
    technologies: ["Python", "OOP", "Unit tests", "Algorithm design"],
    repo: "https://github.com/eakpa90/ATM_Design.py",
    language: "Python",
    visual: {
      kind: "terminal",
      file: "atm — session",
      lines: [
        "$ python3 -m src.atm_cli",
        "WELCOME TO PYTHON VIRTUAL ATM",
        "[HARDWARE] Card accepted · PIN verified",
        "[BANK] Authorisation approved — hold placed",
        "[HARDWARE] Dispensing cash…",
        "[BANK] Ledger updated",
      ],
    },
  },
  {
    id: "sudoku",
    name: "Sudoku Solver",
    tagline: "Backtracking solver with full board validation, in Go",
    description:
      "A command-line Sudoku solver in Go. It validates the starting grid (rows, columns and 3×3 boxes), then solves empty cells with recursive backtracking, printing “Error” for invalid or unsolvable input.",
    highlights: [
      "Recursive backtracking over empty cells with safe-placement checks",
      "Row, column and box constraint validation before solving",
      "Dot notation for blanks (.) — 9 rows of 9 characters",
      "Single-purpose Go methods: IsValid, IsSafe, FindEmpty, Solve",
    ],
    technologies: ["Go", "Recursion", "Backtracking", "CLI"],
    repo: "https://github.com/eakpa90/sudok",
    language: "Go",
    visual: {
      kind: "terminal",
      file: "sudok — run",
      lines: [
        "$ go run . 53..7.... 6..195... …",
        "5 3 4 6 7 8 9 1 2",
        "6 7 2 1 9 5 3 4 8",
        "1 9 8 3 4 2 5 6 7",
        "8 5 9 7 6 1 4 2 3",
        "… solved",
      ],
    },
  },
  {
    id: "go-reload",
    name: "Go Reload — Text Processor",
    tagline: "A rule-based text transformer built and tested in Go",
    description:
      "Reads a text file and rewrites it: hex/bin conversion, upper/lower/capitalise markers (single or counted), punctuation and quote spacing, and “a → an” before vowels. Shipped with table-driven tests and a benchmark.",
    highlights: [
      "Inline markers — (hex), (bin), (up, 2), (cap) — parsed and applied in place",
      "Punctuation, quote and article rules applied line by line",
      "Table-driven tests for every transformation rule",
      "Includes a Go benchmark for long inputs",
    ],
    technologies: ["Go", "Regex", "File I/O", "Table-driven tests"],
    repo: "https://github.com/eakpa90/go-reload",
    language: "Go",
    visual: {
      kind: "terminal",
      file: "go-reload — in.txt → out.txt",
      lines: [
        "in : 1E (hex) files, a amazing rock (up, 2)",
        "out: 30 files, an amazing ROCK",
        "in : Ready, set, go (up) !",
        "out: Ready, set, GO!",
      ],
    },
  },
  {
    id: "quart-checker",
    name: "Quart Checker",
    tagline: "Identifies which quad program produced a given pattern",
    description:
      "A Go program that reads a pattern from stdin, runs each of the quadA–quadE reference programs at every size from 1×1 to 50×50, and reports every exact match — sorted — or “Not a quad function”.",
    highlights: [
      "Brute-force comparison against five candidate programs",
      "Executes external binaries and diffs their stdout, line by line",
      "Reports all matches as [quad] [width] [height], sorted",
      "Clean single-line verdict when nothing matches",
    ],
    technologies: ["Go", "os/exec", "stdin/stdout", "Sorting"],
    repo: "https://github.com/eakpa90/quart-checker",
    language: "Go",
    visual: {
      kind: "terminal",
      file: "quart-checker — stdin",
      lines: [
        "$ ./quart-checker < pattern.txt",
        "[quadC] [4] [3] || [quadD] [4] [3]",
        "",
        "$ ./quart-checker < unknown.txt",
        "Not a quad function",
      ],
    },
  },
  {
    id: "calculator",
    name: "Terminal Calculator",
    tagline: "A small, robust calculator using only the Python standard library",
    description:
      "An interactive terminal calculator supporting add, sub, mul and div with negatives and decimals — rejecting non-finite numbers, wrong argument counts, and division by zero with clear messages.",
    highlights: [
      "Command parser with help / quit and per-command usage errors",
      "Rejects nan / infinity and guards division by zero",
      "Whole-number results printed without a trailing .0",
      "Zero third-party dependencies — Python 3.8+ only",
    ],
    technologies: ["Python", "Standard library only", "CLI"],
    repo: "https://github.com/eakpa90/The-Simple-Calculator",
    language: "Python",
    visual: {
      kind: "terminal",
      file: "calculator.py",
      lines: [
        "> add 10 4",
        "✦ Result: 14",
        "> mul 3 7",
        "✦ Result: 21",
        "> div 10 0",
        "Error: Cannot divide by zero.",
      ],
    },
  },
];

export const MORE_ON_GITHUB = [
  {
    name: "Piscine Go",
    description:
      "A collection of Go exercises covering functions, recursion, strings, sorting and shell scripting.",
    repo: "https://github.com/eakpa90/piscine-g",
  },
  {
    name: "My First Website",
    description:
      "My first personal website in HTML, CSS and JavaScript — where the web journey started.",
    repo: "https://github.com/eakpa90/my-first-website",
  },
  {
    name: "Digital Translator",
    description:
      "Written capstone reflections on translating real-world problems into data, algorithms and programs.",
    repo: "https://github.com/eakpa90/Digital-Translator",
  },
];
