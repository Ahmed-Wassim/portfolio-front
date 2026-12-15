"use client"

import { useState } from "react"
import Link from "next/link"
import { ExternalLink, Plus } from "lucide-react"
import useSWR, { useSWRConfig } from "swr"

import { PageHeader } from "@/components/admin/PageHeader"
import { DataList, Row, RowList } from "@/components/admin/DataList"
import { FilterTabs } from "@/components/admin/FilterTabs"
import { RowActions } from "@/components/admin/RowActions"
import { SearchInput, useListSearch } from "@/hooks/useListSearch"
import { useDeleteResource } from "@/hooks/useDeleteResource"
import { TagList } from "@/components/public/Tags"
import {
  ADMIN_ARTICLES_KEY,
  DASHBOARD_KEY,
  deleteArticle,
  swrFetcher,
} from "@/lib/api"
import { formatLogDate, readingTime } from "@/lib/utils"
import type { Article } from "@/types/api"

type ArticleFilter = "all" | "published" | "draft"

export default function AdminArticlesPage() {
  const { mutate: globalMutate } = useSWRConfig()
  const { data: articles, isLoading, error, mutate } = useSWR<Article[]>(
    ADMIN_ARTICLES_KEY,
    swrFetcher,
    { shouldRetryOnError: false },
  )

  const [filter, setFilter] = useState<ArticleFilter>("all")
  const allArticles = articles ?? []
  const publishedCount = allArticles.filter((a) => a.published).length
  const draftCount = allArticles.length - publishedCount

  const byFilter = allArticles.filter((a) => {
    if (filter === "published") return a.published
    if (filter === "draft") return !a.published
    return true
  })

  const { query, setQuery, inputRef, filtered } = useListSearch(byFilter, (a) => [
    a.title,
    a.slug,
    ...a.tags,
  ])

  const { handleDelete, deletingId } = useDeleteResource<Article>({
    deleteFn: (row) => deleteArticle(row.id),
    confirm: (a) => `Delete "${a.title}"? This cannot be undone.`,
    success: "Article deleted.",
    onDeleted: () => {
      mutate()
      globalMutate(DASHBOARD_KEY)
    },
  })

  return (
    <div className="p-4 sm:p-8">
      <PageHeader
        kicker="ADMIN"
        title="ARTICLES"
        action={
          <Link
            href="/admin/articles/new"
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
            { id: "all", label: "ALL", count: allArticles.length },
            { id: "published", label: "PUBLISHED", count: publishedCount },
            { id: "draft", label: "DRAFT", count: draftCount },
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
            ? "No articles match your filter."
            : "No articles yet."
        }
      >
        <RowList>
          {filtered.map((article, i) => (
            <Row key={article.id} last={i === filtered.length - 1} className="flex flex-wrap sm:flex-nowrap items-center gap-3 sm:gap-4">
              <div className="flex-1 min-w-[8.5rem]">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`font-mono text-[10px] font-bold tracking-widest px-1.5 py-0.5 border border-[var(--ink)] shrink-0 ${
                      article.published
                        ? "bg-[var(--bg)] text-[var(--success)]"
                        : "bg-[var(--main)] text-[#111111]"
                    }`}
                  >
                    {article.published ? "PUBLISHED" : "DRAFT"}
                  </span>
                  <span className="font-mono font-bold text-sm truncate">
                    {article.title}
                  </span>
                </div>
                <p className="font-mono text-xs text-[var(--muted)] truncate mt-0.5">
                  /{article.slug} · {formatLogDate(article.created_at)} · {readingTime(article.content)}
                </p>
                {article.tags.length > 0 && <TagList tags={article.tags} className="mt-1.5" />}
              </div>
              <div className="ml-auto flex items-center gap-2 shrink-0">
                {article.published && (
                  <Link
                    href={`/articles/${article.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${article.title} on site`}
                    className="btn-brutal btn-brutal-panel focus-brutal p-1.5"
                  >
                    <ExternalLink size={13} aria-hidden="true" />
                  </Link>
                )}
                <RowActions
                  editHref={`/admin/articles/${article.id}/edit`}
                  editLabel={`Edit ${article.title}`}
                  deleteLabel={`Delete ${article.title}`}
                  deleting={deletingId === article.id}
                  onDelete={() => handleDelete(article)}
                />
              </div>
            </Row>
          ))}
        </RowList>
      </DataList>
    </div>
  )
}
