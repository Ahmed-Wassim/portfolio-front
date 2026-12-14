import { Section } from "@/components/ui/Section"
import { Reveal } from "@/components/ui/Reveal"
import { StatusPill } from "@/components/public/StatusPill"
import { site } from "@/config/site"
import type { Experience } from "@/types/api"

interface ExperienceSectionProps {
  experiences: Experience[] | null
  offline: boolean
}

export function ExperienceSection({ experiences, offline }: ExperienceSectionProps) {
  const isEmpty = !experiences || experiences.length === 0

  return (
    <Section
      id="experience"
      title="EXPERIENCE"
      index="06"
      aside={offline ? <StatusPill status="offline" label={site.statusOffline} /> : undefined}
    >
      {isEmpty ? (
        <div className="space-y-0">
          {[0, 1].map((i) => (
            <div
              key={i}
              className="flex flex-wrap items-baseline gap-x-6 gap-y-1 border-b border-[var(--ghost)] py-5"
              style={{ opacity: 1 - i * 0.25 }}
            >
              <div className="h-3 w-28 bg-[var(--ghost)] shrink-0" aria-hidden="true" />
              <div className="h-4 w-40 bg-[var(--ghost)]" aria-hidden="true" />
              <div className="h-3 w-24 bg-[var(--ghost)]" aria-hidden="true" />
            </div>
          ))}
          <p className="font-mono text-xs text-[var(--muted)] mt-6 tracking-widest">
            / EXPERIENCE PENDING
          </p>
        </div>
      ) : (
        <div className="space-y-0">
          {experiences.map((row, i) => (
            <Reveal key={row.id} delay={i * 80}>
              <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1 border-b border-[var(--ghost)] py-5">
                <span className="font-mono text-xs text-[var(--muted)] tracking-widest shrink-0 w-36">
                  {row.period}
                </span>
                <span className="font-mono font-black text-lg tracking-tight">
                  {row.company.toUpperCase()}
                </span>
                <span className="font-mono text-sm font-bold tracking-widest text-[var(--muted)]">
                  {row.role.toUpperCase()}
                </span>
              </div>
              {row.description && (
                <p className="font-sans text-sm text-[var(--muted)] pt-3 pb-5 max-w-xl">
                  {row.description}
                </p>
              )}
            </Reveal>
          ))}
        </div>
      )}
    </Section>
  )
}
