import { Section } from "@/components/ui/Section"
import { Reveal } from "@/components/ui/Reveal"
import { StatusPill } from "@/components/public/StatusPill"
import { site } from "@/config/site"

interface AboutSectionProps {
  paragraphs: string[] | null
  offline: boolean
}

export function AboutSection({ paragraphs, offline }: AboutSectionProps) {
  const isEmpty = !paragraphs || paragraphs.length === 0

  return (
    <Section
      id="about"
      title="ABOUT"
      index="04"
      aside={offline ? <StatusPill status="offline" label={site.statusOffline} /> : undefined}
    >
      {isEmpty ? (
        <div className="max-w-2xl space-y-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-3 bg-[var(--ghost)]"
              style={{ width: `${92 - i * 14}%`, opacity: 1 - i * 0.2 }}
              aria-hidden="true"
            />
          ))}
          <p className="font-mono text-xs text-[var(--muted)] mt-6 tracking-widest">
            / ABOUT PENDING
          </p>
        </div>
      ) : (
        <div className="max-w-2xl space-y-4">
          {paragraphs.map((para, i) => (
            <Reveal key={i} delay={i * 80}>
              <p className="font-sans text-base leading-relaxed">{para}</p>
            </Reveal>
          ))}
        </div>
      )}
    </Section>
  )
}
