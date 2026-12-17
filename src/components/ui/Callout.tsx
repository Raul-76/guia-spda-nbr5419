import type { ReactNode } from 'react'
import { AlertTriangle, BookOpen, Lightbulb } from 'lucide-react'

export type CalloutVariant = 'nota' | 'atencao' | 'dica'

interface CalloutProps {
  variant: CalloutVariant
  title?: string
  normRef?: string
  children: ReactNode
}

const STYLES: Record<
  CalloutVariant,
  {
    wrapper: string
    iconColor: string
    titleColor: string
    defaultTitle: string
    Icon: typeof BookOpen
  }
> = {
  nota: {
    wrapper:
      'border-blue-200/90 bg-blue-50/60 dark:border-blue-900/70 dark:bg-blue-950/30',
    iconColor: 'text-blue-600 dark:text-blue-400',
    titleColor: 'text-blue-950 dark:text-blue-200',
    defaultTitle: 'Nota Normativa',
    Icon: BookOpen,
  },
  atencao: {
    wrapper:
      'border-amber-200/90 bg-amber-50/70 dark:border-amber-900/70 dark:bg-amber-950/30',
    iconColor: 'text-amber-600 dark:text-amber-400',
    titleColor: 'text-amber-950 dark:text-amber-200',
    defaultTitle: 'Atenção / Erro Comum',
    Icon: AlertTriangle,
  },
  dica: {
    wrapper:
      'border-emerald-200/90 bg-emerald-50/60 dark:border-emerald-900/70 dark:bg-emerald-950/30',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    titleColor: 'text-emerald-950 dark:text-emerald-200',
    defaultTitle: 'Dica de Projeto',
    Icon: Lightbulb,
  },
}

export function Callout({ variant, title, normRef, children }: CalloutProps) {
  const cfg = STYLES[variant]
  const Icon = cfg.Icon

  return (
    <aside
      className={`my-5 rounded-xl border px-4 py-3.5 text-[0.92rem] leading-relaxed ${cfg.wrapper}`}
    >
      <div className="flex items-start gap-3">
        <Icon className={`mt-0.5 h-4.5 w-4.5 shrink-0 ${cfg.iconColor}`} />
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className={`font-semibold tracking-tight ${cfg.titleColor}`}>
              {title ?? cfg.defaultTitle}
            </span>
            {normRef && (
              <span className="rounded-md bg-white/80 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600 ring-1 ring-slate-900/10 dark:bg-slate-900/70 dark:text-slate-300 dark:ring-white/10">
                {normRef}
              </span>
            )}
          </div>
          <div className="text-slate-700 dark:text-slate-300 [&>p+p]:mt-2">{children}</div>
        </div>
      </div>
    </aside>
  )
}
