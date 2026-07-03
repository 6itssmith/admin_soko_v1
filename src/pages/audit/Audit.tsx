// src/pages/audit/Audit.tsx
import { useState } from 'react'
import { ShieldCheck, Download } from 'lucide-react'
import { PageHeader } from '../../components/ui/PageHeader'
import { DataTable } from '../../components/ui/DataTable'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { SearchInput } from '../../components/ui/SearchInput'
import { MOCK_AUDIT } from '../../utils/mockData'
import type { AuditLog } from '../../types'

const ACTION_V: Record<string,'red'|'orange'|'green'|'blue'|'gray'> = {
  'payment.refund':'red','rider.suspend':'red','rider.ban':'red',
  'pass.refund':'orange','wallet.credit':'green','route.update':'blue','staff.invite':'blue',
}
const TYPE_V: Record<AuditLog['targetType'],'green'|'blue'|'gold'|'orange'|'gray'> = {
  rider:'green', pass:'blue', transaction:'gold', route:'orange', vehicle:'gray', staff:'gray',
}

export default function Audit() {
  const [search, setSearch] = useState('')
  const [expanded, setExpanded] = useState<string | null>(null)

  const filtered = MOCK_AUDIT.filter(a =>
    !search || [a.actorName, a.action, a.targetLabel].some(f => f.toLowerCase().includes(search.toLowerCase()))
  )

  const columns = [
    { key: 'at', header: 'Time', sortable: true, hideOnMobile: true, render: (a: AuditLog) => (
      <span className="text-gray-400 text-xs font-mono">
        {new Date(a.at).toLocaleString('en-KE',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'})}
      </span>
    )},
    { key: 'actor', header: 'Actor', mobileTitle: true, render: (a: AuditLog) => (
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-full bg-[var(--bg-elevated)] flex items-center justify-center text-[var(--text-primary)] text-[10px] flex-shrink-0">
          {a.actorName.slice(0,1)}
        </div>
        <div className="min-w-0">
          <span className="text-[var(--text-primary)] text-xs">{a.actorName}</span>
          <p className="text-gray-500 text-[10px] md:hidden">{new Date(a.at).toLocaleString('en-KE',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'})}</p>
        </div>
      </div>
    )},
    { key: 'action', header: 'Action', render: (a: AuditLog) => (
      <Badge label={a.action} variant={ACTION_V[a.action] ?? 'gray'} />
    )},
    { key: 'target', header: 'Target', render: (a: AuditLog) => (
      <div className="flex items-center gap-1.5 flex-wrap">
        <Badge label={a.targetType} variant={TYPE_V[a.targetType]} />
        <span className="text-gray-300 text-xs truncate max-w-[80px] hidden sm:inline">{a.targetLabel}</span>
      </div>
    )},
    { key: 'ip', header: 'IP', hideOnMobile: true, render: (a: AuditLog) => (
      <span className="font-mono text-[10px] text-gray-500">{a.ip ?? '—'}</span>
    )},
    { key: 'diff', header: '', render: (a: AuditLog) => (
      <Button size="sm" variant="ghost" onClick={e => { e.stopPropagation(); setExpanded(expanded===a.id?null:a.id) }}>
        {expanded===a.id ? 'Hide' : 'Diff'}
      </Button>
    )},
  ]

  return (
    <div>
      <PageHeader title="Audit log" subtitle="Every state-changing action recorded"
        actions={<Button size="sm"><Download size={13}/>Export CSV</Button>} />
      <div className="flex gap-3 mb-4">
        <SearchInput value={search} onChange={setSearch} placeholder="Actor, action, target…" />
      </div>

      {filtered.length === 0 ? (
        <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl py-16 flex flex-col items-center gap-3">
          <ShieldCheck size={28} className="text-gray-600" />
          <p className="text-gray-500 text-sm">No audit entries found</p>
        </div>
      ) : (
        <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl overflow-hidden">
          <DataTable columns={columns} data={filtered} rowKey={a=>a.id}
            onRowClick={a => setExpanded(expanded===a.id?null:a.id)} />

          {expanded && (() => {
            const entry = MOCK_AUDIT.find(a => a.id === expanded)
            if (!entry) return null
            return (
              <div className="border-t border-[var(--border)] px-4 py-4 bg-[var(--bg-elevated)]">
                <p className="text-gray-400 text-xs font-medium mb-2 uppercase tracking-wider">JSON diff · {entry.action}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <p className="text-gray-500 text-[10px] mb-1">Before</p>
                    <pre className="bg-[var(--bg-primary)] rounded-lg p-3 text-[10px] text-gray-300 font-mono overflow-auto max-h-32">
                      {JSON.stringify(entry.before ?? {note:'no before state'},null,2)}
                    </pre>
                  </div>
                  <div>
                    <p className="text-green-cta text-[10px] mb-1">After</p>
                    <pre className="bg-[var(--bg-primary)] rounded-lg p-3 text-[10px] text-green-cta font-mono overflow-auto max-h-32">
                      {JSON.stringify(entry.after ?? {note:'no after state'},null,2)}
                    </pre>
                  </div>
                </div>
              </div>
            )
          })()}
          <div className="px-4 py-3 border-t border-[var(--border)]">
            <span className="text-gray-500 text-xs">{filtered.length} entries</span>
          </div>
        </div>
      )}
    </div>
  )
}
