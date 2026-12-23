"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  LayoutDashboard,
  FolderKanban,
  FileText,
  Inbox,
  LogOut,
  User,
  BookOpen,
  Wrench,
  Briefcase,
  Share2,
  FileDown,
  Tags,
  ExternalLink,
  ChartColumn,
} from "lucide-react"
import { clearToken } from "@/lib/api"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/ui/ThemeToggle"

interface SidebarProps {
  unreadCount: number
}

const navGroups = [
  {
    heading: "OVERVIEW",
    items: [
      { label: "DASHBOARD", href: "/admin", icon: LayoutDashboard, exact: true },
      { label: "ANALYTICS", href: "/admin/analytics", icon: ChartColumn, exact: false },
    ],
  },
  {
    heading: "CONTENT",
    items: [
      { label: "PROJECTS", href: "/admin/projects", icon: FolderKanban, exact: false },
      { label: "ARTICLES", href: "/admin/articles", icon: FileText, exact: false },
      { label: "MESSAGES", href: "/admin/messages", icon: Inbox, exact: false },
      { label: "TAGS", href: "/admin/tags", icon: Tags, exact: false },
    ],
  },
  {
    heading: "PORTFOLIO",
    items: [
      { label: "PROFILE", href: "/admin/profile", icon: User, exact: false },
      { label: "ABOUT", href: "/admin/about", icon: BookOpen, exact: false },
      { label: "SKILLS", href: "/admin/skills", icon: Wrench, exact: false },
      { label: "EXPERIENCE", href: "/admin/experiences", icon: Briefcase, exact: false },
      { label: "SOCIALS", href: "/admin/socials", icon: Share2, exact: false },
    ],
  },
  {
    heading: "ASSETS",
    items: [
      { label: "CV", href: "/admin/cv", icon: FileDown, exact: false },
    ],
  },
] as const

export function Sidebar({ unreadCount }: SidebarProps) {
  const pathname = usePathname()
  const router = useRouter()

  function logout() {
    clearToken()
    router.replace("/admin/login")
  }

  return (
    <aside className="w-14 sm:w-56 h-full shrink-0 overflow-hidden border-r-2 border-[var(--ink)] bg-[var(--panel)] flex flex-col">
      <div className="border-b-2 border-[var(--ink)] px-4 py-4 flex items-center justify-center sm:justify-start">
        <div className="hidden sm:block">
          <p className="font-mono text-xs text-[var(--muted)] tracking-widest">ADMIN</p>
          <Link href="/" className="font-mono font-black text-sm tracking-tight flash-blue focus-brutal">
            AHMEDWASSIM.exe
          </Link>
        </div>
        <Link
          href="/"
          aria-label="Go to main site"
          className="sm:hidden font-mono font-black text-sm bg-[var(--main)] text-[#111111] border-brutal px-1.5 py-0.5 focus-brutal"
        >
          A
        </Link>
      </div>

      <nav className="flex-1 py-3 overflow-y-auto space-y-4" aria-label="Admin navigation">
        {navGroups.map((group, groupIdx) => (
          <div
            key={group.heading}
            className={groupIdx > 0 ? "pt-2 border-t border-[var(--ghost)] sm:border-t-0 sm:pt-0" : ""}
          >
            <p className="hidden sm:block px-4 pb-1.5 font-mono text-[10px] font-bold tracking-widest text-[var(--muted)]">
              {group.heading}
            </p>
            <div>
              {group.items.map(({ label, href, icon: Icon, exact }) => {
                const active = exact ? pathname === href : pathname.startsWith(href)
                return (
                  <Link
                    key={href}
                    href={href}
                    title={label}
                    className={cn(
                      "relative flex items-center justify-center sm:justify-start gap-3 px-2 sm:px-4 py-2.5 font-mono text-xs font-bold tracking-widest transition-colors focus-brutal",
                      active
                        ? "bg-[var(--main)] text-[#111111] border-r-2 border-[var(--ink)]"
                        : "hover:bg-[var(--ghost)]"
                    )}
                  >
                    <Icon size={14} aria-hidden="true" />
                    <span className="hidden sm:inline">{label}</span>
                    {label === "MESSAGES" && unreadCount > 0 && (
                      <>
                        <span className="sr-only">({unreadCount} unread)</span>
                        <span
                          aria-hidden="true"
                          className="sm:hidden absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[var(--danger)] border border-[var(--ink)]"
                        />
                        <span
                          aria-hidden="true"
                          className="hidden sm:inline ml-auto border-brutal px-1.5 py-0.5 text-xs font-black bg-[var(--danger)] text-white leading-none"
                        >
                          {unreadCount > 99 ? "99+" : unreadCount}
                        </span>
                      </>
                    )}
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t-2 border-[var(--ink)] p-2 sm:p-4 flex flex-col items-center sm:items-start gap-2">
        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          title="View public site"
          className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest hover:bg-[var(--ghost)] px-2 py-2 w-full justify-center sm:justify-start flash-blue focus-brutal transition-colors"
        >
          <ExternalLink size={14} aria-hidden="true" />
          <span className="hidden sm:inline">VIEW SITE</span>
        </Link>
        <div className="flex items-center gap-2 px-1">
          <ThemeToggle />
          <span className="hidden sm:inline font-mono text-xs font-bold tracking-widest text-[var(--muted)]">
            THEME
          </span>
        </div>
        <button
          onClick={logout}
          title="Logout"
          className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[var(--danger)] hover:bg-[var(--ghost)] px-2 py-2 w-full justify-center sm:justify-start focus-brutal transition-colors"
        >
          <LogOut size={14} aria-hidden="true" />
          <span className="hidden sm:inline">LOGOUT</span>
        </button>
      </div>
    </aside>
  )
}
