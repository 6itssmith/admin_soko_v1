// src/pages/support/Support.tsx
import { useState } from 'react'
import { Clock, MessageSquare, X } from 'lucide-react'
import { PageHeader } from '../../components/ui/PageHeader'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { SearchInput } from '../../components/ui/SearchInput'
import { MOCK_TICKETS } from '../../utils/mockData'
import type { SupportTicket } from '../../types'
import { clsx } from 'clsx'

const STATUS_V: Record<SupportTicket['status'],'red'|'orange'|'blue'|'green'|'gray'> = {
  new:'red', open:'orange', waiting:'blue', resolved:'green', closed:'gray',
}
const PRI_V: Record<SupportTicket['priority'],'red'|'orange'|'blue'|'gray'> = {
  urgent:'red', high:'orange', normal:'blue', low:'gray',
}
const slaColor = (iso?:string) => !iso?'text-gray-500': new Date(iso).getTime()-Date.now()<0?'text-danger': new Date(iso).getTime()-Date.now()<3_600_000?'text-warning':'text-green-cta'
const slaLabel = (iso?:string) => {
  if (!iso) return '—'
  const d = new Date(iso).getTime()-Date.now()
  if (d<0) return 'Overdue'
  const h = Math.floor(d/3_600_000), m = Math.floor((d%3_600_000)/60000)
  return h>0?`${h}h ${m}m`:`${m}m`
}

export default function Support() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<SupportTicket['status']|'all'>('all')
  const [selected, setSelected] = useState<SupportTicket|null>(null)

  const filtered = MOCK_TICKETS.filter(t => {
    const m = !search || [t.riderName,t.subject].some(f=>f.toLowerCase().includes(search.toLowerCase()))
    return m && (statusFilter==='all'||t.status===statusFilter)
  })

  return (
    <div>
      <PageHeader title="Support" subtitle="Shared inbox" />
      <div className="flex flex-wrap gap-2 mb-4">
        <SearchInput value={search} onChange={setSearch} placeholder="Rider or subject…" />
        <div className="flex gap-1.5 flex-wrap">
          {(['all','new','open','waiting','resolved','closed'] as const).map(s => (
            <button key={s} onClick={()=>setStatusFilter(s)}
              className={clsx('px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors',
                statusFilter===s?'bg-green-cta text-white':'bg-[var(--bg-elevated)] text-gray-400 hover:text-[var(--text-primary)]')}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
        {/* Queue */}
        <div className={clsx('space-y-2', selected?'xl:col-span-2':'xl:col-span-5')}>
          {filtered.map(t => (
            <div key={t.id} onClick={()=>setSelected(t)}
              className={clsx(
                'bg-[var(--bg-card)] border rounded-xl px-4 py-3 cursor-pointer transition-colors hover:border-[var(--border)]',
                selected?.id===t.id?'border-gold/40':'border-[var(--border)]'
              )}>
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <p className="text-[var(--text-primary)] text-sm font-medium truncate flex-1">{t.subject}</p>
                <Badge label={t.status} variant={STATUS_V[t.status]} />
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-400 flex-wrap">
                <span>{t.riderName}</span>
                <Badge label={t.priority} variant={PRI_V[t.priority]} />
                {t.assigneeName && <span className="text-gray-500 hidden sm:inline">→ {t.assigneeName}</span>}
                <span className={clsx('flex items-center gap-1 ml-auto', slaColor(t.slaDueAt))}>
                  <Clock size={11}/>{slaLabel(t.slaDueAt)}
                </span>
              </div>
            </div>
          ))}
          {filtered.length===0 && (
            <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl py-12 text-center text-gray-500 text-sm">
              No tickets found
            </div>
          )}
        </div>

        {/* Detail panel */}
        {selected && (
          <div className="xl:col-span-3 bg-[var(--bg-card)] border border-[var(--border)] rounded-xl flex flex-col" style={{maxHeight:580}}>
            <div className="px-4 py-3 border-b border-[var(--border)] flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <h3 className="text-[var(--text-primary)] text-sm font-semibold truncate">{selected.subject}</h3>
                <p className="text-gray-400 text-xs mt-0.5">{selected.riderName} · {selected.source.replace('_',' ')}</p>
              </div>
              <div className="flex gap-1.5 flex-shrink-0 flex-wrap justify-end">
                <Button size="sm" variant="secondary">Refund</Button>
                <Button size="sm" variant="primary">Resolve</Button>
                <button onClick={()=>setSelected(null)} className="xl:hidden p-1 text-gray-400 hover:text-[var(--text-primary)]">
                  <X size={16}/>
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {selected.messages.map(m => (
                <div key={m.id} className={clsx('flex gap-3', m.authorType==='staff'&&'flex-row-reverse')}>
                  <div className={clsx('w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 mt-1',
                    m.authorType==='rider'?'bg-green-cta/20 text-green-cta':'bg-[var(--bg-elevated)] text-gray-300')}>
                    {(m.authorName??'S').slice(0,1)}
                  </div>
                  <div className={clsx('max-w-[75%]', m.authorType==='staff'&&'items-end flex flex-col')}>
                    <p className="text-gray-400 text-[10px] mb-1">{m.authorName??'System'}</p>
                    <div className={clsx('px-3 py-2 rounded-xl text-sm',
                      m.authorType==='rider'?'bg-[var(--bg-elevated)] text-[var(--text-primary)]':'bg-green-cta/10 text-[var(--text-primary)]')}>
                      {m.body}
                    </div>
                    <p className="text-gray-600 text-[10px] mt-1">{new Date(m.at).toLocaleString('en-KE')}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-[var(--border)] flex gap-2">
              <input type="text" placeholder="Type a reply…"
                className="flex-1 px-4 py-2.5 bg-[var(--bg-elevated)] border border-[var(--border)] rounded-xl
                           text-[var(--text-primary)] text-sm placeholder-gray-500 focus:outline-none focus:border-gold/40"/>
              <Button variant="primary" size="sm"><MessageSquare size={13}/>Send</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
