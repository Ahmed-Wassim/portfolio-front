"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import { Check, Copy } from "lucide-react"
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
  const decoRef = useRef<HTMLDivElement>(null)
  const [specTab, setSpecTab] = useState<"spec" | "json">("spec")
  const [copied, setCopied] = useState(false)

  const jsonPayload = JSON.stringify(
    {
      status: apiOnline ? "online" : "degraded",
      role: site.roleFullText.toLowerCase(),
      stack,
      counts: {
        projects: stats?.projects ?? null,
        logs: stats?.articles ?? null,
        skills: stats?.skillGroups ?? null,
        experience: stats?.experiences ?? null,
      },
    },
    null,
    2
  )

  function handlePointerMove(e: React.PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse" || !decoRef.current) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 12
    decoRef.current.style.setProperty("--px", `${x.toFixed(1)}px`)
    decoRef.current.style.setProperty("--py", `${y.toFixed(1)}px`)
  }

  function handlePointerLeave() {
    if (!decoRef.current) return
    decoRef.current.style.setProperty("--px", "0px")
    decoRef.current.style.setProperty("--py", "0px")
  }

  async function handleCopyJson() {
    try {
      await navigator.clipboard.writeText(jsonPayload)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // clipboard unavailable
    }
  }

  return (
    <section
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden border-b-2 border-[var(--ink)] bg-dots"
    >
      {/* Deco shapes — pointer-events:none, hidden below sm */}
      <div
        ref={decoRef}
        className="pointer-events-none select-none hidden sm:block"
        aria-hidden="true"
      >
        <div
          className="absolute top-10 right-12 w-20 h-20 bg-[var(--secondary)] border-2 border-[var(--ink)] shadow-brutal transition-transform duration-300 ease-out"
          style={{ transform: "translate3d(var(--px, 0px), var(--py, 0px), 0)" }}
        />
        <div
          className="absolute bottom-16 right-32 w-14 h-14 rounded-full bg-[var(--small)] border-2 border-[var(--ink)] transition-transform duration-300 ease-out"
          style={{ transform: "translate3d(calc(var(--px, 0px) * -0.7), calc(var(--py, 0px) * -0.7), 0)" }}
        />
        <div
          className="absolute top-32 right-48 w-10 h-10 rounded-full border-2 border-[var(--ink)] transition-transform duration-300 ease-out"
          style={{ transform: "translate3d(calc(var(--px, 0px) * 1.4), calc(var(--py, 0px) * -1), 0)" }}
        />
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
        <div className="mb-8 flex flex-wrap items-center gap-3 hero-enter hero-enter-1">
          <StatusPill
            status={apiOnline ? "online" : "offline"}
            label={apiOnline ? site.statusOnline : site.statusOffline}
          />
          <span className="inline-flex items-center font-mono text-xs font-bold tracking-widest border-2 border-[var(--ink)] bg-[var(--panel)] px-2 py-1 shadow-[3px_3px_0_var(--ink)]">
            01 / INTRO
          </span>
        </div>

        {/* Role — mixed filled + outline */}
        <h1 className="font-mono font-black leading-none tracking-tighter mb-8 hero-enter hero-enter-1">
          <span className="sr-only">{site.roleFullText}</span>
          <span aria-hidden="true" className="block text-[clamp(3rem,10vw,8rem)] text-[var(--ink)]">
            {site.roleFilled}
          </span>
          <span aria-hidden="true" className="block text-[clamp(1.5rem,7vw,5.5rem)] outline-text">
            {site.roleOutline}
          </span>
        </h1>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end">
          <div className="hero-enter hero-enter-2">
            <div className="relative block sm:inline-block max-w-2xl mb-10">
              <div
                className="border-2 border-[#111111] bg-[var(--main)] px-5 py-4 shadow-[6px_6px_0_#111111] sm:shadow-[8px_8px_0_#111111]"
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
          <div className="hidden lg:block border-brutal bg-[var(--panel)] shadow-brutal-lg hero-enter hero-enter-3">
            <div className="flex items-center justify-between border-b-2 border-[var(--ink)] px-4 py-2.5 bg-[var(--bg)]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--danger)] border border-[var(--ink)]" aria-hidden="true" />
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--main)] border border-[var(--ink)]" aria-hidden="true" />
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--status-online)] border border-[var(--ink)]" aria-hidden="true" />
                <span className="ml-1 font-mono text-xs font-bold tracking-widest">SYS.SPEC</span>
              </div>
              <div className="flex items-center gap-1" role="tablist" aria-label="System specification view">
                {(["spec", "json"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={specTab === tab}
                    onClick={() => setSpecTab(tab)}
                    className={`px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-widest border border-[var(--ink)] focus-brutal transition-colors ${
                      specTab === tab
                        ? "bg-[var(--ink)] text-[var(--bg)]"
                        : "bg-[var(--panel)] text-[var(--ink)] hover:bg-[var(--main)] hover:text-[#111111]"
                    }`}
                  >
                    {tab.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {specTab === "spec" ? (
              <div className="p-4 h-[14.5rem] flex flex-col justify-between font-mono text-xs">
                <dl className="space-y-2.5">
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
                  <div className="flex items-center justify-between border-b border-[var(--ghost)] pb-2">
                    <dt className="text-[var(--muted)] tracking-widest">EXPERIENCE</dt>
                    <dd className="font-bold tracking-widest">{formatCount(stats?.experiences, "ROLES")}</dd>
                  </div>
                </dl>
                <div className="pt-2 flex items-center justify-between text-[11px] text-[var(--muted)] shrink-0">
                  <span>
                    &gt; READY <span className="led-blink text-[var(--ink)]" aria-hidden="true">▋</span>
                  </span>
                  <span className="tracking-widest">{apiOnline ? "200 OK" : "503"}</span>
                </div>
              </div>
            ) : (
              <div className="p-4 h-[14.5rem] flex flex-col justify-between font-mono text-[11px]">
                <pre className="flex-1 min-h-0 overflow-auto leading-relaxed text-[var(--ink)]">
                  <code>{jsonPayload}</code>
                </pre>
                <div className="pt-2.5 mt-2 border-t border-[var(--ghost)] flex items-center justify-between shrink-0">
                  <span className="text-[10px] text-[var(--muted)] tracking-widest">GET /api/profile</span>
                  <button
                    type="button"
                    onClick={handleCopyJson}
                    className="inline-flex items-center gap-1 border border-[var(--ink)] bg-[var(--bg)] px-2 py-0.5 text-[10px] font-bold tracking-widest hover:bg-[var(--main)] hover:text-[#111111] focus-brutal transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check size={10} className="text-[var(--success)]" aria-hidden="true" />
                        COPIED
                      </>
                    ) : (
                      <>
                        <Copy size={10} aria-hidden="true" />
                        COPY
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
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
