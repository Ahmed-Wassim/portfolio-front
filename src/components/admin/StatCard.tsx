import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface StatCardProps {
  label: string
  value: number
  href?: string
  hint?: string
  highlight?: "main" | "danger"
}

export function StatCard({ label, value, href, hint, highlight }: StatCardProps) {
  const accentClass =
    highlight === "danger"
      ? "border-l-4 border-l-[var(--danger)]"
      : highlight === "main"
        ? "border-l-4 border-l-[var(--main)]"
        : ""

  const body = (
    <>
      <div className="flex items-center justify-between gap-2 mb-2">
        <p className="font-mono text-xs text-[var(--muted)] tracking-widest">{label}</p>
        {href && (
          <ArrowUpRight
            size={14}
            aria-hidden="true"
            className="text-[var(--muted)] group-hover:text-[var(--secondary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
          />
        )}
      </div>
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-mono font-black text-4xl tracking-tight">
          {String(value).padStart(2, "0")}
        </p>
        {hint && (
          <span
            className={cn(
              "font-mono text-[10px] font-bold tracking-widest px-1.5 py-0.5 border border-[var(--ink)]",
              highlight === "danger"
                ? "bg-[var(--danger)] text-white"
                : "bg-[var(--bg)] text-[var(--muted)]"
            )}
          >
            {hint}
          </span>
        )}
      </div>
    </>
  )

  if (href) {
    return (
      <Link
        href={href}
        className={cn(
          "block border-brutal shadow-brutal bg-[var(--panel)] p-6 group",
          "hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg transition-all focus-brutal",
          accentClass
        )}
      >
        {body}
      </Link>
    )
  }

  return (
    <div className={cn("border-brutal shadow-brutal bg-[var(--panel)] p-6", accentClass)}>
      {body}
    </div>
  )
}
