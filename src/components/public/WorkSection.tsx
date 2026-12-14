"use client"

import { useState } from "react"
import Link from "next/link"
import { site } from "@/config/site"
import { Section } from "@/components/ui/Section"
import { PlaceholderBlock } from "@/components/public/PlaceholderBlock"
import { ProjectImage } from "@/components/public/ProjectImage"
import { StatusPill } from "@/components/public/StatusPill"
import { TagFilter, TagList, collectTags } from "@/components/public/Tags"
import { Reveal } from "@/components/ui/Reveal"
import type { Project } from "@/types/api"

interface WorkSectionProps {
  projects: Project[] | null
  offline: boolean
}

function sortProjects(projects: Project[]): Project[] {
  return [...projects].sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  })
}

export function WorkSection({ projects, offline }: WorkSectionProps) {
  const [tag, setTag] = useState<string | null>(null)

  const sorted = projects ? sortProjects(projects) : []
  const allTags = collectTags(sorted)
  const visible = tag ? sorted.filter((p) => p.tags.includes(tag)) : sorted
  const isEmpty = sorted.length === 0

  return (
    <Section
      id="work"
      title="WORK"
      index="02"
      aside={
        offline && <StatusPill status="offline" label={site.statusOffline} />
      }
    >
      {isEmpty ? (
          <>
            <p className="font-mono text-xs text-[var(--muted)] mb-8 tracking-widest">
              {site.workEmpty}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[0, 1, 2].map((i) => (
                <Reveal key={i} delay={i * 80}>
                  <div className="border-brutal shadow-brutal bg-[var(--panel)]">
                    <PlaceholderBlock aspect="aspect-video" className="w-full" seed={i} />
                    <div className="p-4">
                      <div className="h-3 bg-[var(--ghost)] w-1/3 mb-2" />
                      <div className="h-5 bg-[var(--ghost)] w-3/4 mb-1" />
                      <div className="h-3 bg-[var(--ghost)] w-full" />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </>
        ) : (
          <>
            <TagFilter tags={allTags} active={tag} onChange={setTag} />

            {visible.length === 0 ? (
              <p className="font-mono text-xs text-[var(--muted)] tracking-widest">
                No projects tagged “{tag}”.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {visible.map((project, i) => (
                  <Reveal key={project.id} delay={i * 80} className="h-full">
                    <Link
                      href={`/projects/${project.id}`}
                      className="flex flex-col h-full border-brutal shadow-brutal bg-[var(--panel)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg transition-all focus-brutal group relative"
                    >
                      {project.featured && (
                        <span className="absolute right-3 top-3 z-10 border-2 border-[#111111] bg-[var(--main)] px-2 py-1 font-mono text-[10px] font-bold tracking-widest text-[#111111] shadow-[3px_3px_0_#111111]">
                          FEATURED
                        </span>
                      )}
                      <ProjectImage image={project.image} title={project.title} seed={project.id} />
                      <div className="p-4 flex flex-col flex-1">
                        <p className="font-mono text-xs text-[var(--muted)] tracking-widest mb-1">
                          {String(i + 1).padStart(2, "0")} /
                        </p>
                        <h3 className="font-mono font-bold text-sm tracking-tight line-clamp-2 group-hover:text-[var(--secondary)] transition-colors">
                          {project.title.toUpperCase()}
                        </h3>
                        <p className="font-sans text-xs text-[var(--muted)] mt-1 line-clamp-2">
                          {project.description}
                        </p>
                        {project.tags.length > 0 && (
                          <TagList tags={project.tags} className="mt-3" />
                        )}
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
                    </Link>
                  </Reveal>
                ))}
              </div>
            )}
          </>
        )}
    </Section>
  )
}
