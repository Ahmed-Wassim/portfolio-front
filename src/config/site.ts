/**
 * Single source of truth for all static content.
 * Components import from here — never hardcode copy in JSX.
 */

export const site = {
  url: "https://ahmedwassim.com",
  // ── Header ────────────────────────────────────────────
  windowTitle: "AHMEDWASSIM.exe",

  // ── Hero ──────────────────────────────────────────────
  statusOnline: "SYSTEM STATUS: ONLINE",
  statusOffline: "SYSTEM STATUS: OFFLINE",

  /** Rendered filled (solid ink) */
  roleFilled: "BACKEND",
  /** Rendered outlined (-webkit-text-stroke) */
  roleOutline: "SOFTWARE ENGINEER",
  /** Visually hidden full string for screen readers */
  roleFullText: "BACKEND SOFTWARE ENGINEER",

  tagline: "I build digital products that refuse to be boring.",
  stack: ["Laravel", "Go", "PostgreSQL", "Redis", "Docker"] as const,

  /** Large ghost watermark behind hero */
  watermark: "CODE",

  /** Primary CTA */
  ctaPrimary: "VIEW WORK",
  ctaPrimaryHref: "#work",

  /** Secondary CTA */
  ctaSecondary: "DOWNLOAD CV ↓",

  // ── Nav ───────────────────────────────────────────────
  nav: [
    { label: "/WORK", href: "#work" },
    { label: "/LOGS", href: "#logs" },
    { label: "/ABOUT", href: "#about" },
    { label: "/SKILLS", href: "#skills" },
  ] as const,

  hireMeLabel: "HIRE ME",
  hireMeHref: "#hire",

  // ── Socials ───────────────────────────────────────────
  // Fallback shown when the API is unavailable.
  socials: [
    { label: "GitHub", href: "https://github.com/Ahmed-Wassim" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ahmed-wassim-27651b259" },
  ] as const,

  // ── About ─────────────────────────────────────────────
  aboutPillars: [
    { label: "ARCHITECTURE", detail: "Clean service boundaries & predictable APIs" },
    { label: "DATA LAYER", detail: "Schema design, indexing & query performance" },
    { label: "OPERATIONS", detail: "Containerized builds, health checks & logs" },
  ] as const,

  // ── Empty / offline states ────────────────────────────
  workEmpty: "No projects yet — check back soon.",
  logsEmpty: "No logs yet — check back soon.",

  // ── Footer ────────────────────────────────────────────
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
