import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Search, X } from 'lucide-react'
import { MODULES, SEARCH_INDEX, type ModuleId, type SearchEntry } from '../../data/navigation'

interface SearchModalProps {
  open: boolean
  onClose: () => void
  onSelectResult: (moduleId: ModuleId, sectionId: string) => void
}

function normalize(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

export function SearchModal({ open, onClose, onSelectResult }: SearchModalProps) {
  const [query, setQuery] = useState('')
  const [selectedIdx, setSelectedIdx] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const moduleNameMap = useMemo(() => {
    const map: Record<ModuleId, string> = {
      inicio: 'Início',
      'modulo-1': 'Módulo 1',
      'modulo-2': 'Módulo 2',
      'modulo-3': 'Módulo 3',
      'modulo-4': 'Módulo 4',
      'modulo-5': 'Módulo 5 · Captores',
      'modulo-6': 'Módulo 6 · DPS',
    }
    for (const m of MODULES) {
      map[m.id] = `${m.code} · ${m.shortTitle}`
    }
    return map
  }, [])

  const results = useMemo<SearchEntry[]>(() => {
    const q = normalize(query.trim())
    if (!q) return SEARCH_INDEX.slice(0, 10)
    const tokens = q.split(/\s+/).filter(Boolean)

    return SEARCH_INDEX.map((entry) => {
      const haystack = normalize(
        `${entry.title} ${entry.keywords.join(' ')} ${entry.snippet} ${entry.normRef}`,
      )
      const matchesAll = tokens.every((tok) => haystack.includes(tok))
      if (!matchesAll) return null

      let score = 0
      const normTitle = normalize(entry.title)
      for (const tok of tokens) {
        if (normTitle.includes(tok)) score += 10
        if (entry.keywords.some((k) => normalize(k) === tok)) score += 15
        else if (entry.keywords.some((k) => normalize(k).includes(tok))) score += 6
        if (normalize(entry.snippet).includes(tok)) score += 3
      }
      return { entry, score }
    })
      .filter((x): x is { entry: SearchEntry; score: number } => x !== null)
      .sort((a, b) => b.score - a.score)
      .map((x) => x.entry)
  }, [query])

  useEffect(() => {
    if (open) {
      setQuery('')
      setSelectedIdx(0)
      setTimeout(() => inputRef.current?.focus(), 20)
    }
  }, [open])

  useEffect(() => {
    setSelectedIdx(0)
  }, [query])

  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIdx((prev) => (results.length ? (prev + 1) % results.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIdx((prev) =>
          results.length ? (prev - 1 + results.length) % results.length : 0,
        )
      } else if (e.key === 'Enter' && results[selectedIdx]) {
        e.preventDefault()
        const hit = results[selectedIdx]
        onSelectResult(hit.moduleId, hit.sectionId)
        onClose()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, results, selectedIdx, onSelectResult, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24">
      <div
        className="fixed inset-0 bg-slate-950/55 backdrop-blur-xs"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Busca na documentação técnica"
        className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950"
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5 dark:border-slate-800">
          <Search className="h-4.5 w-4.5 text-slate-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar símbolos, fórmulas ou termos (ex.: Ks1, AD, esfera rolante, BEP, UP/F, l1, rS)..."
            className="flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-slate-200 px-2 py-0.5 font-mono text-[11px] text-slate-500 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-900"
          >
            ESC
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              Nenhum resultado encontrado para{' '}
              <span className="font-semibold text-slate-700 dark:text-slate-200">"{query}"</span>.
              Tente termos como <code className="text-blue-600 dark:text-blue-400">Ks1</code>,{' '}
              <code className="text-blue-600 dark:text-blue-400">AD</code>,{' '}
              <code className="text-blue-600 dark:text-blue-400">esfera rolante</code> ou{' '}
              <code className="text-blue-600 dark:text-blue-400">BEP</code>.
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((item, idx) => {
                const isSelected = idx === selectedIdx
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setSelectedIdx(idx)}
                      onClick={() => {
                        onSelectResult(item.moduleId, item.sectionId)
                        onClose()
                      }}
                      className={`flex w-full items-start justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition ${
                        isSelected
                          ? 'bg-blue-50 dark:bg-blue-950/60'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-900/70'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-slate-900 dark:text-white">
                            {item.title}
                          </span>
                          <span className="rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                            {moduleNameMap[item.moduleId]}
                          </span>
                        </div>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {item.snippet}
                        </p>
                        <div className="mt-1 font-mono text-[10px] text-blue-700 dark:text-blue-400">
                          {item.normRef}
                        </div>
                      </div>
                      <ArrowRight
                        className={`mt-1 h-4 w-4 shrink-0 transition ${
                          isSelected
                            ? 'translate-x-0.5 text-blue-600 dark:text-blue-400'
                            : 'text-slate-300 dark:text-slate-700'
                        }`}
                      />
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50/80 px-4 py-2 text-[11px] text-slate-500 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="rounded border border-slate-300 bg-white px-1 py-0.5 font-mono text-[10px] dark:border-slate-700 dark:bg-slate-950">
                ↑↓
              </kbd>{' '}
              navegar
            </span>
            <span>
              <kbd className="rounded border border-slate-300 bg-white px-1 py-0.5 font-mono text-[10px] dark:border-slate-700 dark:bg-slate-950">
                Enter
              </kbd>{' '}
              abrir seção
            </span>
          </div>
          <span>Sugestões: Ks1 · AD · NG · rS · esfera rolante · BEP · UP/F</span>
        </div>
      </div>
    </div>
  )
}
