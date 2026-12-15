"use client"

import useSWR from "swr"

import { DASHBOARD_KEY, swrFetcher } from "@/lib/api"
import type { Dashboard } from "@/types/api"

export function useDashboard() {
  return useSWR<Dashboard>(DASHBOARD_KEY, swrFetcher, {
    refreshInterval: 30_000,
    shouldRetryOnError: false,
  })
}
