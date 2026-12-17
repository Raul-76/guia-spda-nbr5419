import { useState } from 'react'
import { Check, Link2 } from 'lucide-react'
import { NormBadge } from './NormBadge'

interface SectionHeadingProps {
  id: string
  level?: 2 | 3
  title: string
  normRef?: string
}

export function SectionHeading({
  id,
  level = 2,
  title,
  normRef,
}: SectionHeadingProps) {
  const [copied, setCopied] = useState(false)

  const copyAnchor = () => {
    const url = `${window.location.origin}${window.location.pathname}#${id}`
    navigator.clipboard?.writeText(url).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  if (level === 3) {
    return (
      <div
        id={id}
        className="group mt-8 mb-3 flex flex-wrap items-center gap-2.5 scroll-mt-24"
      >
        <h3 className="text-[1.15rem] font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          {title}
        </h3>
        {normRef && <NormBadge>{normRef}</NormBadge>}
        <button
          type="button"
          onClick={copyAnchor}
          aria-label="Copiar link desta subseção"
          className="rounded p-1 text-slate-400 opacity-0 transition group-hover:opacity-100 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Link2 className="h-3.5 w-3.5" />}
        </button>
      </div>
    )
  }

  return (
    <div
      id={id}
      className="group mt-12 mb-4 border-b border-slate-200/90 pb-2.5 scroll-mt-24 dark:border-slate-800"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h2 className="text-[1.45rem] font-bold tracking-tight text-slate-900 dark:text-white">
            {title}
          </h2>
          <button
            type="button"
            onClick={copyAnchor}
            aria-label="Copiar link desta seção"
            className="rounded p-1 text-slate-400 opacity-0 transition group-hover:opacity-100 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Link2 className="h-4 w-4" />}
          </button>
        </div>
        {normRef && <NormBadge>{normRef}</NormBadge>}
      </div>
    </div>
  )
}
