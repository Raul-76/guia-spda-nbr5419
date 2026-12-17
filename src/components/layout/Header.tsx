import { Menu, Moon, Search, Sun, X, Zap } from 'lucide-react'

interface HeaderProps {
  dark: boolean
  onToggleDark: () => void
  onOpenSearch: () => void
  mobileMenuOpen: boolean
  onToggleMobileMenu: () => void
  onGoHome: () => void
}

export function Header({
  dark,
  onToggleDark,
  onOpenSearch,
  mobileMenuOpen,
  onToggleMobileMenu,
  onGoHome,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 h-14 border-b border-slate-200/90 bg-white/85 backdrop-blur-md dark:border-slate-800/90 dark:bg-slate-950/85">
      <div className="mx-auto flex h-full max-w-[1480px] items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 lg:hidden dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900"
          >
            {mobileMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>

          <button
            type="button"
            onClick={onGoHome}
            className="flex items-center gap-2.5 text-left group"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-amber-400 shadow-xs transition group-hover:scale-105 dark:bg-amber-400 dark:text-slate-950">
              <Zap className="h-4 w-4 fill-current" />
            </span>
            <div className="leading-tight">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
                  Guia Técnico SPDA
                </span>
                <span className="hidden rounded-md bg-blue-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-blue-700 ring-1 ring-blue-600/15 sm:inline-block dark:bg-blue-950/70 dark:text-blue-300 dark:ring-blue-400/20">
                  NBR 5419:2026
                </span>
              </div>
              <p className="hidden text-[11px] text-slate-500 sm:block dark:text-slate-400">
                Proteção contra Descargas Atmosféricas · 2ª Edição
              </p>
            </div>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex h-9 items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50/90 px-3 text-xs text-slate-500 transition hover:border-slate-300 hover:bg-slate-100 sm:w-72 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:bg-slate-900"
          >
            <Search className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <span className="hidden flex-1 truncate text-left sm:inline">
              Buscar Ks1, AD, esfera rolante, BEP...
            </span>
            <span className="sm:hidden">Buscar</span>
            <kbd className="hidden rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-500 sm:inline-block dark:border-slate-700 dark:bg-slate-950 dark:text-slate-400">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleDark}
            aria-label={dark ? 'Ativar modo claro' : 'Ativar modo escuro'}
            title={dark ? 'Ativar modo claro' : 'Ativar modo escuro'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  )
}
