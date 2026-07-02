// src/pages/support/Support.tsx
import { useState } from 'react'
import { Clock, MessageSquare } from 'lucide-react'
import { PageHeader } from '../../components/ui/PageHeader'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { SearchInput } from '../../components/ui/SearchInput'
import { MOCK_TICKETS } from '../../utils/mockData'
import type { SupportTicket } from '../../types'
import { clsx } from 'clsx'

const STATUS_VARIANT: Record<SupportTicket['status'], 'red' | 'orange' | 'blue' | 'green' | 'gray'> = {
  new: 'red', open: 'orange', waiting: 'blue', resolved: 'green', closed: 'gray',
}
const PRI_VARIANT: Record<SupportTicket['priority'], 'red' | 'orange' | 'blue' | 'gray'> = {
  urgent: 'red', high: 'orange', normal: 'blue', low: 'gray',
}

function slaColor(iso?: string) {
  if (!iso) return 'text-gray-500'
  const diff = new Date(iso).getTime() - Date.now()
  if (diff < 0) return 'text-danger'
  if (diff < 3_600_000) return 'text-warning'
  return 'text-green-cta'
}

function slaLabel(iso?: string) {
  if (!iso) return '—'
  const diff = new Date(iso).getTime() - Date.now()
  if (diff < 0) return 'Overdue'
  const h = Math.floor(diff / 3_600_000)
  const m = Math.floor((diff % 3_600_000) / 60000)
  return h > 0 ? `${h}h ${m}m` : `${m}m`
}

export default function Support() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<SupportTicket['status'] | 'all'>('all')
  const [selected, setSelected] = useState<SupportTicket | null>(null)

  const filtered = MOCK_TICKETS.filter(t => {
    const matchSearch = !search || [t.riderName, t.subject].some(f => f.toLowerCase().includes(search.toLowerCase()))
    const matchStatus = statusFilter === 'all' || t.status === statusFilter
    return matchSearch && matchStatus
  })

  return (
    <div>
      <PageHeader title="Support" subtitle="Shared inbox" />

      <div className="flex flex-wrap gap-3 mb-4">
        <SearchInput value={search} onChange={setSearch} placeholder="Rider or subject…" />
        <div className="flex gap-1.5 flex-wrap">
          {(['all','new','open','waiting','resolved','closed'] as const).map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={clsx('px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors',
                statusFilter === s ? 'bg-green-cta text-white' : 'bg-bg-elevated text-gray-400 hover:text-white')}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
        {/* Queue */}
        <div className={clsx('space-y-2', selected ? 'xl:col-span-2' : 'xl:col-span-5')}>
          {filtered.map(t => (
            <div key={t.id} onClick={() => setSelected(t)}
              className={clsx(
                'bg-bg-card border rounded-xl px-4 py-3 cursor-pointer transition-colors hover:border-white/15',
                selected?.id === t.id ? 'border-green-cta/40' : 'border-white/5'
              )}>
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <p className="text-white text-sm font-medium truncate flex-1">{t.subject}</p>
                <Badge label={t.status} variant={STATUS_VARIANT[t.status]} />
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-400 flex-wrap">
                <span>{t.riderName}</span>
                <Badge label={t.priority} variant={PRI_VARIANT[t.priority]} />
                {t.assigneeName && <span className="text-gray-500">→ {t.assigneeName}</span>}
                <span className={clsx('flex items-center gap-1 ml-auto', slaColor(t.slaDueAt))}>
                  <Clock size={11} /> {slaLabel(t.slaDueAt)}
                </span>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="bg-bg-card border border-white/5 rounded-xl py-12 text-center text-gray-500 text-sm">
              No tickets found
            </div>
          )}
        </div>

        {/* Ticket detail */}
        {selected && (
          <div className="xl:col-span-3 bg-bg-card border border-white/5 rounded-xl flex flex-col" style={{ maxHeight: 600 }}>
            <div className="px-5 py-4 border-b border-white/5 flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <h3 className="text-white text-sm font-semibold truncate">{selected.subject}</h3>
                <p className="text-gray-400 text-xs mt-0.5">{selected.riderName} · {selected.source.replace('_', ' ')}</p>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <Button size="sm" variant="secondary">Refund wallet</Button>
                <Button size="sm" variant="primary">Resolve</Button>
              </div>
            </div>

            {/* Thread */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {selected.messages.map(m => (
                <div key={m.id} className={clsx('flex gap-3', m.authorType === 'staff' && 'flex-row-reverse')}>
                  <div className={clsx(
                    'w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 mt-1',
                    m.authorType === 'rider' ? 'bg-green-cta/20 text-green-cta' : 'bg-bg-elevated text-gray-300'
                  )}>
                    {(m.authorName ?? 'S').slice(0, 1)}
                  </div>
                  <div className={clsx('max-w-[75%]', m.authorType === 'staff' && 'items-end flex flex-col')}>
                    <p className="text-gray-400 text-[10px] mb-1">{m.authorName ?? 'System'}</p>
                    <div className={clsx(
                      'px-4 py-2.5 rounded-xl text-sm',
                      m.authorType === 'rider' ? 'bg-bg-elevated text-white' : 'bg-green-cta/10 text-white'
                    )}>
                      {m.body}
                    </div>
                    <p className="text-gray-600 text-[10px] mt-1">{new Date(m.at).toLocaleString('en-KE')}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Reply */}
            <div className="p-4 border-t border-white/5 flex gap-2">
              <input type="text" placeholder="Type a reply…"
                className="flex-1 px-4 py-2.5 bg-bg-elevated border border-white/10 rounded-xl text-white text-sm placeholder-gray-500 focus:outline-none focus:border-green-cta/40" />
              <Button variant="primary" size="sm"><MessageSquare size={13} /> Send</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
