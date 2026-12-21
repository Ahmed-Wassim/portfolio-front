import { getSocialIcon } from "@/lib/social-icons"
import type { FooterSocial } from "@/components/public/Footer"

interface SocialLinksProps {
  links: FooterSocial[]
  className?: string
}

function socialHref(href: string): string {
  if (!href.toLowerCase().startsWith("tel:")) return href
  const digits = href.slice(4).replace(/\D/g, "")
  return digits ? `https://wa.me/${digits}` : href
}

export function SocialLinks({ links, className }: SocialLinksProps) {
  return (
    <div
      className={
        className ?? "flex items-center justify-center sm:justify-end gap-3 flex-wrap"
      }
    >
      {links.map((social) => {
        const Icon = getSocialIcon(social.label, social.iconKey)
        return (
          <a
            key={social.label}
            href={socialHref(social.href)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-brutal btn-brutal-panel focus-brutal text-xs inline-flex items-center gap-1.5 !px-3 !py-2"
          >
            <Icon size={12} aria-hidden="true" />
            {social.label.toUpperCase()}
          </a>
        )
      })}
    </div>
  )
}
