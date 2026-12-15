"use client"

import { useState } from "react"
import { Check, ChevronDown, ChevronUp, Copy, Mail } from "lucide-react"
import { toast } from "sonner"
import useSWR, { useSWRConfig } from "swr"

import { PageHeader } from "@/components/admin/PageHeader"
import { DataList, RowList } from "@/components/admin/DataList"
import { FilterTabs } from "@/components/admin/FilterTabs"
import { SearchInput, useListSearch } from "@/hooks/useListSearch"
import { formatLogDate, timeAgo } from "@/lib/utils"
import {
  ADMIN_MESSAGES_KEY,
  DASHBOARD_KEY,
  markMessageRead,
  swrFetcher,
} from "@/lib/api"
import type { Message } from "@/types/api"

type MessageFilter = "all" | "unread" | "read"

export default function AdminMessagesPage() {
  const { mutate: globalMutate } = useSWRConfig()
  const { data: messages, isLoading, error, mutate } = useSWR<Message[]>(
    ADMIN_MESSAGES_KEY,
    swrFetcher,
    { shouldRetryOnError: false },
  )

  const [filter, setFilter] = useState<MessageFilter>("all")
  const [expanded, setExpanded] = useState<number | null>(null)
  const [marking, setMarking] = useState<number | null>(null)
  const [copiedId, setCopiedId] = useState<number | null>(null)

  const allMessages = messages ?? []
  const unreadCount = allMessages.filter((m) => !m.is_read).length
  const readCount = allMessages.length - unreadCount

  const byStatus = allMessages.filter((m) => {
    if (filter === "unread") return !m.is_read
    if (filter === "read") return m.is_read
    return true
  })

  const { query, setQuery, inputRef, filtered } = useListSearch(byStatus, (m) => [
    m.name,
    m.email,
    m.subject,
    m.body,
  ])

  async function handleMarkRead(msg: Message) {
    if (msg.is_read) return
    setMarking(msg.id)

    // Optimistic: show it as read immediately, revert if the call fails.
    mutate(
      (current: Message[] | undefined) =>
        current?.map((m) => (m.id === msg.id ? { ...m, is_read: true } : m)),
      false,
    )

    const result = await markMessageRead(msg.id)
    setMarking(null)

    if (result.ok) {
      await Promise.all([mutate(), globalMutate(DASHBOARD_KEY)])
    } else {
      mutate(
        (current: Message[] | undefined) =>
          current?.map((m) => (m.id === msg.id ? { ...m, is_read: false } : m)),
        false,
      )
      toast.error(result.error || "Failed to mark as read.")
    }
  }

  async function handleCopyEmail(msg: Message) {
    try {
      await navigator.clipboard.writeText(msg.email)
      setCopiedId(msg.id)
      toast.success("Email copied.")
      setTimeout(() => setCopiedId((prev) => (prev === msg.id ? null : prev)), 1800)
    } catch {
      toast.error("Failed to copy email.")
    }
  }

  return (
    <div className="p-4 sm:p-8">
      <PageHeader kicker="ADMIN" title="MESSAGES" />

      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <FilterTabs
          value={filter}
          onChange={setFilter}
          options={[
            { id: "all", label: "ALL", count: allMessages.length },
            { id: "unread", label: "UNREAD", count: unreadCount },
            { id: "read", label: "READ", count: readCount },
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
            ? "No messages match your filter."
            : "No messages yet."
        }
      >
        <RowList>
          {filtered.map((msg, i) => {
            const isExpanded = expanded === msg.id
            return (
              <div
                key={msg.id}
                className={
                  (i === filtered.length - 1
                    ? ""
                    : "border-b-2 border-[var(--ink)] ") +
                  (!msg.is_read ? "bg-[var(--panel)]" : "")
                }
              >
                <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 px-4 py-3">
                  <span
                    aria-hidden="true"
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      msg.is_read
                        ? "bg-transparent border border-[var(--muted)]"
                        : "bg-[var(--danger)]"
                    }`}
                  />

                  <div className="flex-1 min-w-[8.5rem]">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span
                        className={`font-mono text-sm font-bold truncate ${
                          msg.is_read ? "text-[var(--muted)]" : ""
                        }`}
                      >
                        {msg.name}
                      </span>
                      <span className="font-mono text-xs text-[var(--muted)] truncate">
                        {msg.email}
                      </span>
                      <span
                        className="font-mono text-xs text-[var(--muted)] shrink-0"
                        title={formatLogDate(msg.created_at)}
                      >
                        {timeAgo(msg.created_at)}
                      </span>
                    </div>
                    <p
                      className={`font-mono text-xs truncate mt-0.5 ${
                        msg.is_read ? "text-[var(--muted)]" : "font-bold"
                      }`}
                    >
                      {msg.subject}
                    </p>
                  </div>

                  <div className="ml-auto flex items-center gap-2 shrink-0">
                    {!msg.is_read && (
                      <button
                        onClick={() => handleMarkRead(msg)}
                        disabled={marking === msg.id}
                        className="btn-brutal btn-brutal-panel focus-brutal text-xs px-2 py-1 disabled:opacity-50"
                      >
                        MARK READ
                      </button>
                    )}
                    <button
                      onClick={() => setExpanded(isExpanded ? null : msg.id)}
                      className="btn-brutal btn-brutal-panel focus-brutal p-1.5"
                      aria-label={isExpanded ? "Collapse" : "Expand"}
                      aria-expanded={isExpanded}
                    >
                      {isExpanded ? (
                        <ChevronUp size={13} aria-hidden="true" />
                      ) : (
                        <ChevronDown size={13} aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="border-t-2 border-[var(--ink)] px-4 py-4 bg-[var(--bg)] space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-xs text-[var(--muted)] tracking-widest">
                        RECEIVED {formatLogDate(msg.created_at)}
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopyEmail(msg)}
                          className="btn-brutal btn-brutal-panel focus-brutal text-xs px-2.5 py-1 inline-flex items-center gap-1.5"
                        >
                          {copiedId === msg.id ? (
                            <Check size={12} className="text-[var(--success)]" aria-hidden="true" />
                          ) : (
                            <Copy size={12} aria-hidden="true" />
                          )}
                          {copiedId === msg.id ? "COPIED" : "COPY EMAIL"}
                        </button>
                        <a
                          href={`mailto:${msg.email}?subject=${encodeURIComponent(`Re: ${msg.subject}`)}`}
                          className="btn-brutal btn-brutal-main focus-brutal text-xs px-2.5 py-1 inline-flex items-center gap-1.5"
                        >
                          <Mail size={12} aria-hidden="true" />
                          REPLY
                        </a>
                      </div>
                    </div>
                    <p className="font-sans text-sm leading-relaxed whitespace-pre-wrap">
                      {msg.body}
                    </p>
                  </div>
                )}
              </div>
            )
          })}
        </RowList>
      </DataList>
    </div>
  )
}
