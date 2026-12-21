import type { ComponentType, SVGProps } from "react"
import {
  AtSign,
  Briefcase,
  Camera,
  CodeXml,
  Globe,
  Mail,
  Send,
  Share2,
} from "lucide-react"

type SocialIconProps = {
  size?: number
  className?: string
  "aria-hidden"?: boolean | "true" | "false"
}

export type SocialIcon = ComponentType<SocialIconProps>

function WhatsAppIcon({ size = 24, ...props }: SocialIconProps & SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7a8.5 8.5 0 1 1 16.1-3.8Z" />
      <path
        d="M8.4 8.1c.2-.4.5-.4.8-.4h.5c.2 0 .4 0 .6.4l.7 1.6c.1.3 0 .4-.2.6l-.5.6c-.2.2-.2.3 0 .6.5.8 1.3 1.6 2.1 2.1.3.2.4.2.6 0l.6-.6c.2-.2.4-.2.6-.1l1.6.8c.4.2.4.4.4.6v.5c0 .3 0 .6-.4.8-1.9.8-4.5-.6-6.1-2.2-1.6-1.6-3-4.2-2.2-6.1Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  )
}

export function getSocialIcon(platform?: string | null, icon?: string | null): SocialIcon {
  const keys = [icon, platform]
    .filter((s): s is string => !!s)
    .map((s) => s.toLowerCase().trim())

  for (const key of keys) {
    if (/github|gitlab|gitea|code|dev/.test(key)) return CodeXml
    if (/linkedin|resume|\bcv\b/.test(key)) return Briefcase
    if (/twitter|tweet|^x$/.test(key)) return AtSign
    if (/face ?book|\bfb\b/.test(key)) return Share2
    if (/insta|gram|photo/.test(key)) return Camera
    if (/tele(gram)?/.test(key)) return Send
    if (/mail|gmail|email|contact/.test(key)) return Mail
    if (/whats|phone|tel|call|number|mobile/.test(key)) return WhatsAppIcon
  }
  return Globe
}
