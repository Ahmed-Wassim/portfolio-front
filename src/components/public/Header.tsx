"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useTheme } from "@/lib/theme"
import { site } from "@/config/site"
import { cn } from "@/lib/utils"
import { Sun, Moon, Menu, X } from "lucide-react"

// Extract anchor IDs from nav hrefs like "#about" → "about"
const sectionIds = site.nav
  .map((item) => item.href.replace("#", ""))
  .filter(Boolean)

export function Header() {
  const { theme, toggle } = useTheme()
  const [activeSection, setActiveSection] = useState<string>("")
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false)
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [menuOpen])

  useEffect(() => {
    const observers: IntersectionObserver[] = []
    // Track which nav sections are on screen so the highlight can be cleared
    // again. Setting it only on entry left the last matched section stuck as
    // active — scrolling to #hire (which is not in the nav) still highlighted
    // /SKILLS.
    const visible = new Set<string>()

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) visible.add(id)
          else visible.delete(id)

          // Prefer the first section in document order among those visible,
          // so a tall section can't hand the highlight to a later sibling.
          const first = sectionIds.find((s) => visible.has(s))
          setActiveSection(first ?? "")
        },
        { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  function scrollToHire(e: React.MouseEvent) {
    e.preventDefault()
    setMenuOpen(false)
    const section = document.getElementById("hire")
    if (!section) return
    section.scrollIntoView({ behavior: "smooth" })
    const first = section.querySelector<HTMLElement>(
      "input, textarea, select, button"
    )
    first?.focus({ preventScroll: true })
  }

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[var(--ink)] bg-[var(--panel)]">
      <div className="mx-auto flex max-w-7xl items-center gap-2 sm:gap-4 px-4 py-3 sm:px-6">

        {/* Window-bar title + traffic-light dots */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
            <span className="w-3 h-3 rounded-full bg-[var(--danger)] border border-[var(--ink)]" />
            <span className="w-3 h-3 rounded-full bg-[var(--main)] border border-[var(--ink)]" />
            <span className="w-3 h-3 rounded-full bg-[var(--status-online)] border border-[var(--ink)]" />
          </div>
          <Link
            href="/"
            className="font-mono font-bold text-sm tracking-tight truncate flash-blue focus-brutal"
          >
            {site.windowTitle}
          </Link>
        </div>

        {/* Nav — inline on md+, drawer menu on mobile so links are never clipped */}
        <nav
          aria-label="Primary navigation"
          className="ml-auto flex items-center gap-1 sm:gap-3 shrink-0"
        >
          <div className="hidden md:flex items-center gap-3">
            {site.nav.map((item) => {
              const sectionId = item.href.replace("#", "")
              const isActive = activeSection === sectionId
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "font-mono text-xs font-bold tracking-widest px-1 py-0.5 focus-brutal transition-colors whitespace-nowrap",
                    isActive
                      ? "text-[var(--secondary)]"
                      : "flash-blue"
                  )}
                  aria-current={isActive ? "true" : undefined}
                >
                  {item.label}
                </Link>
              )
            })}
          </div>

          {/* HIRE ME */}
          <a
            href={site.hireMeHref}
            onClick={scrollToHire}
            className="btn-brutal btn-brutal-main focus-brutal ml-1 text-xs px-3 py-1.5 shrink-0"
          >
            {site.hireMeLabel}
          </a>

          {/* Theme toggle */}
          <button
            onClick={toggle}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            className="btn-brutal btn-brutal-panel focus-brutal p-1.5 ml-1 shrink-0"
          >
            {theme === "light" ? (
              <Moon size={14} aria-hidden="true" />
            ) : (
              <Sun size={14} aria-hidden="true" />
            )}
          </button>

          {/* Mobile menu toggle */}
          <div className="md:hidden ml-1 shrink-0">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="btn-brutal btn-brutal-panel focus-brutal !p-2"
            >
              {menuOpen ? (
                <X size={14} aria-hidden="true" />
              ) : (
                <Menu size={14} aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div
          id="mobile-nav"
          className="md:hidden border-t-2 border-[var(--ink)] bg-[var(--bg)] px-4 py-3 space-y-1"
        >
          {site.nav.map((item) => {
            const sectionId = item.href.replace("#", "")
            const isActive = activeSection === sectionId
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "block border-2 px-3 py-2 font-mono text-xs font-bold tracking-widest focus-brutal transition-colors",
                  isActive
                    ? "border-[var(--ink)] bg-[var(--main)] text-[#111111]"
                    : "border-transparent hover:border-[var(--ink)] hover:bg-[var(--panel)]"
                )}
              >
                {item.label}
              </Link>
            )
          })}
          <Link
            href="/cv"
            onClick={() => setMenuOpen(false)}
            className="block border-2 border-transparent hover:border-[var(--ink)] hover:bg-[var(--panel)] px-3 py-2 font-mono text-xs font-bold tracking-widest focus-brutal"
          >
            /CV
          </Link>
        </div>
      )}
    </header>
  )
}
