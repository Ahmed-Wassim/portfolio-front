"use client"

import { useRouter } from "next/navigation"
import { Eye } from "lucide-react"
import type { ReactNode, RefObject } from "react"

interface FormShellProps {
  onSubmit: () => void
  isSubmitting: boolean
  submitLabel: string
  children: ReactNode
  formRef?: RefObject<HTMLFormElement | null>
  className?: string
  preview?: ReactNode
  previewLabel?: string
}

export function FormShell({
  onSubmit,
  isSubmitting,
  submitLabel,
  children,
  formRef,
  className = "space-y-5 max-w-xl",
  preview,
  previewLabel,
}: FormShellProps) {
  const router = useRouter()

  const actions = (
    <div className="flex gap-3 pt-2">
      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-brutal btn-brutal-ink focus-brutal disabled:opacity-50"
      >
        {isSubmitting ? "SAVING…" : submitLabel}
      </button>
      <button
        type="button"
        onClick={() => router.back()}
        className="btn-brutal btn-brutal-panel focus-brutal"
      >
        CANCEL
      </button>
    </div>
  )

  if (preview) {
    return (
      <form
        ref={formRef}
        onSubmit={onSubmit}
        noValidate
        className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] items-start"
      >
        <div className={className}>
          {children}
          {actions}
        </div>

        <aside className="border-brutal bg-[var(--panel)] lg:sticky lg:top-6">
          <div className="flex items-center justify-between border-b-2 border-[var(--ink)] bg-[var(--bg)] px-4 py-2.5">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-widest">
              <Eye size={13} aria-hidden="true" />
              LIVE PREVIEW
            </span>
            {previewLabel && (
              <span className="font-mono text-[10px] font-bold tracking-widest text-[var(--muted)]">
                {previewLabel}
              </span>
            )}
          </div>
          <div className="p-4">{preview}</div>
        </aside>
      </form>
    )
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className={className}>
      {children}
      {actions}
    </form>
  )
}
