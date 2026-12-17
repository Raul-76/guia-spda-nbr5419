import { List } from 'lucide-react'
import type { ModuleConfig } from '../../data/navigation'

interface TableOfContentsProps {
  moduleConfig: ModuleConfig
  activeSection: string
  onNavigateSection: (sectionId: string) => void
}

export function TableOfContents({
  moduleConfig,
  activeSection,
  onNavigateSection,
}: TableOfContentsProps) {
  return (
    <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-64 shrink-0 overflow-y-auto px-4 py-7 xl:block">
      <div className="mb-3 flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
        <List className="h-3.5 w-3.5" />
        Nesta página
      </div>

      <ul className="space-y-1 border-l border-slate-200 dark:border-slate-800">
        {moduleConfig.sections.map((sec) => {
          const isActive = activeSection === sec.id
          return (
            <li key={sec.id}>
              <button
                type="button"
                onClick={() => onNavigateSection(sec.id)}
                className={`-ml-px block w-full border-l-2 py-1 text-left text-[0.78rem] leading-snug transition ${
                  sec.level === 3 ? 'pl-5 text-[0.74rem]' : 'pl-3'
                } ${
                  isActive
                    ? 'border-blue-600 font-semibold text-blue-700 dark:border-blue-400 dark:text-blue-300'
                    : 'border-transparent text-slate-500 hover:border-slate-400 hover:text-slate-900 dark:text-slate-400 dark:hover:border-slate-600 dark:hover:text-slate-200'
                }`}
              >
                {sec.title}
              </button>
            </li>
          )
        })}
      </ul>

      <div className="mt-7 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase dark:text-slate-500">
          Referência do módulo
        </div>
        <div className="mt-1 font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">
          {moduleConfig.normRef}
        </div>
        <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
          Todas as fórmulas, símbolos e tabelas possuem citação direta da norma vigente (2ª edição,
          março/2026).
        </p>
      </div>
    </aside>
  )
}
