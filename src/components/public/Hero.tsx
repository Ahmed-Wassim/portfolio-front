"use client"

import Link from "next/link"
import { site } from "@/config/site"
import { StatusPill } from "@/components/public/StatusPill"

export interface HeroStats {
  projects: number | null
  articles: number | null
  skillGroups: number | null
  experiences: number | null
}

interface HeroProps {
  apiOnline: boolean
  tagline: string
  stack: string[]
  stats?: HeroStats
}

function formatCount(value: number | null | undefined, suffix = ""): string {
  if (value === null || value === undefined) return "--"
  const padded = String(value).padStart(2, "0")
  return suffix ? `${padded} ${suffix}` : padded
}

export function Hero({ apiOnline, tagline, stack, stats }: HeroProps) {
  const repeats = stack.length > 0 ? Array.from({ length: 12 }, (_, idx) => idx) : []

  return (
    <section className="relative overflow-hidden border-b-2 border-[var(--ink)] bg-dots">
      {/* Deco shapes — pointer-events:none, hidden below sm */}
      <div className="pointer-events-none select-none hidden sm:block" aria-hidden="true">
        <div className="absolute top-10 right-12 w-20 h-20 bg-[var(--secondary)] border-2 border-[var(--ink)] shadow-brutal" />
        <div className="absolute bottom-16 right-32 w-14 h-14 rounded-full bg-[var(--small)] border-2 border-[var(--ink)]" />
        <div className="absolute top-32 right-48 w-10 h-10 rounded-full border-2 border-[var(--ink)]" />
      </div>

      {/* Ghost watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 flex items-center justify-end pr-8 overflow-hidden"
      >
        <span
          style={{ color: "var(--ghost)" }}
          className="font-mono font-black text-[clamp(6rem,20vw,18rem)] leading-none tracking-tighter"
        >
          {site.watermark}
        </span>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-24 lg:py-32">
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <StatusPill
            status={apiOnline ? "online" : "offline"}
            label={apiOnline ? site.statusOnline : site.statusOffline}
          />
          <span className="font-mono text-xs font-bold tracking-widest border-2 border-[var(--ink)] bg-[var(--panel)] px-2 py-1 shadow-[3px_3px_0_var(--ink)]">
            01 / INTRO
          </span>
        </div>

        {/* Role — mixed filled + outline */}
        <h1 className="font-mono font-black leading-none tracking-tighter mb-8">
          <span className="sr-only">{site.roleFullText}</span>
          <span aria-hidden="true" className="block text-[clamp(3rem,10vw,8rem)] text-[var(--ink)]">
            {site.roleFilled}
          </span>
          <span aria-hidden="true" className="block text-[clamp(2rem,7vw,5.5rem)] outline-text">
            {site.roleOutline}
          </span>
        </h1>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end">
          <div>
            <div className="relative inline-block max-w-2xl mb-10">
              <div
                className="border-2 border-[#111111] bg-[var(--main)] px-5 py-4"
                style={{ boxShadow: "8px 8px 0 #111111" }}
              >
                <p className="font-mono font-bold text-[#111111] text-[clamp(0.85rem,2vw,1.125rem)] leading-snug">
                  {tagline}
                </p>
                <p className="font-mono text-xs text-[#111111] mt-2 tracking-widest opacity-70">
                  {stack.join(" · ")}
                </p>
              </div>
            </div>

            {/* CTAs — VIEW WORK scrolls to section, VIEW CV opens framed page */}
            <div className="flex flex-wrap gap-4">
              <Link href={site.ctaPrimaryHref} className="btn-brutal btn-brutal-ink focus-brutal">
                {site.ctaPrimary}
              </Link>
              <Link href="/cv" className="btn-brutal btn-brutal-panel focus-brutal">
                {site.ctaSecondary}
              </Link>
            </div>
          </div>

          {/* Desktop system spec window — balances hero without crowding mobile */}
          <div className="hidden lg:block border-brutal bg-[var(--panel)] shadow-brutal-lg">
            <div className="flex items-center justify-between border-b-2 border-[var(--ink)] px-4 py-2.5 bg-[var(--bg)]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--danger)] border border-[var(--ink)]" aria-hidden="true" />
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--main)] border border-[var(--ink)]" aria-hidden="true" />
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--status-online)] border border-[var(--ink)]" aria-hidden="true" />
                <span className="ml-1 font-mono text-xs font-bold tracking-widest">SYS.SPEC</span>
              </div>
              <span className="font-mono text-[10px] font-bold tracking-widest text-[var(--muted)]">
                {apiOnline ? "200 OK" : "OFFLINE"}
              </span>
            </div>
            <dl className="p-4 font-mono text-xs space-y-2.5">
              <div className="flex items-center justify-between border-b border-[var(--ghost)] pb-2">
                <dt className="text-[var(--muted)] tracking-widest">API</dt>
                <dd className="flex items-center gap-1.5 font-bold tracking-widest">
                  <span
                    aria-hidden="true"
                    className={`inline-block w-2 h-2 rounded-full ${
                      apiOnline ? "bg-[var(--status-online)] led-blink" : "bg-[var(--danger)]"
                    }`}
                  />
                  {apiOnline ? "ONLINE" : "DEGRADED"}
                </dd>
              </div>
              <div className="flex items-center justify-between border-b border-[var(--ghost)] pb-2">
                <dt className="text-[var(--muted)] tracking-widest">PROJECTS</dt>
                <dd className="font-bold tracking-widest">{formatCount(stats?.projects)}</dd>
              </div>
              <div className="flex items-center justify-between border-b border-[var(--ghost)] pb-2">
                <dt className="text-[var(--muted)] tracking-widest">LOGS</dt>
                <dd className="font-bold tracking-widest">{formatCount(stats?.articles)}</dd>
              </div>
              <div className="flex items-center justify-between border-b border-[var(--ghost)] pb-2">
                <dt className="text-[var(--muted)] tracking-widest">SKILLS</dt>
                <dd className="font-bold tracking-widest">{formatCount(stats?.skillGroups, "GROUPS")}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[var(--muted)] tracking-widest">EXPERIENCE</dt>
                <dd className="font-bold tracking-widest">{formatCount(stats?.experiences, "ROLES")}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <div className="border-t-2 border-[var(--ink)] bg-[var(--panel)] py-3" aria-hidden="true">
        <div className="marquee">
          <div className="marquee__track">
            {(["a", "b"] as const).map((half) => (
              <div
                key={half}
                className="marquee__group marquee__group--grouped"
                aria-hidden={half === "b" ? true : undefined}
              >
                {repeats.map((groupIdx) => (
                  <div key={`${half}-group-${groupIdx}`} className="marquee__set">
                    {stack.map((item, itemIdx) => (
                      <span
                        key={`${half}-${groupIdx}-${item}-${itemIdx}`}
                        className="marquee__item"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
