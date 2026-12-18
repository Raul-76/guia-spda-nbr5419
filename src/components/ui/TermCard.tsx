import type { ReactNode } from 'react'
import { NormBadge } from './NormBadge'

export type TermCategory =
  | 'parametro'
  | 'arquitetura'
  | 'fonte'
  | 'dano'
  | 'perda'
  | 'np'
  | 'area'
  | 'evento'
  | 'fator'
  | 'probabilidade'
  | 'risco'
  | 'frequencia'
  | 'spda'
  | 'mps'

interface CategoryStyle {
  label: string
  border: string
  symbolBg: string
  tagBg: string
}

const CATEGORY_STYLES: Record<TermCategory, CategoryStyle> = {
  parametro: {
    label: 'Parâmetro da Descarga',
    border: 'border-l-sky-500 dark:border-l-sky-400',
    symbolBg: 'bg-sky-50 text-sky-900 ring-sky-200 dark:bg-sky-950/60 dark:text-sky-200 dark:ring-sky-800/80',
    tagBg: 'bg-sky-100/80 text-sky-800 dark:bg-sky-900/50 dark:text-sky-300',
  },
  arquitetura: {
    label: 'Conceito / Sistema',
    border: 'border-l-indigo-500 dark:border-l-indigo-400',
    symbolBg: 'bg-indigo-50 text-indigo-900 ring-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-200 dark:ring-indigo-800/80',
    tagBg: 'bg-indigo-100/80 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300',
  },
  fonte: {
    label: 'Fonte de Dano',
    border: 'border-l-amber-500 dark:border-l-amber-400',
    symbolBg: 'bg-amber-50 text-amber-900 ring-amber-200 dark:bg-amber-950/60 dark:text-amber-200 dark:ring-amber-800/80',
    tagBg: 'bg-amber-100/80 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300',
  },
  dano: {
    label: 'Tipo de Dano',
    border: 'border-l-orange-500 dark:border-l-orange-400',
    symbolBg: 'bg-orange-50 text-orange-900 ring-orange-200 dark:bg-orange-950/60 dark:text-orange-200 dark:ring-orange-800/80',
    tagBg: 'bg-orange-100/80 text-orange-800 dark:bg-orange-900/50 dark:text-orange-300',
  },
  perda: {
    label: 'Perda / Fator L',
    border: 'border-l-rose-500 dark:border-l-rose-400',
    symbolBg: 'bg-rose-50 text-rose-900 ring-rose-200 dark:bg-rose-950/60 dark:text-rose-200 dark:ring-rose-800/80',
    tagBg: 'bg-rose-100/80 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300',
  },
  np: {
    label: 'Nível de Proteção',
    border: 'border-l-violet-500 dark:border-l-violet-400',
    symbolBg: 'bg-violet-50 text-violet-900 ring-violet-200 dark:bg-violet-950/60 dark:text-violet-200 dark:ring-violet-800/80',
    tagBg: 'bg-violet-100/80 text-violet-800 dark:bg-violet-900/50 dark:text-violet-300',
  },
  area: {
    label: 'Área de Exposição',
    border: 'border-l-cyan-500 dark:border-l-cyan-400',
    symbolBg: 'bg-cyan-50 text-cyan-900 ring-cyan-200 dark:bg-cyan-950/60 dark:text-cyan-200 dark:ring-cyan-800/80',
    tagBg: 'bg-cyan-100/80 text-cyan-800 dark:bg-cyan-900/50 dark:text-cyan-300',
  },
  evento: {
    label: 'Eventos Perigosos (N)',
    border: 'border-l-blue-600 dark:border-l-blue-400',
    symbolBg: 'bg-blue-50 text-blue-900 ring-blue-200 dark:bg-blue-950/60 dark:text-blue-200 dark:ring-blue-800/80',
    tagBg: 'bg-blue-100/80 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
  },
  fator: {
    label: 'Fator / Coeficiente',
    border: 'border-l-teal-500 dark:border-l-teal-400',
    symbolBg: 'bg-teal-50 text-teal-900 ring-teal-200 dark:bg-teal-950/60 dark:text-teal-200 dark:ring-teal-800/80',
    tagBg: 'bg-teal-100/80 text-teal-800 dark:bg-teal-900/50 dark:text-teal-300',
  },
  probabilidade: {
    label: 'Probabilidade de Dano (P)',
    border: 'border-l-purple-500 dark:border-l-purple-400',
    symbolBg: 'bg-purple-50 text-purple-900 ring-purple-200 dark:bg-purple-950/60 dark:text-purple-200 dark:ring-purple-800/80',
    tagBg: 'bg-purple-100/80 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300',
  },
  risco: {
    label: 'Componente de Risco (R)',
    border: 'border-l-red-500 dark:border-l-red-400',
    symbolBg: 'bg-red-50 text-red-900 ring-red-200 dark:bg-red-950/60 dark:text-red-200 dark:ring-red-800/80',
    tagBg: 'bg-red-100/80 text-red-800 dark:bg-red-900/50 dark:text-red-300',
  },
  frequencia: {
    label: 'Frequência de Danos (F)',
    border: 'border-l-fuchsia-500 dark:border-l-fuchsia-400',
    symbolBg: 'bg-fuchsia-50 text-fuchsia-900 ring-fuchsia-200 dark:bg-fuchsia-950/60 dark:text-fuchsia-200 dark:ring-fuchsia-800/80',
    tagBg: 'bg-fuchsia-100/80 text-fuchsia-800 dark:bg-fuchsia-900/50 dark:text-fuchsia-300',
  },
  spda: {
    label: 'Projeto SPDA (Parte 3)',
    border: 'border-l-emerald-500 dark:border-l-emerald-400',
    symbolBg: 'bg-emerald-50 text-emerald-900 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-200 dark:ring-emerald-800/80',
    tagBg: 'bg-emerald-100/80 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300',
  },
  mps: {
    label: 'MPS / LEMP (Parte 4)',
    border: 'border-l-slate-600 dark:border-l-slate-400',
    symbolBg: 'bg-slate-100 text-slate-900 ring-slate-300 dark:bg-slate-800 dark:text-slate-100 dark:ring-slate-700',
    tagBg: 'bg-slate-200/80 text-slate-800 dark:bg-slate-800 dark:text-slate-300',
  },
}

interface TermCardProps {
  id?: string
  symbol: ReactNode
  title: string
  category?: TermCategory
  unit?: string
  normRef?: string
  formula?: ReactNode
  meaning: ReactNode
  howToGet?: ReactNode
  whenApplies?: ReactNode
  children?: ReactNode
}

export function TermCard({
  id,
  symbol,
  title,
  category = 'fator',
  unit,
  normRef,
  formula,
  meaning,
  howToGet,
  whenApplies,
  children,
}: TermCardProps) {
  const style = CATEGORY_STYLES[category]

  return (
    <article
      id={id}
      className={`scroll-mt-24 rounded-xl border border-slate-200/90 border-l-4 ${style.border} bg-white p-4 shadow-2xs transition-colors dark:border-slate-800 dark:bg-slate-900/50`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2.5">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <div
            className={`inline-flex min-w-[3.1rem] shrink-0 items-center justify-center rounded-lg px-2.5 py-1.5 text-center font-mono text-[0.95rem] font-bold ring-1 ${style.symbolBg}`}
          >
            {symbol}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className={`inline-flex items-center rounded px-1.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-wide ${style.tagBg}`}
              >
                {style.label}
              </span>
              {unit && (
                <span className="inline-flex items-center rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10.5px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                  Unidade: {unit}
                </span>
              )}
            </div>
            <h4 className="mt-1 text-[0.98rem] font-semibold leading-snug text-slate-900 dark:text-slate-100">
              {title}
            </h4>
          </div>
        </div>
        {normRef && <NormBadge className="shrink-0">{normRef}</NormBadge>}
      </div>

      {formula && (
        <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200/80 bg-slate-50/85 px-3 py-2 text-[0.9rem] text-slate-900 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-100">
          {formula}
        </div>
      )}

      <div className="mt-3 space-y-2 text-[0.89rem] leading-relaxed text-slate-700 dark:text-slate-300">
        <div>
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            O que é:{' '}
          </span>
          {meaning}
        </div>
        {howToGet && (
          <div>
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              Como determinar:{' '}
            </span>
            {howToGet}
          </div>
        )}
        {whenApplies && (
          <div>
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              Aplicação / observação normativa:{' '}
            </span>
            {whenApplies}
          </div>
        )}
        {children}
      </div>
    </article>
  )
}

export function TermList({
  children,
  columns = 1,
}: {
  children: ReactNode
  columns?: 1 | 2
}) {
  return (
    <div
      className={
        columns === 2
          ? 'my-5 grid gap-3.5 md:grid-cols-2'
          : 'my-5 space-y-3.5'
      }
    >
      {children}
    </div>
  )
}
