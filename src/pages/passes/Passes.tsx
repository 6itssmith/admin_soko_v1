// src/pages/passes/Passes.tsx
import { useState, useMemo } from 'react'
import { PageHeader } from '../../components/ui/PageHeader'
import { DataTable } from '../../components/ui/DataTable'
import { Badge } from '../../components/ui/Badge'
import { SearchInput } from '../../components/ui/SearchInput'
import { Button } from '../../components/ui/Button'
import { MOCK_PASSES } from '../../utils/mockData'
import type { Pass } from '../../types'

export default function Passes() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<Pass['status']|'all'>('all')

  const filtered = useMemo(() => MOCK_PASSES.filter(p => {
    const m = !search || [p.riderName, p.routeName, p.passCode].some(f => f.toLowerCase().includes(search.toLowerCase()))
    return m && (statusFilter==='all' || p.status===statusFilter)
  }), [search, statusFilter])

  const columns = [
    { key: 'rider', header: 'Rider', mobileTitle: true, render: (p: Pass) => (
      <div>
        <p className="text-[var(--text-primary)] text-sm font-medium">{p.riderName}</p>
        <p className="text-gray-500 text-xs font-mono truncate max-w-[180px]">{p.passCode.slice(0,20)}…</p>
      </div>
    )},
    { key: 'route', header: 'Route', render: (p: Pass) => <span className="text-gray-300 text-xs">{p.routeName}</span> },
    { key: 'plan', header: 'Plan', render: (p: Pass) => <Badge label={p.plan} variant="blue" /> },
    { key: 'trips', header: 'Trips', render: (p: Pass) => <span className="text-xs text-[var(--text-primary)]">{p.tripsLeft}/{p.totalTrips}</span> },
    { key: 'price', header: 'Price', hideOnMobile: true, render: (p: Pass) => <span className="text-gold text-xs font-medium">KES {p.price.toLocaleString()}</span> },
    { key: 'gateway', header: 'Via', hideOnMobile: true, render: (p: Pass) => <Badge label={p.issuedVia} variant="gray" /> },
    { key: 'status', header: 'Status', render: (p: Pass) => <Badge label={p.status} variant={p.status==='active'?'green':p.status==='expired'?'gray':'red'} dot /> },
    { key: 'expires', header: 'Expires', hideOnMobile: true, render: (p: Pass) => <span className="text-gray-400 text-xs">{new Date(p.expiresAt).toLocaleDateString('en-KE')}</span> },
  ]

  return (
    <div>
      <PageHeader title="Passes" subtitle={`${MOCK_PASSES.length} total`} actions={<Button size="sm">Export CSV</Button>} />
      <div className="flex flex-wrap gap-2 mb-4">
        <SearchInput value={search} onChange={setSearch} placeholder="Rider, route, code…" />
        <div className="flex gap-1.5 flex-wrap">
          {(['all','active','expired','refunded'] as const).map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${statusFilter===s?'bg-green-cta text-white':'bg-[var(--bg-elevated)] text-gray-400 hover:text-[var(--text-primary)]'}`}>
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border)]">
        <DataTable columns={columns} data={filtered} rowKey={p => p.id} />
      </div>
    </div>
  )
}
