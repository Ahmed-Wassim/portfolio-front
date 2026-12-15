import { site } from "@/config/site"
import { getSocialIcon } from "@/lib/social-icons"

export type FooterSocial = {
  label: string
  href: string
  /** Overrides icon lookup; falls back to `label`. */
  iconKey?: string
}

interface FooterProps {
  socials?: FooterSocial[]
}

/**
 * `socials` is passed by the (public) layout. An empty array falls back to the
 * static list, which happens when the API is unreachable — better a stale link
 * than a footer with no socials at all.
 */
export function Footer({ socials }: FooterProps) {
  // The static list is typed as const, so widen it to the prop shape.
  const fallback: FooterSocial[] = site.socials.map((s) => ({ ...s }))
  const links = socials && socials.length > 0 ? socials : fallback
  const tickerItems = Array.from({ length: 4 }, () => site.footerMarquee).flat()

  return (
    <footer className="border-t-2 border-[var(--ink)] mt-24 bg-[var(--panel)]">
      <div className="border-b-2 border-[var(--ink)] bg-[var(--main)] py-2 overflow-hidden" aria-hidden="true">
        <div className="marquee">
          <div className="marquee__track">
            {(["a", "b"] as const).map((half) => (
              <div
                key={half}
                className="marquee__group"
                aria-hidden={half === "b" ? true : undefined}
              >
                {tickerItems.map((phrase, i) => (
                  <span key={`${half}-${i}`} className="marquee__item text-[#111111]">
                    {phrase}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="text-center sm:text-left">
          <p className="font-mono font-black text-sm tracking-tight">{site.windowTitle}</p>
          <span className="font-mono text-xs text-[var(--muted)] tracking-wide">
            {site.footerCredit}
          </span>
        </div>
        <div className="flex items-center justify-center sm:justify-end gap-3 flex-wrap">
          {links.map((s) => {
            const Icon = getSocialIcon(s.label, s.iconKey)
            return (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brutal btn-brutal-panel focus-brutal text-xs inline-flex items-center gap-1.5 !px-3 !py-2"
              >
                <Icon size={12} aria-hidden="true" />
                {s.label.toUpperCase()}
              </a>
            )
          })}
        </div>
      </div>
    </footer>
  )
}
