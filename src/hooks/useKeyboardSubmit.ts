"use client"

import { useEffect, type RefObject } from "react"

export function useKeyboardSubmit(formRef: RefObject<HTMLFormElement | null>) {
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        const form = formRef.current
        if (form && form.contains(document.activeElement)) {
          e.preventDefault()
          form.requestSubmit()
        }
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [formRef])
}
