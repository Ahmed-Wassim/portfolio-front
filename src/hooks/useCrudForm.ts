"use client"

import { useEffect } from "react"
import {
  useForm,
  type DefaultValues,
  type FieldValues,
  type SubmitHandler,
  type UseFormReturn,
} from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { useSWRConfig } from "swr"
import type { z } from "zod"

import type { ApiResult } from "@/types/api"

type Failed<T> = Extract<ApiResult<T>, { ok: false }>

interface UseCrudFormOptions<TValues extends FieldValues, TInput, TResult> {
  /* eslint-disable @typescript-eslint/no-explicit-any */
  schema: z.ZodType<TValues, any, any>
  /* eslint-enable @typescript-eslint/no-explicit-any */
  defaultValues: TValues
  create: (input: TInput) => Promise<ApiResult<TResult>>
  update: (id: number | undefined, input: TInput) => Promise<ApiResult<TResult>>
  editingId?: number
  toInput?: (values: TValues) => TInput
  listKeys: string[]
  redirectTo: string
  labels: { create: string; update: string }
  onError?: (result: Failed<TResult>) => boolean | void
}

export function useCrudForm<TValues extends FieldValues, TInput, TResult>({
  schema,
  defaultValues,
  create,
  update,
  editingId,
  toInput,
  listKeys,
  redirectTo,
  labels,
  onError,
}: UseCrudFormOptions<TValues, TInput, TResult>) {
  const router = useRouter()
  const { mutate } = useSWRConfig()

  const form = useForm<TValues>({
    resolver: zodResolver(schema),
    defaultValues: defaultValues as DefaultValues<TValues>,
  })

  const submit: SubmitHandler<TValues> = async (values) => {
    const input = toInput ? toInput(values) : (values as unknown as TInput)
    const isEdit = editingId !== undefined
    const result = isEdit ? await update(editingId, input) : await create(input)

    if (result.ok) {
      toast.success(isEdit ? labels.update : labels.create)
      await Promise.all(listKeys.map((key) => mutate(key)))
      router.push(redirectTo)
      return
    }

    if (onError?.(result) === true) return
    toast.error(result.error || "Failed to save.")
  }

  return {
    form,
    submit: form.handleSubmit(submit as SubmitHandler<FieldValues>) as (
      e?: React.BaseSyntheticEvent,
    ) => Promise<void>,
  }
}

export function useNextSort<TValues extends FieldValues>(
  form: Pick<UseFormReturn<TValues>, "reset">,
  field: string,
  nextSort: number,
  enabled: boolean,
) {
  useEffect(() => {
    if (enabled) {
      form.reset((prev: TValues) => ({ ...prev, [field]: nextSort }))
    }
  }, [nextSort, field, enabled, form])
}

export function useNextSortValue<T>(items: T[] | undefined, field: keyof T) {
  if (!items?.length) return 1
  return Math.max(...items.map((i) => Number(i[field]) || 0)) + 1
}
