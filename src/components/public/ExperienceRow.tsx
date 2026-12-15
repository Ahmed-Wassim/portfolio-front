import type { Experience } from "@/types/api"

interface ExperienceRowProps {
  experience: Experience
  isFirst?: boolean
  isLast?: boolean
}

export function ExperienceRow({
  experience,
  isFirst = false,
  isLast = false,
}: ExperienceRowProps) {
  return (
    <div className={`relative ${isLast ? "" : "border-b border-[var(--ghost)] pb-6"}`}>
      <span
        aria-hidden="true"
        className={`absolute -left-[32px] sm:-left-[40px] top-1 w-3.5 h-3.5 border-2 border-[var(--ink)] ${
          isFirst ? "bg-[var(--main)] node-pulse" : "bg-[var(--panel)]"
        }`}
      />
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className="border-2 border-[var(--ink)] bg-[var(--panel)] px-2 py-0.5 font-mono text-xs font-bold tracking-widest shrink-0">
          {experience.period || "PERIOD"}
        </span>
        <span className="font-mono font-black text-lg tracking-tight">
          {(experience.company || "COMPANY").toUpperCase()}
        </span>
        <span className="font-mono text-sm font-bold tracking-widest text-[var(--muted)]">
          {(experience.role || "ROLE").toUpperCase()}
        </span>
      </div>
      {experience.description && (
        <p className="font-sans text-sm text-[var(--muted)] pt-3 max-w-2xl leading-relaxed">
          {experience.description}
        </p>
      )}
    </div>
  )
}
