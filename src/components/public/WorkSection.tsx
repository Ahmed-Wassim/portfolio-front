"use client"

import { useState } from "react"
import { site } from "@/config/site"
import { Section } from "@/components/ui/Section"
import { PlaceholderBlock } from "@/components/public/PlaceholderBlock"
import { ProjectCard } from "@/components/public/ProjectCard"
import { StatusPill } from "@/components/public/StatusPill"
import { TagFilter, collectTags } from "@/components/public/Tags"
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
                    <ProjectCard project={project} index={i} href={`/projects/${project.id}`} />
                  </Reveal>
                ))}
              </div>
            )}
          </>
        )}
    </Section>
  )
}
