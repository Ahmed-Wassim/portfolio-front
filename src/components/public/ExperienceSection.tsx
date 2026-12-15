import { Section } from "@/components/ui/Section"
import { Reveal } from "@/components/ui/Reveal"
import { ExperienceRow } from "@/components/public/ExperienceRow"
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
        <div className="relative border-l-2 border-[var(--ink)] pl-6 sm:pl-8 ml-2 space-y-8">
          {experiences.map((row, i) => (
            <Reveal key={row.id} delay={i * 80}>
              <ExperienceRow
                experience={row}
                isFirst={i === 0}
                isLast={i === experiences.length - 1}
              />
            </Reveal>
          ))}
        </div>
      )}
    </Section>
  )
}
