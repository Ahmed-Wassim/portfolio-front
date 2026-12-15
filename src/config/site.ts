
export const site = {
  url: "https://ahmedwassim.com",
  windowTitle: "AHMEDWASSIM.exe",

  statusOnline: "SYSTEM STATUS: ONLINE",
  statusOffline: "SYSTEM STATUS: OFFLINE",

  roleFilled: "BACKEND",
  roleOutline: "SOFTWARE ENGINEER",
  roleFullText: "BACKEND SOFTWARE ENGINEER",

  tagline: "I build digital products that refuse to be boring.",
  stack: ["Laravel", "Go", "PostgreSQL", "Redis", "Docker"] as const,

  watermark: "CODE",

  ctaPrimary: "VIEW WORK",
  ctaPrimaryHref: "#work",

  ctaSecondary: "DOWNLOAD CV ↓",

  nav: [
    { label: "/WORK", href: "#work" },
    { label: "/LOGS", href: "#logs" },
    { label: "/ABOUT", href: "#about" },
    { label: "/SKILLS", href: "#skills" },
  ] as const,

  hireMeLabel: "HIRE ME",
  hireMeHref: "#hire",

  socials: [
    { label: "GitHub", href: "https://github.com/Ahmed-Wassim" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ahmed-wassim-27651b259" },
  ] as const,

  aboutPillars: [
    { label: "ARCHITECTURE", detail: "Clean service boundaries & predictable APIs" },
    { label: "DATA LAYER", detail: "Schema design, indexing & query performance" },
    { label: "OPERATIONS", detail: "Containerized builds, health checks & logs" },
  ] as const,

  workEmpty: "No projects yet — check back soon.",
  logsEmpty: "No logs yet — check back soon.",

  footerMarquee: [
    "BUILD BOLD • SHIP CLEAN",
    "CLEAN APIS • SOLID SYSTEMS",
    "LOW LATENCY • HIGH SIGNAL",
    "SIMPLE CODE • SHARP SYSTEMS",
    "ZERO FLUFF • PURE ENGINEERING",
    "MAKE IT WORK • MAKE IT LAST",
  ] as const,
  footerCredit: "Built by AHMEDWASSIM",
} as const

export type SiteConfig = typeof site
