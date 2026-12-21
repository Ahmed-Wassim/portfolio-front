"use client"

import { useState } from "react"
import useSWR from "swr"

import { DataList } from "@/components/admin/DataList"
import { FilterTabs } from "@/components/admin/FilterTabs"
import { PageHeader } from "@/components/admin/PageHeader"
import { StatCard } from "@/components/admin/StatCard"
import { adminVisitStatsKey, adminVisitsKey, swrFetcher } from "@/lib/api"
import { timeAgo } from "@/lib/utils"
import type { VisitBucket, VisitDayPoint, VisitPage, VisitStats } from "@/types/api"

const swrOpts = { shouldRetryOnError: false } as const

type RangeID = "7" | "30" | "90"

const RANGES = [
  { id: "7", label: "7D" },
  { id: "30", label: "30D" },
  { id: "90", label: "90D" },
] as const

function BucketPanel({
  title,
  buckets,
  emptyLabel,
}: {
  title: string
  buckets: VisitBucket[]
  emptyLabel: string
}) {
  return (
    <section className="border-brutal bg-[var(--panel)]">
      <h2 className="border-b-2 border-[var(--ink)] px-4 py-3 bg-[var(--bg)] font-mono text-xs font-bold tracking-widest">
        {title}
      </h2>
      {buckets.length === 0 ? (
        <p className="px-4 py-3 font-mono text-xs text-[var(--muted)]">{emptyLabel}</p>
      ) : (
        <div>
          {buckets.map((bucket, i) => (
            <div
              key={bucket.key}
              className={`flex items-center justify-between gap-3 px-4 py-2 ${
                i < buckets.length - 1 ? "border-b border-[var(--ghost)]" : ""
              }`}
            >
              <span className="font-mono text-xs truncate">{bucket.key}</span>
              <span className="font-mono text-xs font-black shrink-0">{bucket.views}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

function ViewsChart({ points }: { points: VisitDayPoint[] }) {
  const max = Math.max(1, ...points.map((p) => p.views))
  const total = points.reduce((sum, p) => sum + p.views, 0)
  const first = points[0]?.date ?? ""
  const last = points[points.length - 1]?.date ?? ""

  return (
    <section className="border-brutal bg-[var(--panel)]">
      <div className="flex items-center justify-between border-b-2 border-[var(--ink)] px-4 py-3 bg-[var(--bg)]">
        <h2 className="font-mono text-xs font-bold tracking-widest">VIEWS PER DAY</h2>
        <span className="font-mono text-[11px] text-[var(--muted)]">{total} TOTAL</span>
      </div>
      <div className="p-4">
        <div className="flex items-end gap-[3px] h-40">
          {points.map((point) => (
            <div
              key={point.date}
              title={`${point.date}: ${point.views} views, ${point.unique} unique`}
              className="flex-1 min-w-0 h-full flex flex-col justify-end"
            >
              <div
                className={
                  point.views > 0
                    ? "bg-[var(--main)] border border-[var(--ink)]"
                    : "bg-[var(--ghost)]"
                }
                style={{
                  height: `${Math.max(
                    point.views > 0 ? 4 : 1,
                    Math.round((point.views / max) * 100),
                  )}%`,
                }}
              />
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-2 font-mono text-[10px] text-[var(--muted)]">
          <span>{first}</span>
          <span>{last}</span>
        </div>
      </div>
    </section>
  )
}

export default function AdminAnalyticsPage() {
  const [range, setRange] = useState<RangeID>("30")
  const days = Number(range)

  const {
    data: stats,
    isLoading,
    error,
  } = useSWR<VisitStats>(adminVisitStatsKey(days), swrFetcher, swrOpts)
  const {
    data: recent,
    isLoading: recentLoading,
    error: recentError,
  } = useSWR<VisitPage>(adminVisitsKey(1, 10), swrFetcher, swrOpts)

  return (
    <div className="p-4 sm:p-8 space-y-6">
      <PageHeader
        kicker="ADMIN"
        title="ANALYTICS"
        action={
          <FilterTabs
            options={[...RANGES]}
            value={range}
            onChange={setRange}
          />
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
        <p className="font-mono text-sm text-[var(--danger)]">Failed to load analytics.</p>
      )}

      {stats && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              label="VIEWS TODAY"
              value={stats.views_today}
              hint={`${stats.unique_today} UNIQUE`}
              highlight="main"
            />
            <StatCard label="UNIQUE TODAY" value={stats.unique_today} />
            <StatCard label={`VIEWS ${days}D`} value={stats.views_total} />
            <StatCard label={`UNIQUE ${days}D`} value={stats.unique_sessions} />
          </div>

          <ViewsChart points={stats.per_day} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <BucketPanel
              title="TOP PAGES"
              buckets={stats.top_paths}
              emptyLabel="No page views yet."
            />
            <BucketPanel
              title="TOP REFERRERS"
              buckets={stats.top_referrers}
              emptyLabel="No referrers yet."
            />
            <BucketPanel
              title="COUNTRIES"
              buckets={stats.by_country}
              emptyLabel="No country data yet."
            />
            <BucketPanel
              title="DEVICES"
              buckets={stats.by_device}
              emptyLabel="No device data yet."
            />
          </div>
        </>
      )}

      <section className="border-brutal bg-[var(--panel)]">
        <div className="border-b-2 border-[var(--ink)] px-4 py-3 bg-[var(--bg)]">
          <h2 className="font-mono text-xs font-bold tracking-widest">RECENT VISITS</h2>
        </div>
        <DataList
          isLoading={recentLoading}
          error={recentError}
          count={recent?.visits.length ?? 0}
          emptyLabel="No visits recorded yet."
        >
          {recent?.visits.map((visit, i) => (
            <div
              key={visit.id}
              className={`flex flex-wrap items-center gap-3 px-4 py-3 ${
                i < recent.visits.length - 1 ? "border-b border-[var(--ghost)]" : ""
              }`}
            >
              <span className="font-mono text-xs font-bold truncate flex-1 min-w-[10rem]">
                {visit.path}
              </span>
              <span className="font-mono text-[11px] text-[var(--muted)]">
                {visit.country || "--"}
              </span>
              <span className="font-mono text-[11px] text-[var(--muted)]">
                {visit.browser} / {visit.os}
              </span>
              <span className="font-mono text-[11px] text-[var(--muted)]">
                {timeAgo(visit.created_at)}
              </span>
            </div>
          ))}
        </DataList>
      </section>
    </div>
  )
}
