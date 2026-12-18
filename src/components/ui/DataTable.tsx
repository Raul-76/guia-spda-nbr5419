import type { ReactNode } from 'react'

interface DataTableProps {
  id?: string
  title?: string
  normRef: string
  headers: ReactNode[]
  rows: ReactNode[][]
  footnote?: ReactNode
  compact?: boolean
}

export function DataTable({
  id,
  title,
  normRef,
  headers,
  rows,
  footnote,
  compact = false,
}: DataTableProps) {
  return (
    <figure
      id={id}
      className="my-6 scroll-mt-24 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900/50"
    >
      {(title || normRef) && (
        <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/90 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900">
          {title && (
            <span className="text-[0.87rem] font-semibold text-slate-800 dark:text-slate-100">
              {title}
            </span>
          )}
          <span className="rounded-md bg-slate-200/75 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {normRef}
          </span>
        </figcaption>
      )}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-[0.85rem]">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/80">
              {headers.map((header, i) => (
                <th
                  key={i}
                  className={`${
                    compact ? 'px-3 py-2' : 'px-4 py-2.5'
                  } font-semibold text-slate-700 dark:text-slate-200`}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
            {rows.map((row, rowIdx) => (
              <tr
                key={rowIdx}
                className="transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
              >
                {row.map((cell, cellIdx) => (
                  <td
                    key={cellIdx}
                    className={`${
                      compact ? 'px-3 py-2' : 'px-4 py-2.5'
                    } align-top text-slate-700 dark:text-slate-300`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {footnote && (
        <div className="border-t border-slate-200/80 bg-slate-50/50 px-4 py-2 text-[0.78rem] leading-relaxed text-slate-500 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-400">
          {footnote}
        </div>
      )}
    </figure>
  )
}
