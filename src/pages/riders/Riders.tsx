import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Download, UserPlus } from 'lucide-react'
import { PageHeader } from '../../components/ui/PageHeader'
import { DataTable } from '../../components/ui/DataTable'
import { Badge } from '../../components/ui/Badge'
import { SearchInput } from '../../components/ui/SearchInput'
import { Button } from '../../components/ui/Button'
import { MOCK_RIDERS } from '../../utils/mockData'
import type { Rider } from '../../types'

const STATUS_VARIANT: Record<Rider['status'], 'green' | 'red' | 'gray'> = {
  active: 'green', suspended: 'red', deleted: 'gray',
}

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-KE', { day: 'numeric', month: 'short', year: '2-digit' })
}

export default function Riders() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<Rider['status'] | 'all'>('all')

  const filtered = useMemo(() =>
    MOCK_RIDERS.filter(r => {
      const matchSearch = !search || [r.name, r.email, r.phone ?? ''].some(f => f.toLowerCase().includes(search.toLowerCase()))
      const matchStatus = statusFilter === 'all' || r.status === statusFilter
      return matchSearch && matchStatus
    }),
    [search, statusFilter]
  )

  const columns = [
    { key: 'name', header: 'Rider', sortable: true, render: (r: Rider) => (
      <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-full bg-green-cta/15 flex items-center justify-center text-green-cta text-xs font-semibold flex-shrink-0">
          {r.name.slice(0, 1)}
        </div>
        <div>
          <p className="text-white text-sm font-medium">{r.name}</p>
          <p className="text-gray-500 text-xs">{r.email}</p>
        </div>
      </div>
    )},
    { key: 'phone', header: 'Phone', render: (r: Rider) => <span className="text-gray-300 text-xs font-mono">{r.phone ?? '—'}</span> },
    { key: 'balance', header: 'Wallet', sortable: true, render: (r: Rider) => (
      <span className="text-white text-xs">KES {r.walletBalance.toLocaleString()}</span>
    )},
    { key: 'trips', header: 'Trips', sortable: true, render: (r: Rider) => <span className="text-gray-300 text-xs">{r.totalTrips}</span> },
    { key: 'passes', header: 'Passes', render: (r: Rider) => <span className="text-gray-300 text-xs">{r.activePasses}</span> },
    { key: 'joined', header: 'Joined', sortable: true, render: (r: Rider) => <span className="text-gray-400 text-xs">{fmtDate(r.joinedAt)}</span> },
    { key: 'lastSeen', header: 'Last seen', render: (r: Rider) => <span className="text-gray-400 text-xs">{fmtDate(r.lastSeenAt)}</span> },
    { key: 'status', header: 'Status', render: (r: Rider) => (
      <Badge label={r.status} variant={STATUS_VARIANT[r.status]} dot />
    )},
  ]

  return (
    <div>
      <PageHeader
        title="Riders"
        subtitle={`${MOCK_RIDERS.length.toLocaleString()} total`}
        actions={<>
          <Button size="sm"><Download size={13} /> Export</Button>
          <Button variant="primary" size="sm"><UserPlus size={13} /> Invite</Button>
        </>}
      />

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <SearchInput value={search} onChange={setSearch} placeholder="Name, email, phone…" />
        <div className="flex gap-1.5">
          {(['all', 'active', 'suspended', 'deleted'] as const).map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${
                statusFilter === s ? 'bg-green-cta text-white' : 'bg-bg-elevated text-gray-400 hover:text-white'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-bg-card rounded-xl border border-white/5">
        <DataTable
          columns={columns}
          data={filtered}
          rowKey={r => r.id}
          onRowClick={r => navigate(`/admin/riders/${r.id}`)}
        />
        <div className="px-4 py-3 border-t border-white/5 flex items-center justify-between">
          <span className="text-gray-500 text-xs">{filtered.length} riders</span>
          <div className="flex gap-2">
            <Button size="sm">← Prev</Button>
            <Button size="sm">Next →</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
