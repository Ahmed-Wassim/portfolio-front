import { useState } from "react"
import { toast } from "sonner"

import type { ApiResult } from "@/types/api"

interface UseDeleteResourceOptions<T> {
  deleteFn: (row: T) => Promise<ApiResult<unknown>>
  confirm: (row: T) => string | null
  success: string
  onDeleted: () => void | Promise<unknown>
}

export function useDeleteResource<T extends { id: number }>({
  deleteFn,
  confirm,
  success,
  onDeleted,
}: UseDeleteResourceOptions<T>) {
  const [deletingId, setDeletingId] = useState<number | null>(null)

  async function handleDelete(row: T) {
    const message = confirm(row)
    if (message && !window.confirm(message)) return

    setDeletingId(row.id)
    try {
      const result = await deleteFn(row)
      if (result.ok) {
        toast.success(success)
        await onDeleted()
      } else {
        toast.error(result.error || "Delete failed.")
      }
    } finally {
      setDeletingId(null)
    }
  }

  return { handleDelete, deletingId }
}
