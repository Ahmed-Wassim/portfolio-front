interface HeroTaglineProps {
  tagline: string
  stack: string[]
}

export function HeroTagline({ tagline, stack }: HeroTaglineProps) {
  return (
    <div className="border-2 border-[#111111] bg-[var(--main)] px-5 py-4 shadow-[6px_6px_0_#111111] sm:shadow-[8px_8px_0_#111111]">
      <p className="font-mono font-bold text-[#111111] text-[clamp(0.85rem,2vw,1.125rem)] leading-snug">
        {tagline || "Your tagline appears here."}
      </p>
      <p className="font-mono text-xs text-[#111111] mt-2 tracking-widest opacity-70">
        {stack.length > 0 ? stack.join(" · ") : "YOUR · STACK · HERE"}
      </p>
    </div>
  )
}
