import { PlaceholderBlock } from "@/components/public/PlaceholderBlock"
import { uploadUrl } from "@/lib/api"

interface ProjectImageProps {
  image: string | null
  title: string
  seed?: string | number
}

export function ProjectImage({ image, title, seed }: ProjectImageProps) {
  const src = uploadUrl(image)

  if (!src) return <PlaceholderBlock className="w-full" aspect="aspect-video" seed={seed ?? title} />

  return (
    <div className="aspect-video w-full overflow-hidden border-b-2 border-[var(--ink)] relative">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        onError={(e) => {
          const target = e.currentTarget
          target.style.display = "none"
          const placeholder = target.nextElementSibling as HTMLElement | null
          if (placeholder) placeholder.style.display = "block"
        }}
      />
      <div style={{ display: "none" }} className="absolute inset-0">
        <PlaceholderBlock className="w-full h-full" aspect="" seed={seed ?? title} />
      </div>
    </div>
  )
}
