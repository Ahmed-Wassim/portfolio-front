import { cn } from "@/lib/utils"

interface PlaceholderBlockProps {
  className?: string
  /** Aspect ratio class e.g. "aspect-video" or "aspect-square" */
  aspect?: string
  /** Deterministic seed so imageless project cards render distinct geometric motifs. */
  seed?: string | number
}

function hashSeed(seed: string | number): number {
  const s = String(seed)
  let h = 0
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) | 0
  }
  return Math.abs(h) % 4
}

export function PlaceholderBlock({
  className,
  aspect = "aspect-video",
  seed = 0,
}: PlaceholderBlockProps) {
  const variant = hashSeed(seed)

  return (
    <div
      aria-hidden="true"
      className={cn(
        "border-brutal bg-[var(--panel)] overflow-hidden",
        aspect,
        className
      )}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 400 225"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Background */}
        <rect width="400" height="225" fill="var(--panel)" />

        {/* Grid lines */}
        <line x1="0" y1="75" x2="400" y2="75" stroke="var(--ghost, #11111114)" strokeWidth="1" />
        <line x1="0" y1="150" x2="400" y2="150" stroke="var(--ghost, #11111114)" strokeWidth="1" />
        <line x1="133" y1="0" x2="133" y2="225" stroke="var(--ghost, #11111114)" strokeWidth="1" />
        <line x1="266" y1="0" x2="266" y2="225" stroke="var(--ghost, #11111114)" strokeWidth="1" />

        {variant === 0 && (
          <>
            <rect x="40" y="60" width="60" height="60" fill="none" stroke="var(--ink)" strokeWidth="2" />
            <rect x="55" y="75" width="30" height="30" fill="var(--secondary)" />
            <circle cx="300" cy="112" r="40" fill="none" stroke="var(--ink)" strokeWidth="2" />
            <circle cx="300" cy="112" r="18" fill="var(--small)" />
            <line x1="160" y1="90" x2="240" y2="90" stroke="var(--ink)" strokeWidth="2" />
            <line x1="160" y1="112" x2="220" y2="112" stroke="var(--ink)" strokeWidth="2" />
            <line x1="160" y1="134" x2="200" y2="134" stroke="var(--ink)" strokeWidth="2" />
          </>
        )}

        {variant === 1 && (
          <>
            {/* Pipeline nodes & connectors */}
            <line x1="100" y1="112" x2="164" y2="112" stroke="var(--ink)" strokeWidth="2" />
            <line x1="236" y1="112" x2="300" y2="112" stroke="var(--ink)" strokeWidth="2" />
            <rect x="44" y="84" width="56" height="56" fill="var(--panel)" stroke="var(--ink)" strokeWidth="2" />
            <rect x="56" y="96" width="32" height="32" fill="var(--main)" stroke="var(--ink)" strokeWidth="2" />
            <rect x="164" y="74" width="72" height="76" fill="var(--panel)" stroke="var(--ink)" strokeWidth="2" />
            <line x1="178" y1="96" x2="222" y2="96" stroke="var(--ink)" strokeWidth="2" />
            <line x1="178" y1="112" x2="212" y2="112" stroke="var(--secondary)" strokeWidth="4" />
            <line x1="178" y1="128" x2="202" y2="128" stroke="var(--ink)" strokeWidth="2" />
            <circle cx="328" cy="112" r="28" fill="var(--small)" stroke="var(--ink)" strokeWidth="2" />
            <circle cx="328" cy="112" r="9" fill="var(--panel)" stroke="var(--ink)" strokeWidth="2" />
          </>
        )}

        {variant === 2 && (
          <>
            {/* Sharded block matrix */}
            <rect x="64" y="42" width="108" height="64" fill="var(--main)" stroke="var(--ink)" strokeWidth="2" />
            <rect x="192" y="42" width="64" height="64" fill="none" stroke="var(--ink)" strokeWidth="2" />
            <rect x="276" y="42" width="60" height="140" fill="var(--secondary)" stroke="var(--ink)" strokeWidth="2" />
            <rect x="64" y="122" width="64" height="60" fill="var(--small)" stroke="var(--ink)" strokeWidth="2" />
            <rect x="144" y="122" width="112" height="60" fill="var(--panel)" stroke="var(--ink)" strokeWidth="2" />
            <line x1="162" y1="144" x2="238" y2="144" stroke="var(--ink)" strokeWidth="2" />
            <line x1="162" y1="160" x2="214" y2="160" stroke="var(--ink)" strokeWidth="2" />
          </>
        )}

        {variant === 3 && (
          <>
            {/* Layered stack frames */}
            <rect x="88" y="54" width="236" height="124" fill="none" stroke="var(--ink)" strokeWidth="2" />
            <rect x="76" y="42" width="236" height="124" fill="var(--panel)" stroke="var(--ink)" strokeWidth="2" />
            <rect x="76" y="42" width="236" height="24" fill="var(--main)" stroke="var(--ink)" strokeWidth="2" />
            <circle cx="92" cy="54" r="4" fill="var(--ink)" />
            <circle cx="106" cy="54" r="4" fill="var(--ink)" />
            <rect x="96" y="84" width="76" height="62" fill="var(--secondary)" stroke="var(--ink)" strokeWidth="2" />
            <line x1="192" y1="92" x2="290" y2="92" stroke="var(--ink)" strokeWidth="2" />
            <line x1="192" y1="114" x2="270" y2="114" stroke="var(--ink)" strokeWidth="2" />
            <line x1="192" y1="136" x2="246" y2="136" stroke="var(--small)" strokeWidth="4" />
          </>
        )}

        {/* Bottom border accent */}
        <rect x="0" y="221" width="400" height="4" fill="var(--ink)" />
      </svg>
    </div>
  )
}
