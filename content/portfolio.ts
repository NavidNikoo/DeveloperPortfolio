/**
 * Single source of truth for all portfolio copy, links, and project metadata.
 * Replace placeholder strings (marked TODO) with real content. No JSX here —
 * this module is imported by every section and by metadata.
 */

export type SocialLink = {
  label: string;
  href: string;
  /** Short id used to pick an icon in `components/SocialIcon.tsx`. */
  icon: "github" | "linkedin" | "x" | "email";
};

export type NavItem = {
  id: string;
  label: string;
  /** Two-digit prefix shown in the sidebar nav, e.g. "01". */
  index: string;
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  links: {
    live?: string;
    repo?: string;
    /** Optional case-study / LinkedIn post / video link. */
    writeup?: string;
  };
  media: {
    /** Path under /public, e.g. "/projects/tradesense.png". Leave empty until uploaded. */
    image?: string;
    alt: string;
  };
  year: string;
  featured: boolean;
};

export type Role = {
  company: string;
  title: string;
  period: string;
  location?: string;
  bullets: string[];
  href?: string;
};

export type SkillGroup = {
  label: string;
  items: string[];
};

/** Optional education block for the `/resume` page & PDF export workflow. */
export type EducationEntry = {
  school: string;
  credential: string;
  period: string;
  highlights?: string[];
};

/** Served from `public/projects/…` (spaces URL-encoded for href). */
export const RESUME_PDF_URL =
  "/projects/Navid_Nikoo_Resume_2026%20-%20Google%20Docs.pdf" as const;

export const profile = {
  name: "Navid Nikoo", // TODO: confirm display name
  title: "Software Engineer & Builder",
  shortBio:
    "Engineer focused on AI, healthcare, and systems that move real numbers. I build production tools end to end — from physics simulations to clinical workflow automation.",
  metaDescription:
    "Navid Nikoo — software engineer and builder working at the intersection of AI, healthcare, and developer tooling.",
  location: "TODO: City, Country",
  email: "TODO@example.com", // TODO: real email for mailto:
  /** Sidebar / hero / mobile: `<a download>` → saves PDF instead of `/resume`. */
  resumeHref: RESUME_PDF_URL,
  /** Same URL — `/resume` “Download PDF” uses this too. */
  resumePdfHref: RESUME_PDF_URL,
  /** Filename browsers suggest when `download` is honored (same-origin). */
  resumeDownloadFilename: "Navid-Nikoo-Resume-2026.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/NavidNikoo", icon: "github" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/navid-nikoo/",
      icon: "linkedin",
    },
    { label: "Email", href: "mailto:TODO@example.com", icon: "email" },
  ] satisfies SocialLink[],
} as const;

/** All repositories — linked from Work section footer CTA. */
export const githubRepositoriesUrl =
  "https://github.com/NavidNikoo?tab=repositories" as const;

export const nav: NavItem[] = [
  { id: "hero", label: "Intro", index: "01" },
  { id: "about", label: "About", index: "02" },
  { id: "projects", label: "Work", index: "03" },
  { id: "experience", label: "Experience", index: "04" },
  { id: "skills", label: "Skills", index: "05" },
  { id: "contact", label: "Contact", index: "06" },
];

export const focusAreas: string[] = [
  "AI / ML systems",
  "Healthcare workflows",
  "Quantitative tooling",
  "Developer experience",
  "Systems & simulation",
];

export const aboutParagraphs: string[] = [
  "I'm a software engineer focused on building systems that remove friction from real-world workflows. My work sits at the intersection of AI, healthcare, automation, and infrastructure — from eligibility verification tooling and secure patient communication systems to quantitative analytics platforms and physics simulations.",
  "I'm especially interested in high-leverage software: tools that save time, scale operations, and compound in value as they grow. Lately I've been building automation systems for clinical workflows, experimenting with privacy-focused AI products, and developing infrastructure-heavy personal projects to deepen my understanding of distributed systems and simulation.",
  "Outside of engineering, I spend a lot of time thinking about startups, operational scale, and how thoughtful software can turn repetitive work into intelligent systems.",
];

export const projects: Project[] = [
  {
    slug: "tradesense",
    title: "TradeSense",
    tagline: "Quant-style market intelligence for retail traders.",
    description:
      "A market analytics platform that ingests live and historical data, scores tickers with composite quant signals, and surfaces trade ideas with transparent reasoning. Built end-to-end with a streaming data layer and a clean trader-facing UI.",
    highlights: [
      "Composite scoring across momentum, volatility, and fundamentals",
      "Streaming pipeline with sub-second updates on watched tickers",
      "Backtest harness with deterministic replays for signal validation",
    ],
    tech: ["Next.js", "TypeScript", "Python", "PostgreSQL", "Redis", "WebSockets"],
    links: {
      live: "https://tradesense-3101b.web.app/",
      repo: "https://github.com/NavidNikoo/TradeSense",
    },
    media: {
      image: "/projects/TradeSenseCoverimg.png",
      alt: "TradeSense dashboard showing live ticker analytics and composite signal scores",
    },
    year: "2026",
    featured: true,
  },
  {
    slug: "physics-engine",
    title: "Physics Engine",
    tagline: "From-scratch 2D rigid-body engine with constraints and collisions.",
    description:
      "A real-time 2D physics engine written from scratch — broad-phase collision detection, sequential impulse constraint solver, and a small demo playground for stacking, ropes, and joints. Built to deeply understand simulation, numerics, and game-loop architecture.",
    highlights: [
      "Custom broad-phase with sweep-and-prune for O(n log n) pair pruning",
      "Sequential impulse solver with warm-starting for stable stacks",
      "Deterministic fixed-timestep loop decoupled from rendering",
    ],
    tech: ["C++", "OpenGL", "GLFW", "ImGui"],
    links: {
      repo: "https://github.com/NavidNikoo/PhysicsEngine",
    },
    media: {
      image: "/projects/PhysicsEngineCoverimg.png",
      alt: "Physics engine demo showing stacked rigid bodies and constraint visualizations",
    },
    year: "2025",
    featured: true,
  },
  {
    slug: "ciphercare",
    title: "CipherCare",
    tagline: "Privacy-first AI assistant for sensitive clinical conversations.",
    description:
      "An end-to-end encrypted patient-facing assistant that lets clinicians extend support without exposing PHI to general-purpose models. Combines local pre-processing, encrypted context windows, and audited retrieval over de-identified records.",
    highlights: [
      "End-to-end encryption with local-only PHI tokenization",
      "Auditable retrieval pipeline over de-identified embeddings",
      "Role-based access and consent-scoped session memory",
    ],
    tech: ["Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL", "OpenAI"],
    links: {
      live:
        "https://drive.google.com/file/d/1AAGDVH1df7wjAyJ6_4Kbd_hZElcEDLca/view?usp=sharing",
      repo: "https://github.com/NavidNikoo/health-sms",
    },
    media: {
      image: "/projects/CipherCareCoverimg.png",
      alt: "CipherCare encrypted patient assistant interface",
    },
    year: "2026",
    featured: true,
  },
  {
    slug: "insurance-verification",
    title: "Insurance Verification Automation",
    tagline: "Availability-first eligibility workflow (in progress).",
    description:
      "An in-progress Python automation tool focused on fast insurance availability checks and structured local summaries. Current implementation is Availity-first with SQLite + CSV persistence, with portal abstractions in place for future expansion.",
    highlights: [
      "Availability-first flow with clear extension points for additional payer bots",
      "Normalized eligibility fields persisted to SQLite with CSV reporting output",
      "Optional PDF upload workflow to patient documents; EHR write-back is planned",
    ],
    tech: ["Python", "Typer", "Playwright", "SQLite", "CSV"],
    links: {
      repo: "https://github.com/NavidNikoo/EligibilityCopilot",
    },
    media: {
      image: "/projects/IVCoverimg.png",
      alt: "Insurance verification automation result view showing structured eligibility output",
    },
    year: "In Progress",
    featured: true,
  },
];

export const experience: Role[] = [
  {
    company: "Alliance Psychiatric Group",
    title: "Psychiatric Office Manager",
    period: "May 2024 — Present",
    location: "Irvine, CA",
    bullets: [
      "Manage daily clinic operations including scheduling, insurance verification, patient intake, and coordination for 100+ patients weekly.",
      "Work directly with EHR systems, payer portals, and authorization workflows across multiple insurance providers.",
      "Improved operational turnaround time by streamlining intake, billing coordination, and documentation processes.",
      "Developed firsthand understanding of healthcare workflow bottlenecks that later informed automation and AI tooling projects.",
    ],
  },
  {
    company: "Meridian Billing",
    title: "Freelance Software Engineer",
    period: "2026 — Present",
    location: "Remote",
    bullets: [
      "Designed and developed a production medical billing website focused on credibility, responsiveness, and patient/provider trust.",
      "Built modern frontend architecture using Next.js, React, and Tailwind with responsive multi-device support.",
      "Implemented service-focused UX flows, contact systems, and scalable deployment infrastructure using Vercel.",
      "Collaborated directly with stakeholders to iterate on branding, messaging, and operational requirements.",
    ],
    href: "https://meridianbilling.vercel.app/",
  },
  {
    company: "WholeCare Health",
    title: "Freelance Web Developer",
    period: "2026 — Present",
    location: "Remote",
    bullets: [
      "Developed and deployed a production website for a private psychiatry practice using Next.js, React, and Bootstrap.",
      "Built patient-focused workflows including intake/contact forms, insurance information pages, and responsive navigation.",
      "Worked directly with clinic leadership to improve UX, accessibility, and patient communication flow.",
      "Maintained deployment infrastructure and provided updates for live clinical operations.",
    ],
    href: "https://wholecarehealth.org/",
  },
];

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: ["TypeScript", "Python", "C++", "SQL"],
  },
  {
    label: "Frameworks",
    items: ["Next.js", "React", "FastAPI", "Node.js", "Tailwind CSS"],
  },
  {
    label: "Infrastructure",
    items: ["PostgreSQL", "Firebase", "Docker", "Vercel", "AWS"],
  },
  {
    label: "AI Systems",
    items: ["OpenAI", "LangChain", "PyTorch", "Embeddings", "Pandas"],
  },
];

/** Populate for `/resume`. Leave empty to hide the section until ready. */
export const education: EducationEntry[] = [
  // {
  //   school: "University Name",
  //   credential: "B.S. Computer Science",
  //   period: "2020 — 2024",
  //   highlights: ["Focus area…"],
  // },
];
