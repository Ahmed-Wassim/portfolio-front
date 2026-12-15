import type { SkillCategory } from "@/types/api"

export function SkillGroupCard({ group }: { group: SkillCategory }) {
  return (
    <div className="h-full border-brutal bg-[var(--panel)] p-4 shadow-brutal hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg transition-all">
      <div className="flex items-center justify-between gap-2 border-b-2 border-[var(--ink)] pb-2.5 mb-3">
        <p className="font-mono text-xs font-bold tracking-widest text-[var(--muted)] truncate">
          <span className="mr-2 text-[var(--ink)]">■</span>
          {(group.name || "CATEGORY").toUpperCase()}
        </p>
        <span className="font-mono text-[10px] font-bold tracking-widest text-[var(--muted)] shrink-0">
          {String(group.skills.length).padStart(2, "0")}
        </span>
      </div>
      {group.skills.length > 0 ? (
        <ul className="space-y-1.5">
          {group.skills.map((skill) => (
            <li key={skill.id} className="font-mono text-sm font-bold flex items-baseline">
              <span aria-hidden="true" className="text-[var(--muted)] mr-2 text-xs">
                ›
              </span>
              <span>{skill.name}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="font-mono text-xs text-[var(--muted)]">No skills yet.</p>
      )}
    </div>
  )
}
