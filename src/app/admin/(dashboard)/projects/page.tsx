"use client"

import { useState } from "react"
import Link from "next/link"
import { ExternalLink, Plus } from "lucide-react"
import useSWR, { useSWRConfig } from "swr"

import { PageHeader } from "@/components/admin/PageHeader"
import { DataList, Row, RowList } from "@/components/admin/DataList"
import { FilterTabs } from "@/components/admin/FilterTabs"
import { RowActions } from "@/components/admin/RowActions"
import { PlaceholderBlock } from "@/components/public/PlaceholderBlock"
import { TagList } from "@/components/public/Tags"
import { SearchInput, useListSearch } from "@/hooks/useListSearch"
import { useDeleteResource } from "@/hooks/useDeleteResource"
import {
  ADMIN_PROJECTS_KEY,
  DASHBOARD_KEY,
  deleteProject,
  swrFetcher,
  uploadUrl,
} from "@/lib/api"
import { formatLogDate } from "@/lib/utils"
import type { Project } from "@/types/api"

type ProjectFilter = "all" | "featured"

export default function AdminProjectsPage() {
  const { mutate: globalMutate } = useSWRConfig()
  const { data: projects, isLoading, error, mutate } = useSWR<Project[]>(
    ADMIN_PROJECTS_KEY,
    swrFetcher,
    { shouldRetryOnError: false },
  )

  const [filter, setFilter] = useState<ProjectFilter>("all")
  const allProjects = projects ?? []
  const featuredCount = allProjects.filter((p) => p.featured).length
  const byFilter =
    filter === "featured" ? allProjects.filter((p) => p.featured) : allProjects

  const { query, setQuery, inputRef, filtered } = useListSearch(byFilter, (p) => [
    p.title,
    p.description,
    ...p.tags,
  ])

  const { handleDelete, deletingId } = useDeleteResource<Project>({
    deleteFn: (row) => deleteProject(row.id),
    confirm: (p) => `Delete "${p.title}"? This cannot be undone.`,
    success: "Project deleted.",
    onDeleted: () => {
      mutate()
      globalMutate(DASHBOARD_KEY)
    },
  })

  return (
    <div className="p-4 sm:p-8">
      <PageHeader
        kicker="ADMIN"
        title="PROJECTS"
        action={
          <Link
            href="/admin/projects/new"
            className="btn-brutal btn-brutal-main focus-brutal inline-flex items-center gap-2"
          >
            <Plus size={14} aria-hidden="true" />
            NEW
          </Link>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <FilterTabs
          value={filter}
          onChange={setFilter}
          options={[
            { id: "all", label: "ALL", count: allProjects.length },
            { id: "featured", label: "FEATURED", count: featuredCount },
          ]}
        />
        <SearchInput
          inputRef={inputRef}
          value={query}
          onChange={setQuery}
          className="border-brutal bg-[var(--panel)] px-3 py-2 font-mono text-sm focus-brutal outline-none w-full sm:w-72"
        />
      </div>

      <DataList
        isLoading={isLoading}
        error={error}
        count={filtered.length}
        emptyLabel={
          query || filter !== "all"
            ? "No projects match your filter."
            : "No projects yet."
        }
      >
        <RowList>
          {filtered.map((project, i) => {
            const imgSrc = uploadUrl(project.image)
            return (
              <Row key={project.id} last={i === filtered.length - 1} className="flex flex-wrap sm:flex-nowrap items-center gap-3 sm:gap-4">
                <div className="hidden sm:block w-20 shrink-0">
                  {imgSrc ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={imgSrc}
                      alt=""
                      className="w-full aspect-video object-cover border-brutal bg-[var(--panel)]"
                    />
                  ) : (
                    <PlaceholderBlock aspect="aspect-video" seed={project.id} className="w-full" />
                  )}
                </div>
                <div className="flex-1 min-w-[8.5rem]">
                  <div className="flex items-center gap-2 flex-wrap">
                    {project.featured && (
                      <span className="border border-[#111111] bg-[var(--main)] px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-widest text-[#111111]">
                        FEATURED
                      </span>
                    )}
                    <p className="font-mono font-bold text-sm truncate">{project.title}</p>
                  </div>
                  <p className="font-mono text-xs text-[var(--muted)] mt-0.5">
                    {formatLogDate(project.created_at)}
                  </p>
                  {project.tags.length > 0 && <TagList tags={project.tags} className="mt-1.5" />}
                </div>
                <div className="ml-auto flex items-center gap-2 shrink-0">
                  <Link
                    href={`/projects/${project.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} on site`}
                    className="btn-brutal btn-brutal-panel focus-brutal p-1.5"
                  >
                    <ExternalLink size={13} aria-hidden="true" />
                  </Link>
                  <RowActions
                    editHref={`/admin/projects/${project.id}/edit`}
                    editLabel={`Edit ${project.title}`}
                    deleteLabel={`Delete ${project.title}`}
                    deleting={deletingId === project.id}
                    onDelete={() => handleDelete(project)}
                  />
                </div>
              </Row>
            )
          })}
        </RowList>
      </DataList>
    </div>
  )
}
