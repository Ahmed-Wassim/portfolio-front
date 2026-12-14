"use client"

import { cn } from "@/lib/utils"

export interface FilterTabOption<T extends string> {
  id: T
  label: string
  count?: number
}

interface FilterTabsProps<T extends string> {
  options: FilterTabOption<T>[]
  value: T
  onChange: (value: T) => void
  className?: string
}

/** Shared status/category filter tabs for admin index pages. */
export function FilterTabs<T extends string>({
  options,
  value,
  onChange,
  className,
}: FilterTabsProps<T>) {
  return (
    <div role="tablist" className={cn("flex flex-wrap items-center gap-2", className)}>
      {options.map((opt) => {
        const active = opt.id === value
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.id)}
            className={cn(
              "border-2 border-[var(--ink)] px-2.5 py-1 font-mono text-xs font-bold tracking-widest focus-brutal transition-all",
              active
                ? "bg-[var(--ink)] text-[var(--bg)] translate-x-[2px] translate-y-[2px] shadow-none"
                : "bg-[var(--panel)] text-[var(--ink)] shadow-[2px_2px_0_var(--ink)] hover:bg-[var(--main)] hover:text-[#111111]"
            )}
          >
            {opt.label}
            {opt.count !== undefined && (
              <span className={cn("ml-1.5", active ? "opacity-75" : "text-[var(--muted)]")}>
                {opt.count}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
