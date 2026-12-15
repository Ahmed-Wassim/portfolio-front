interface PageHeaderProps {
  kicker?: string
  title: string
  action?: React.ReactNode
}

export function PageHeader({ kicker, title, action }: PageHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--ink)] pb-4 mb-6 sm:mb-8">
      <div>
        {kicker && (
          <p className="font-mono text-xs text-[var(--muted)] tracking-widest mb-1">
            {kicker}
          </p>
        )}
        <h1 className="font-mono font-black text-2xl tracking-tight">{title}</h1>
      </div>
      {action}
    </div>
  )
}
