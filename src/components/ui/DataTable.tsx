// src/components/ui/DataTable.tsx
import { useState } from 'react'
import { ChevronUp, ChevronDown } from 'lucide-react'
import { clsx } from 'clsx'

export interface Column<T> {
  key: string
  header: string
  render: (row: T) => React.ReactNode
  sortable?: boolean
  width?: string
  /** Hide this column on mobile — it'll still appear in the card view detail */
  hideOnMobile?: boolean
  /** Mark as the primary column shown in the mobile card title */
  mobileTitle?: boolean
}

interface DataTableProps<T> {
  columns: Column<T>[]
  data: T[]
  rowKey: (row: T) => string
  onRowClick?: (row: T) => void
  emptyMessage?: string
}

export function DataTable<T>({ columns, data, rowKey, onRowClick, emptyMessage = 'No results' }: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null)
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')

  const handleSort = (key: string) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('asc') }
  }

  const visibleDesktop = columns
  const titleCol = columns.find(c => c.mobileTitle) ?? columns[0]
  const detailCols = columns.filter(c => c !== titleCol && !c.hideOnMobile)

  return (
    <>
      {/* ── Desktop table (md+) ── */}
      <div className="hidden md:block overflow-x-auto rounded-xl border border-[var(--border)]">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border)]">
              {visibleDesktop.map(col => (
                <th key={col.key}
                  className={clsx(
                    'px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider whitespace-nowrap',
                    col.sortable && 'cursor-pointer select-none hover:text-[var(--text-primary)] transition-colors'
                  )}
                  style={col.width ? { width: col.width } : {}}
                  onClick={() => col.sortable && handleSort(col.key)}
                >
                  <span className="flex items-center gap-1">
                    {col.header}
                    {col.sortable && (
                      <span className="flex flex-col -space-y-1">
                        <ChevronUp size={10} className={sortKey === col.key && sortDir === 'asc' ? 'text-gold' : 'text-gray-600'} />
                        <ChevronDown size={10} className={sortKey === col.key && sortDir === 'desc' ? 'text-gold' : 'text-gray-600'} />
                      </span>
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-12 text-center text-gray-500">{emptyMessage}</td>
              </tr>
            ) : (
              data.map(row => (
                <tr key={rowKey(row)} onClick={() => onRowClick?.(row)}
                  className={clsx(
                    'border-b border-[var(--border)] last:border-0 transition-colors',
                    onRowClick && 'cursor-pointer hover:bg-[var(--surface)]'
                  )}>
                  {columns.map(col => (
                    <td key={col.key} className="px-4 py-3 whitespace-nowrap">
                      {col.render(row)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ── Mobile card list (< md) ── */}
      <div className="md:hidden space-y-2">
        {data.length === 0 ? (
          <div className="text-center py-10 text-gray-500 text-sm">{emptyMessage}</div>
        ) : (
          data.map(row => (
            <div key={rowKey(row)}
              onClick={() => onRowClick?.(row)}
              className={clsx(
                'bg-[var(--bg-card)] border border-[var(--border)] rounded-xl px-4 py-3',
                onRowClick && 'cursor-pointer active:bg-[var(--surface)]'
              )}>
              {/* Primary field */}
              <div className="mb-2">{titleCol.render(row)}</div>
              {/* Detail rows */}
              <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
                {detailCols.map(col => (
                  <div key={col.key}>
                    <p className="text-gray-500 text-[10px] uppercase tracking-wider mb-0.5">{col.header}</p>
                    <div className="text-xs">{col.render(row)}</div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </>
  )
}
