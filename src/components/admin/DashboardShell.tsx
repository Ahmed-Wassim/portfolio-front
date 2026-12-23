"use client"

import { Sidebar } from "@/components/admin/Sidebar"
import { useDashboard } from "@/hooks/useDashboard"

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const { data } = useDashboard()
  const unreadCount = data?.unread_messages ?? 0

  return (
    <div className="flex h-dvh overflow-hidden bg-[var(--bg)]">
      <Sidebar unreadCount={unreadCount} />

      <main id="main" className="relative h-full min-w-0 flex-1 overflow-y-auto overflow-x-hidden">
        {children}
      </main>
    </div>
  )
}
