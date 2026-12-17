import { ArrowLeft, ArrowRight } from 'lucide-react'
import { MODULES, type ModuleId } from '../../data/navigation'

interface PrevNextNavProps {
  activeModule: ModuleId
  onSelectModule: (moduleId: ModuleId) => void
}

export function PrevNextNav({ activeModule, onSelectModule }: PrevNextNavProps) {
  const idx = MODULES.findIndex((m) => m.id === activeModule)
  const prev = idx > 0 ? MODULES[idx - 1] : null
  const next = idx < MODULES.length - 1 ? MODULES[idx + 1] : null

  return (
    <nav
      aria-label="Navegação entre módulos"
      className="mt-14 grid gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2 dark:border-slate-800"
    >
      {prev ? (
        <button
          type="button"
          onClick={() => onSelectModule(prev.id)}
          className="group flex flex-col items-start rounded-xl border border-slate-200 bg-white p-4 text-left transition hover:border-blue-400 hover:bg-blue-50/30 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-blue-600 dark:hover:bg-blue-950/30"
        >
          <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            Anterior
          </span>
          <span className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
            {prev.title}
          </span>
          <span className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
            {prev.normRef}
          </span>
        </button>
      ) : (
        <div />
      )}

      {next && (
        <button
          type="button"
          onClick={() => onSelectModule(next.id)}
          className="group flex flex-col items-end rounded-xl border border-slate-200 bg-white p-4 text-right transition hover:border-blue-400 hover:bg-blue-50/30 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-blue-600 dark:hover:bg-blue-950/30"
        >
          <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
            Próximo
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
          <span className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
            {next.title}
          </span>
          <span className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
            {next.normRef}
          </span>
        </button>
      )}
    </nav>
  )
}
