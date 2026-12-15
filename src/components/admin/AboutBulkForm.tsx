"use client"

import { useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import useSWR, { useSWRConfig } from "swr"
import { toast } from "sonner"
import { ArrowDown, ArrowUp, Eye, Plus, Trash2 } from "lucide-react"

import { TextAreaField, TextField } from "@/components/ui/Field"
import { AboutParagraphs } from "@/components/ui/AboutParagraphs"
import { ADMIN_ABOUT_KEY, createAboutItems, swrFetcher } from "@/lib/api"
import type { AboutItem } from "@/types/api"

interface Row {
  key: string
  title: string
  content: string
}

let rowCounter = 0

function makeRow(): Row {
  rowCounter += 1
  return { key: `about-row-${rowCounter}`, title: "", content: "" }
}

export function AboutBulkForm() {
  const router = useRouter()
  const { mutate } = useSWRConfig()

  const [rows, setRows] = useState<Row[]>(() => [makeRow()])
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)

  const { data: items } = useSWR<AboutItem[]>(ADMIN_ABOUT_KEY, swrFetcher, {
    shouldRetryOnError: false,
  })

  const baseSort = useMemo(() => {
    if (!items?.length) return 1
    return Math.max(...items.map((item) => Number(item.sort) || 0)) + 1
  }, [items])

  const preview = rows.map((row) => row.content.trim()).filter(Boolean)

  function updateRow(key: string, patch: Partial<Row>) {
    setRows((prev) => prev.map((row) => (row.key === key ? { ...row, ...patch } : row)))
  }

  function addRow() {
    setRows((prev) => [...prev, makeRow()])
    setError("")
  }

  function removeRow(key: string) {
    setRows((prev) => (prev.length === 1 ? prev : prev.filter((row) => row.key !== key)))
  }

  function moveRow(index: number, direction: -1 | 1) {
    setRows((prev) => {
      const next = [...prev]
      const target = index + direction
      if (target < 0 || target >= next.length) return prev
      ;[next[index], next[target]] = [next[target], next[index]]
      return next
    })
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const filled = rows
      .map((row) => ({ title: row.title.trim(), content: row.content.trim() }))
      .filter((row) => row.content)

    if (filled.length === 0) {
      setError("Add at least one paragraph with content.")
      return
    }

    setError("")
    setSaving(true)

    const result = await createAboutItems(
      filled.map((row, i) => ({ ...row, sort: baseSort + i })),
    )

    setSaving(false)

    if (!result.ok) {
      toast.error(result.error || "Failed to save paragraphs.")
      return
    }

    toast.success(
      `${result.data.length} paragraph${result.data.length === 1 ? "" : "s"} created.`,
    )
    await mutate(ADMIN_ABOUT_KEY)
    router.push("/admin/about")
  }

  const submitLabel =
    preview.length > 0
      ? `CREATE ${preview.length} ${preview.length === 1 ? "PARAGRAPH" : "PARAGRAPHS"}`
      : "CREATE PARAGRAPHS"

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] items-start"
    >
      <div className="space-y-4">
        {rows.map((row, i) => (
          <div key={row.key} className="border-brutal bg-[var(--panel)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--ink)] bg-[var(--bg)] px-3 py-2">
              <span className="font-mono text-[10px] font-bold tracking-widest">
                PARAGRAPH {String(i + 1).padStart(2, "0")}
              </span>
              <div className="ml-auto flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => moveRow(i, -1)}
                  disabled={i === 0}
                  className="btn-brutal btn-brutal-panel focus-brutal p-1.5 disabled:opacity-40"
                  aria-label={`Move paragraph ${i + 1} up`}
                >
                  <ArrowUp size={13} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => moveRow(i, 1)}
                  disabled={i === rows.length - 1}
                  className="btn-brutal btn-brutal-panel focus-brutal p-1.5 disabled:opacity-40"
                  aria-label={`Move paragraph ${i + 1} down`}
                >
                  <ArrowDown size={13} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => removeRow(row.key)}
                  disabled={rows.length === 1}
                  className="btn-brutal focus-brutal p-1.5 bg-[var(--danger)] text-white disabled:opacity-40"
                  aria-label={`Remove paragraph ${i + 1}`}
                >
                  <Trash2 size={13} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="space-y-3 p-3">
              <TextField
                label="TITLE"
                hint="(optional)"
                disabled={saving}
                placeholder="e.g. Background"
                value={row.title}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  updateRow(row.key, { title: e.target.value })
                }
              />
              <TextAreaField
                label="CONTENT"
                rows={4}
                disabled={saving}
                placeholder="Write a paragraph about yourself…"
                value={row.content}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                  updateRow(row.key, { content: e.target.value })
                }
              />
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={addRow}
          className="btn-brutal btn-brutal-panel focus-brutal inline-flex w-full items-center justify-center gap-2"
        >
          <Plus size={14} aria-hidden="true" />
          ADD PARAGRAPH
        </button>

        {error && (
          <p className="error-brutal" role="alert">
            {error}
          </p>
        )}

        <div className="flex gap-3 pt-1">
          <button
            type="submit"
            disabled={saving}
            className="btn-brutal btn-brutal-ink focus-brutal disabled:opacity-50"
          >
            {saving ? "SAVING…" : submitLabel}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="btn-brutal btn-brutal-panel focus-brutal"
          >
            CANCEL
          </button>
        </div>
      </div>

      <aside className="border-brutal bg-[var(--panel)] lg:sticky lg:top-6">
        <div className="flex items-center justify-between border-b-2 border-[var(--ink)] bg-[var(--bg)] px-4 py-2.5">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-widest">
            <Eye size={13} aria-hidden="true" />
            LIVE PREVIEW
          </span>
          <span className="font-mono text-[10px] font-bold tracking-widest text-[var(--muted)]">
            PUBLIC /ABOUT
          </span>
        </div>
        <div className="p-4">
          {preview.length > 0 ? (
            <AboutParagraphs
              paragraphs={preview}
              animate={false}
              className="space-y-4 border-l-4 border-[var(--main)] pl-5"
            />
          ) : (
            <p className="font-mono text-xs text-[var(--muted)] tracking-widest">
              / PREVIEW EMPTY
            </p>
          )}
        </div>
      </aside>
    </form>
  )
}
