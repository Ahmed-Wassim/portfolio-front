import { Section } from "@/components/ui/Section"
import { Reveal } from "@/components/ui/Reveal"
import { StatusPill } from "@/components/public/StatusPill"
import { site } from "@/config/site"

interface AboutSectionProps {
  paragraphs: string[] | null
  offline: boolean
  stack?: string[]
}

export function AboutSection({ paragraphs, offline, stack }: AboutSectionProps) {
  const isEmpty = !paragraphs || paragraphs.length === 0

  return (
    <Section
      id="about"
      title="ABOUT"
      index="04"
      tone="grid"
      aside={offline ? <StatusPill status="offline" label={site.statusOffline} /> : undefined}
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_21rem] items-start">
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
          <div className="max-w-2xl space-y-4 border-l-4 border-[var(--main)] pl-5">
            {paragraphs.map((para, i) => (
              <Reveal key={i} delay={i * 80}>
                <p className="font-sans text-base leading-relaxed">{para}</p>
              </Reveal>
            ))}
          </div>
        )}

        <Reveal delay={120}>
          <aside className="border-brutal bg-[var(--panel)] shadow-brutal">
            <div className="flex items-center justify-between border-b-2 border-[var(--ink)] px-4 py-2.5 bg-[var(--bg)]">
              <span className="font-mono text-xs font-bold tracking-widest">
                <span className="mr-2 text-[var(--secondary)]">■</span>
                README.md
              </span>
              <span className="font-mono text-[10px] font-bold tracking-widest text-[var(--muted)]">
                SPEC
              </span>
            </div>
            <div className="p-4 space-y-3">
              {site.aboutPillars.map((pillar) => (
                <div key={pillar.label} className="border-b border-[var(--ghost)] pb-2.5 last:border-b-0 last:pb-0">
                  <p className="font-mono text-[11px] font-bold tracking-widest text-[var(--muted)]">
                    {pillar.label}
                  </p>
                  <p className="font-sans text-sm mt-0.5 leading-snug">
                    {pillar.detail}
                  </p>
                </div>
              ))}
              {stack && stack.length > 0 && (
                <div className="pt-2 border-t-2 border-[var(--ink)]">
                  <p className="font-mono text-[10px] font-bold tracking-widest text-[var(--muted)] mb-2">
                    CORE STACK
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {stack.map((item) => (
                      <span
                        key={item}
                        className="border-2 border-[var(--ink)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>
        </Reveal>
      </div>
    </Section>
  )
}
