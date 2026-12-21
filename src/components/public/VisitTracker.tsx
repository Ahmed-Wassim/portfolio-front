"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"

import { apiBase } from "@/lib/http"

const SESSION_KEY = "portfolio_visit_session"
const LANDED_KEY = "portfolio_visit_landed"

function visitSessionID(): string {
  try {
    const existing = window.sessionStorage.getItem(SESSION_KEY)
    if (existing) return existing
    const created = crypto.randomUUID()
    window.sessionStorage.setItem(SESSION_KEY, created)
    return created
  } catch {
    return ""
  }
}

function landingReferrer(): string {
  try {
    if (window.sessionStorage.getItem(LANDED_KEY)) return ""
    window.sessionStorage.setItem(LANDED_KEY, "1")
  } catch {
    return ""
  }
  return document.referrer
}

export function VisitTracker() {
  const pathname = usePathname()
  const lastPath = useRef<string | null>(null)

  useEffect(() => {
    if (!pathname || lastPath.current === pathname) return
    lastPath.current = pathname

    const sessionID = visitSessionID()
    if (!sessionID) return

    const body = JSON.stringify({
      path: pathname,
      referrer: landingReferrer(),
      session_id: sessionID,
    })

    void fetch(`${apiBase()}/api/visits`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => {})
  }, [pathname])

  return null
}
