interface NormBadgeProps {
  children: string
  className?: string
}

export function NormBadge({ children, className = '' }: NormBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-md border border-slate-200 bg-slate-100/90 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-300 ${className}`}
    >
      {children}
    </span>
  )
}
