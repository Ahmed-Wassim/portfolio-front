import type { ReactNode } from "react"

interface SectionProps {
  id?: string
  title: string
  index?: string
  aside?: ReactNode
  divided?: boolean
  tone?: "default" | "dots" | "grid" | "panel"
  children: ReactNode
  className?: string
}

export function Section({
  id,
  title,
  index,
  aside,
  divided = true,
  tone = "default",
  children,
  className = "",
}: SectionProps) {
  const toneClass =
    tone === "dots"
      ? "bg-dots"
      : tone === "grid"
        ? "bg-grid"
        : tone === "panel"
          ? "bg-[var(--panel)]"
          : "bg-[var(--bg)]"

  return (
    <section
      id={id}
      className={[
        id ? "section-anchor" : "",
        divided ? "border-b-2 border-[var(--ink)]" : "",
        toneClass,
        "relative overflow-hidden",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {index && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-4 sm:right-8 sm:top-6 font-mono font-black text-[clamp(3rem,10vw,7rem)] leading-none text-[var(--ghost)]"
        >
          {index}
        </div>
      )}
      <div className={`relative mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-16 ${className ?? ""}`}>
        <div className="flex items-center justify-between mb-6 sm:mb-10 border-b-2 border-[var(--ink)] pb-4 gap-4">
          <div className="flex items-center gap-3 min-w-0">
            {index && (
              <span className="hidden sm:inline-block font-mono text-xs font-bold tracking-widest border-2 border-[var(--ink)] bg-[var(--main)] text-[#111111] px-2 py-1 shadow-[3px_3px_0_#111111]">
                {index}
              </span>
            )}
            <h2 className="font-mono font-black text-2xl tracking-tight">
              / {title}
            </h2>
          </div>
          {aside}
        </div>
        {children}
      </div>
    </section>
  )
}
