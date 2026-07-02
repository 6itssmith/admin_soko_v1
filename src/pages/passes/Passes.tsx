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
  const [statusFilter, setStatusFilter] = useState<Pass['status'] | 'all'>('all')

  const filtered = useMemo(() => MOCK_PASSES.filter(p => {
    const matchSearch = !search || [p.riderName, p.routeName, p.passCode].some(f => f.toLowerCase().includes(search.toLowerCase()))
    const matchStatus = statusFilter === 'all' || p.status === statusFilter
    return matchSearch && matchStatus
  }), [search, statusFilter])

  const columns = [
    { key: 'code', header: 'Pass code', render: (p: Pass) => <span className="font-mono text-xs text-gray-300">{p.passCode.slice(0, 24)}…</span> },
    { key: 'rider', header: 'Rider', render: (p: Pass) => <span className="text-white text-xs">{p.riderName}</span> },
    { key: 'route', header: 'Route', render: (p: Pass) => <span className="text-gray-300 text-xs">{p.routeName}</span> },
    { key: 'plan', header: 'Plan', render: (p: Pass) => <Badge label={p.plan} variant="blue" /> },
    { key: 'trips', header: 'Trips', render: (p: Pass) => (
      <span className="text-xs text-white">{p.tripsLeft}/{p.totalTrips}</span>
    )},
    { key: 'price', header: 'Price', render: (p: Pass) => <span className="text-gold text-xs font-medium">KES {p.price.toLocaleString()}</span> },
    { key: 'gateway', header: 'Via', render: (p: Pass) => <Badge label={p.issuedVia} variant="gray" /> },
    { key: 'status', header: 'Status', render: (p: Pass) => (
      <Badge label={p.status} variant={p.status === 'active' ? 'green' : p.status === 'expired' ? 'gray' : 'red'} dot />
    )},
    { key: 'expires', header: 'Expires', render: (p: Pass) => <span className="text-gray-400 text-xs">{new Date(p.expiresAt).toLocaleDateString('en-KE')}</span> },
  ]

  return (
    <div>
      <PageHeader title="Passes" subtitle={`${MOCK_PASSES.length} total`} actions={<Button size="sm">Export CSV</Button>} />
      <div className="flex flex-wrap gap-3 mb-4">
        <SearchInput value={search} onChange={setSearch} placeholder="Rider, route, code…" />
        <div className="flex gap-1.5">
          {(['all', 'active', 'expired', 'refunded'] as const).map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${statusFilter === s ? 'bg-green-cta text-white' : 'bg-bg-elevated text-gray-400 hover:text-white'}`}>
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="bg-bg-card border border-white/5 rounded-xl">
        <DataTable columns={columns} data={filtered} rowKey={p => p.id} />
      </div>
    </div>
  )
}
