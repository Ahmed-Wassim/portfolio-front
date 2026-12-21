"use client"

import Link from "next/link"
import useSWR from "swr"
import {
  CheckCircle2,
  CircleDashed,
  ExternalLink,
  Inbox,
  Pencil,
  Plus,
  User,
} from "lucide-react"

import { CVCard } from "@/components/admin/CVCard"
import { PageHeader } from "@/components/admin/PageHeader"
import { StatCard } from "@/components/admin/StatCard"
import { useDashboard } from "@/hooks/useDashboard"
import {
  ADMIN_ABOUT_KEY,
  ADMIN_ARTICLES_KEY,
  ADMIN_CV_KEY,
  ADMIN_EXPERIENCES_KEY,
  ADMIN_MESSAGES_KEY,
  ADMIN_PROFILE_KEY,
  ADMIN_PROJECTS_KEY,
  ADMIN_SKILL_CATEGORIES_KEY,
  ADMIN_SOCIALS_KEY,
  swrFetcher,
} from "@/lib/api"
import { formatLogDate, timeAgo } from "@/lib/utils"
import type {
  AboutItem,
  Article,
  CV,
  Experience,
  Message,
  Profile,
  Project,
  SkillCategory,
  Social,
} from "@/types/api"

const swrOpts = { shouldRetryOnError: false } as const

export default function AdminDashboardPage() {
  const { data, isLoading, error } = useDashboard()
  const { data: messages, isLoading: messagesLoading, error: messagesError } = useSWR<Message[]>(
    ADMIN_MESSAGES_KEY,
    swrFetcher,
    swrOpts,
  )
  const { data: articles, isLoading: articlesLoading, error: articlesError } = useSWR<Article[]>(
    ADMIN_ARTICLES_KEY,
    swrFetcher,
    swrOpts,
  )
  const { data: projects } = useSWR<Project[]>(ADMIN_PROJECTS_KEY, swrFetcher, swrOpts)
  const { data: profile, isLoading: profileLoading } = useSWR<Profile>(ADMIN_PROFILE_KEY, swrFetcher, swrOpts)
  const { data: aboutItems, isLoading: aboutLoading } = useSWR<AboutItem[]>(ADMIN_ABOUT_KEY, swrFetcher, swrOpts)
  const { data: skillCategories, isLoading: skillsLoading } = useSWR<SkillCategory[]>(
    ADMIN_SKILL_CATEGORIES_KEY,
    swrFetcher,
    swrOpts,
  )
  const { data: experiences, isLoading: expLoading } = useSWR<Experience[]>(
    ADMIN_EXPERIENCES_KEY,
    swrFetcher,
    swrOpts,
  )
  const { data: socials, isLoading: socialsLoading } = useSWR<Social[]>(ADMIN_SOCIALS_KEY, swrFetcher, swrOpts)
  const { data: cv, isLoading: cvLoading } = useSWR<CV>(ADMIN_CV_KEY, swrFetcher, swrOpts)

  const checklistLoading =
    profileLoading || aboutLoading || skillsLoading || expLoading || socialsLoading || cvLoading

  const featuredCount = projects?.filter((p) => p.featured).length ?? 0
  const draftCount = articles?.filter((a) => !a.published).length ?? 0
  const publishedCount = articles?.filter((a) => a.published).length ?? 0

  const recentMessages = [...(messages ?? [])]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 4)

  const recentArticles = [...(articles ?? [])]
    .sort((a, b) => {
      if (a.published !== b.published) return a.published ? 1 : -1
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    })
    .slice(0, 5)

  const checklist = [
    {
      label: "PROFILE",
      ready: Boolean(profile?.tagline && profile.stack.length > 0),
      meta: profile ? `${profile.stack.length} stack items` : "Not set",
      href: "/admin/profile",
    },
    {
      label: "ABOUT",
      ready: (aboutItems?.length ?? 0) > 0,
      meta: aboutItems?.length ? `${aboutItems.length} paragraphs` : "Empty",
      href: "/admin/about",
    },
    {
      label: "SKILLS",
      ready: (skillCategories?.length ?? 0) > 0,
      meta: skillCategories?.length ? `${skillCategories.length} categories` : "Empty",
      href: "/admin/skills",
    },
    {
      label: "EXPERIENCE",
      ready: (experiences?.length ?? 0) > 0,
      meta: experiences?.length ? `${experiences.length} roles` : "Empty",
      href: "/admin/experiences",
    },
    {
      label: "SOCIALS",
      ready: (socials?.length ?? 0) > 0,
      meta: socials?.length ? `${socials.length} links` : "Empty",
      href: "/admin/socials",
    },
    {
      label: "CV PDF",
      ready: Boolean(cv?.file_name),
      meta: cv?.file_name ? "Uploaded" : "Missing",
      href: "/admin/cv",
    },
  ]

  return (
    <div className="p-4 sm:p-8 space-y-6">
      <PageHeader
        kicker="OVERVIEW"
        title="DASHBOARD"
        action={
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-brutal btn-brutal-panel focus-brutal text-xs inline-flex items-center gap-2"
          >
            VIEW SITE
            <ExternalLink size={13} aria-hidden="true" />
          </Link>
        }
      />

      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="border-brutal bg-[var(--panel)] p-6 animate-pulse">
              <div className="h-3 w-20 bg-[var(--ghost)] mb-3" />
              <div className="h-10 w-16 bg-[var(--ghost)]" />
            </div>
          ))}
        </div>
      )}

      {error && (
        <p className="font-mono text-sm text-[var(--danger)]">Failed to load stats.</p>
      )}

      {data && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            label="PROJECTS"
            value={data.projects}
            href="/admin/projects"
            hint={projects ? `${featuredCount} FEATURED` : undefined}
          />
          <StatCard
            label="ARTICLES"
            value={data.articles}
            href="/admin/articles"
            hint={
              articles
                ? draftCount > 0
                  ? `${draftCount} DRAFTS`
                  : `${publishedCount} LIVE`
                : undefined
            }
          />
          <StatCard
            label="UNREAD MESSAGES"
            value={data.unread_messages}
            href="/admin/messages"
            highlight={data.unread_messages > 0 ? "danger" : undefined}
            hint={data.unread_messages > 0 ? "NEEDS REVIEW" : "ALL CAUGHT UP"}
          />
          <StatCard
            label="VISITS TODAY"
            value={data.visits_today}
            href="/admin/analytics"
            hint={`${data.unique_today} UNIQUE`}
          />
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <Link
          href="/admin/projects/new"
          className="btn-brutal btn-brutal-main focus-brutal text-xs inline-flex items-center gap-1.5"
        >
          <Plus size={13} aria-hidden="true" />
          NEW PROJECT
        </Link>
        <Link
          href="/admin/articles/new"
          className="btn-brutal btn-brutal-ink focus-brutal text-xs inline-flex items-center gap-1.5"
        >
          <Plus size={13} aria-hidden="true" />
          NEW ARTICLE
        </Link>
        <Link
          href="/admin/profile"
          className="btn-brutal btn-brutal-panel focus-brutal text-xs inline-flex items-center gap-1.5"
        >
          <User size={13} aria-hidden="true" />
          EDIT PROFILE
        </Link>
        <Link
          href="/admin/messages"
          className="btn-brutal btn-brutal-panel focus-brutal text-xs inline-flex items-center gap-1.5"
        >
          <Inbox size={13} aria-hidden="true" />
          OPEN INBOX
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] items-start">
        <div className="space-y-6">
          <section className="border-brutal bg-[var(--panel)]">
            <div className="flex items-center justify-between border-b-2 border-[var(--ink)] px-4 py-3 bg-[var(--bg)]">
              <h2 className="font-mono text-xs font-bold tracking-widest">RECENT MESSAGES</h2>
              <Link
                href="/admin/messages"
                className="font-mono text-[11px] font-bold tracking-widest flash-blue focus-brutal"
              >
                ALL MESSAGES →
              </Link>
            </div>
            {messagesLoading ? (
              <div className="p-4 space-y-3" role="status" aria-label="Loading recent messages">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="h-9 bg-[var(--ghost)] animate-pulse" />
                ))}
              </div>
            ) : messagesError ? (
              <p className="p-4 font-mono text-xs text-[var(--danger)]">
                Failed to load recent messages.
              </p>
            ) : recentMessages.length === 0 ? (
              <p className="p-4 font-mono text-xs text-[var(--muted)]">
                No messages in inbox yet.
              </p>
            ) : (
              <div>
                {recentMessages.map((msg, i) => (
                  <Link
                    key={msg.id}
                    href="/admin/messages"
                    className={`flex items-center gap-3 px-4 py-3 hover:bg-[var(--bg)] transition-colors focus-brutal ${
                      i < recentMessages.length - 1 ? "border-b border-[var(--ghost)]" : ""
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        msg.is_read
                          ? "bg-transparent border border-[var(--muted)]"
                          : "bg-[var(--danger)]"
                      }`}
                    />
                    <div className="flex-1 min-w-0">
                      <p className={`font-mono text-xs truncate ${msg.is_read ? "text-[var(--muted)]" : "font-bold"}`}>
                        {msg.subject}
                      </p>
                      <p className="font-mono text-[11px] text-[var(--muted)] truncate">
                        {msg.name} · {msg.email}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] text-[var(--muted)] shrink-0">
                      {timeAgo(msg.created_at)}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </section>

          <section className="border-brutal bg-[var(--panel)]">
            <div className="flex items-center justify-between border-b-2 border-[var(--ink)] px-4 py-3 bg-[var(--bg)]">
              <h2 className="font-mono text-xs font-bold tracking-widest">RECENT LOGS &amp; DRAFTS</h2>
              <Link
                href="/admin/articles"
                className="font-mono text-[11px] font-bold tracking-widest flash-blue focus-brutal"
              >
                ALL ARTICLES →
              </Link>
            </div>
            {articlesLoading ? (
              <div className="p-4 space-y-3" role="status" aria-label="Loading recent articles">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="h-9 bg-[var(--ghost)] animate-pulse" />
                ))}
              </div>
            ) : articlesError ? (
              <p className="p-4 font-mono text-xs text-[var(--danger)]">
                Failed to load recent articles.
              </p>
            ) : recentArticles.length === 0 ? (
              <p className="p-4 font-mono text-xs text-[var(--muted)]">
                No articles yet.
              </p>
            ) : (
              <div>
                {recentArticles.map((article, i) => (
                  <div
                    key={article.id}
                    className={`flex items-center gap-3 px-4 py-3 ${
                      i < recentArticles.length - 1 ? "border-b border-[var(--ghost)]" : ""
                    }`}
                  >
                    <span
                      className={`font-mono text-[10px] font-bold tracking-widest px-1.5 py-0.5 border border-[var(--ink)] shrink-0 ${
                        article.published
                          ? "bg-[var(--bg)] text-[var(--success)]"
                          : "bg-[var(--main)] text-[#111111]"
                      }`}
                    >
                      {article.published ? "LIVE" : "DRAFT"}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="font-mono text-xs font-bold truncate">{article.title}</p>
                      <p className="font-mono text-[11px] text-[var(--muted)] truncate">
                        /{article.slug} · {formatLogDate(article.created_at)}
                      </p>
                    </div>
                    <Link
                      href={`/admin/articles/${article.id}/edit`}
                      aria-label={`Edit ${article.title}`}
                      className="btn-brutal btn-brutal-panel focus-brutal p-1.5 shrink-0"
                    >
                      <Pencil size={12} aria-hidden="true" />
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        <div className="space-y-6">
          <CVCard />

          <section className="border-brutal bg-[var(--panel)]">
            <div className="flex items-center justify-between border-b-2 border-[var(--ink)] px-4 py-3 bg-[var(--bg)]">
              <h2 className="font-mono text-xs font-bold tracking-widest">PORTFOLIO CHECKLIST</h2>
              <span className="font-mono text-[10px] font-bold tracking-widest text-[var(--muted)]">
                {checklistLoading ? "CHECKING…" : `${checklist.filter((c) => c.ready).length}/${checklist.length} READY`}
              </span>
            </div>
            {checklistLoading ? (
              <div className="p-4 space-y-2.5" role="status" aria-label="Loading checklist">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="h-6 bg-[var(--ghost)] animate-pulse" />
                ))}
              </div>
            ) : (
              <div>
                {checklist.map((item, i) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-[var(--bg)] transition-colors focus-brutal ${
                      i < checklist.length - 1 ? "border-b border-[var(--ghost)]" : ""
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {item.ready ? (
                        <CheckCircle2 size={14} className="text-[var(--success)] shrink-0" aria-hidden="true" />
                      ) : (
                        <CircleDashed size={14} className="text-[var(--muted)] shrink-0" aria-hidden="true" />
                      )}
                      <span className="font-mono text-xs font-bold tracking-wider">{item.label}</span>
                    </div>
                    <span className="font-mono text-[11px] text-[var(--muted)] truncate">
                      {item.meta}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}
