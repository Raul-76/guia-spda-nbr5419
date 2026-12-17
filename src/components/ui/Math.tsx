import { useMemo } from 'react'
import katex from 'katex'

interface MathProps {
  /** Expressão LaTeX a ser renderizada pelo KaTeX */
  tex: string
  /** true para equação destacada em bloco; false (padrão) para inline */
  block?: boolean
  /** Rótulo opcional da equação (ex.: "Eq. A.1 — NBR 5419-2:2026") */
  label?: string
  className?: string
}

export function Math({ tex, block = false, label, className = '' }: MathProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: block,
        throwOnError: false,
        strict: false,
      })
    } catch {
      return tex
    }
  }, [tex, block])

  if (block) {
    return (
      <div
        className={`my-5 rounded-xl border border-slate-200/90 bg-slate-50/75 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/60 ${className}`}
      >
        <div
          className="overflow-x-auto text-center"
          dangerouslySetInnerHTML={{ __html: html }}
        />
        {label && (
          <div className="mt-1.5 border-t border-slate-200/70 pt-1.5 text-right font-mono text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
            {label}
          </div>
        )}
      </div>
    )
  }

  return (
    <span
      className={`inline-block align-baseline ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
