"use client"

import { useEffect, useSyncExternalStore } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { getToken, setUnauthorizedHandler } from "@/lib/api"
import { PageLoader } from "@/components/ui/PageLoader"

type AuthState = "unknown" | "authed" | "rejected"

const getSnapshot = (): AuthState => (getToken() ? "authed" : "rejected")

const getServerSnapshot = (): AuthState => "unknown"

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange)
  return () => window.removeEventListener("storage", onChange)
}

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const auth = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  useEffect(() => {
    if (auth === "rejected") {
      router.replace("/admin/login")
      return
    }
    if (auth === "unknown") return

    setUnauthorizedHandler(() => {
      toast.error("Session expired. Please log in again.")
      router.replace("/admin/login")
    })

    return () => setUnauthorizedHandler(null)
  }, [auth, router])

  if (auth !== "authed") return <PageLoader />

  return <>{children}</>
}
