import Link from "next/link"

import { ProjectImage } from "@/components/public/ProjectImage"
import { TagList } from "@/components/public/Tags"
import type { Project } from "@/types/api"

interface ProjectCardProps {
  project: Project
  index: number
  href?: string
}

export function ProjectCard({ project, index, href }: ProjectCardProps) {
  const className =
    "flex flex-col h-full border-brutal shadow-brutal bg-[var(--panel)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg transition-all focus-brutal group relative"

  const body = (
    <>
      {project.featured && (
        <span className="absolute right-3 top-3 z-10 border-2 border-[#111111] bg-[var(--main)] px-2 py-1 font-mono text-[10px] font-bold tracking-widest text-[#111111] shadow-[3px_3px_0_#111111]">
          FEATURED
        </span>
      )}
      <ProjectImage image={project.image} title={project.title} seed={project.id} />
      <div className="p-4 flex flex-col flex-1">
        <p className="font-mono text-xs text-[var(--muted)] tracking-widest mb-1">
          {String(index + 1).padStart(2, "0")} /
        </p>
        <h3 className="font-mono font-bold text-sm tracking-tight line-clamp-2 group-hover:text-[var(--secondary)] transition-colors">
          {(project.title || "Untitled project").toUpperCase()}
        </h3>
        <p className="font-sans text-xs text-[var(--muted)] mt-1 line-clamp-2">
          {project.description}
        </p>
        {project.tags.length > 0 && <TagList tags={project.tags} className="mt-3" />}
        <div className="mt-auto pt-3 border-t border-[var(--ghost)] flex items-center justify-between gap-2 font-mono text-[10px] font-bold tracking-widest">
          <div className="flex items-center gap-2 text-[var(--muted)]">
            {project.link && <span>LIVE</span>}
            {project.link && project.github && <span aria-hidden="true">·</span>}
            {project.github && <span>REPO</span>}
          </div>
          <span className="ml-auto text-[var(--muted)] group-hover:text-[var(--secondary)] transition-colors">
            INSPECT →
          </span>
        </div>
      </div>
    </>
  )

  if (href) {
    return (
      <Link href={href} className={className}>
        {body}
      </Link>
    )
  }

  return <div className={className}>{body}</div>
}
