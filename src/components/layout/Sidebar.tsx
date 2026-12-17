import { ChevronRight, FileText } from 'lucide-react'
import { MODULES, type ModuleId } from '../../data/navigation'

interface SidebarProps {
  activeModule: ModuleId
  activeSection: string
  onSelectModule: (moduleId: ModuleId, sectionId?: string) => void
  mobileOpen: boolean
  onCloseMobile: () => void
}

export function Sidebar({
  activeModule,
  activeSection,
  onSelectModule,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const navContent = (
    <nav aria-label="Navegação dos módulos" className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto px-3 py-5">
        <p className="mb-3 px-2.5 text-[11px] font-semibold tracking-wider text-slate-400 uppercase dark:text-slate-500">
          Documentação Técnica
        </p>

        <ul className="space-y-1.5">
          {MODULES.map((mod) => {
            const isActive = mod.id === activeModule
            return (
              <li key={mod.id}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectModule(mod.id)
                    onCloseMobile()
                  }}
                  className={`group flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-xs dark:bg-slate-100 dark:text-slate-950'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900'
                  }`}
                >
                  <span
                    className={`mt-0.5 rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                      isActive
                        ? 'bg-white/15 text-amber-300 dark:bg-slate-900/15 dark:text-slate-900'
                        : 'bg-slate-200/80 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {mod.code}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[0.84rem] leading-snug font-semibold">
                      {mod.shortTitle}
                    </div>
                    <div
                      className={`mt-0.5 font-mono text-[10px] ${
                        isActive
                          ? 'text-slate-300 dark:text-slate-600'
                          : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      {mod.normRef}
                    </div>
                  </div>
                  <ChevronRight
                    className={`mt-1 h-3.5 w-3.5 shrink-0 transition-transform ${
                      isActive ? 'rotate-90 opacity-90' : 'opacity-40 group-hover:opacity-80'
                    }`}
                  />
                </button>

                {isActive && (
                  <ul className="mt-1.5 ml-3.5 space-y-0.5 border-l border-slate-200 pl-3 dark:border-slate-800">
                    {mod.sections.map((sec) => {
                      const isSecActive = activeSection === sec.id
                      return (
                        <li key={sec.id}>
                          <button
                            type="button"
                            onClick={() => {
                              onSelectModule(mod.id, sec.id)
                              onCloseMobile()
                            }}
                            className={`block w-full rounded-md px-2 py-1.5 text-left text-[0.78rem] leading-snug transition ${
                              sec.level === 3 ? 'pl-4 text-[0.74rem]' : ''
                            } ${
                              isSecActive
                                ? 'bg-blue-50 font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-100'
                            }`}
                          >
                            {sec.title}
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </li>
            )
          })}
        </ul>
      </div>

      <div className="border-t border-slate-200/80 p-3.5 dark:border-slate-800/80">
        <div className="rounded-lg border border-slate-200/80 bg-slate-50/80 p-3 text-[11px] leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
          <div className="mb-1 flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200">
            <FileText className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
            Fonte Única da Verdade
          </div>
          Conteúdo 100% fundamentado nas 4 partes da{' '}
          <strong className="font-semibold text-slate-800 dark:text-slate-200">
            ABNT NBR 5419:2026
          </strong>{' '}
          (2ª edição, 10.03.2026).
        </div>
      </div>
    </nav>
  )

  return (
    <>
      {/* Desktop fixed sidebar */}
      <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-72 shrink-0 border-r border-slate-200/90 bg-white lg:block dark:border-slate-800/90 dark:bg-slate-950">
        {navContent}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <aside className="fixed inset-y-0 left-0 w-80 max-w-[85vw] border-r border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-950">
            {navContent}
          </aside>
        </div>
      )}
    </>
  )
}
