export const SITE = {
  name: "Elias Akpa",
  title: "Software Engineer | Python & Go Developer",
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
  { label: "Skills", href: "#showcase" },
  { label: "Projects", href: "#showcase" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

export type Project = {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  repo: string;
  language: "Python" | "Go";
};

/** The strongest real repositories from github.com/eakpa90.
 *  None is deployed, so there are no live-demo links. */
export const PROJECTS: Project[] = [
  {
    id: "campusflow",
    name: "CampusFlow Helpdesk CLI",
    description:
      "Terminal-based IT helpdesk in Python with an automated priority engine, staff workload limits, an enforced ticket workflow, search, reports, and JSON persistence — covered by unit tests.",
    technologies: ["Python", "CLI", "JSON"],
    repo: "https://github.com/eakpa90/campusflow-next",
    language: "Python",
  },
  {
    id: "atm",
    name: "ATM Design",
    description:
      "A defensive ATM withdrawal simulation in Python. Modular Card, Account, Hardware and BankServer classes handle PIN retries, card retention, and transaction rollback, with tests and documented pseudocode.",
    technologies: ["Python", "OOP", "Testing"],
    repo: "https://github.com/eakpa90/ATM_Design.py",
    language: "Python",
  },
  {
    id: "sudoku",
    name: "Sudoku Solver",
    description:
      "Command-line Sudoku solver in Go using recursive backtracking, with row, column and box validation and strict input checking.",
    technologies: ["Go", "Backtracking", "CLI"],
    repo: "https://github.com/eakpa90/sudok",
    language: "Go",
  },
  {
    id: "go-reload",
    name: "Go Reload",
    description:
      "File-based text processor in Go: hex/bin conversion, case markers, punctuation and quoting rules — shipped with table-driven tests and a benchmark.",
    technologies: ["Go", "Regex", "Testing"],
    repo: "https://github.com/eakpa90/go-reload",
    language: "Go",
  },
];
