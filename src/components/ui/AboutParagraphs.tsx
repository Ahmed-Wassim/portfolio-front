"use client"

import { Reveal } from "@/components/ui/Reveal"

interface AboutParagraphsProps {
  paragraphs: string[]
  animate?: boolean
  className?: string
}

export function AboutParagraphs({
  paragraphs,
  animate = true,
  className,
}: AboutParagraphsProps) {
  return (
    <div className={className ?? "max-w-2xl space-y-4 border-l-4 border-[var(--main)] pl-5"}>
      {paragraphs.map((para, i) =>
        animate ? (
          <Reveal key={i} delay={i * 80}>
            <p className="font-sans text-base leading-relaxed">{para}</p>
          </Reveal>
        ) : (
          <p key={i} className="font-sans text-base leading-relaxed">
            {para}
          </p>
        ),
      )}
    </div>
  )
}
