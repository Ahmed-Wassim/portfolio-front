import { Section } from "@/components/ui/Section"
import { Reveal } from "@/components/ui/Reveal"
import { StatusPill } from "@/components/public/StatusPill"
import { site } from "@/config/site"
import type { SkillCategory } from "@/types/api"

interface SkillsSectionProps {
  categories: SkillCategory[] | null
  offline: boolean
}

export function SkillsSection({ categories, offline }: SkillsSectionProps) {
  const isEmpty = !categories || categories.length === 0

  return (
    <Section
      id="skills"
      title="SKILLS"
      index="05"
      tone="dots"
      aside={offline ? <StatusPill status="offline" label={site.statusOffline} /> : undefined}
    >
      {isEmpty ? (
        <div>
          <div className="grid grid-cols-1 min-[480px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="border-brutal bg-[var(--panel)] p-4 shadow-brutal" style={{ opacity: 1 - i * 0.15 }}>
                <div className="h-3 w-20 bg-[var(--ghost)] mb-3" aria-hidden="true" />
                <div className="space-y-2">
                  <div className="h-3 w-24 bg-[var(--ghost)]" aria-hidden="true" />
                  <div className="h-3 w-16 bg-[var(--ghost)]" aria-hidden="true" />
                  <div className="h-3 w-20 bg-[var(--ghost)]" aria-hidden="true" />
                </div>
              </div>
            ))}
          </div>
          <p className="font-mono text-xs text-[var(--muted)] mt-6 tracking-widest">
            / SKILLS PENDING
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((group, i) => (
            <Reveal key={group.id} delay={i * 60} className="h-full">
              <div className="h-full border-brutal bg-[var(--panel)] p-4 shadow-brutal hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg transition-all">
                <div className="flex items-center justify-between gap-2 border-b-2 border-[var(--ink)] pb-2.5 mb-3">
                  <p className="font-mono text-xs font-bold tracking-widest text-[var(--muted)] truncate">
                    <span className="mr-2 text-[var(--ink)]">■</span>
                    {group.name.toUpperCase()}
                  </p>
                  <span className="font-mono text-[10px] font-bold tracking-widest text-[var(--muted)] shrink-0">
                    {String(group.skills.length).padStart(2, "0")}
                  </span>
                </div>
                <ul className="space-y-1.5">
                  {group.skills.map((skill) => (
                    <li key={skill.id} className="font-mono text-sm font-bold flex items-baseline">
                      <span aria-hidden="true" className="text-[var(--muted)] mr-2 text-xs">›</span>
                      <span>{skill.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </Section>
  )
}
