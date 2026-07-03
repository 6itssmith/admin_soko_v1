// src/pages/riders/Riders.tsx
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

const STATUS_VARIANT: Record<Rider['status'], 'green'|'red'|'gray'> = {
  active: 'green', suspended: 'red', deleted: 'gray',
}
const fmtDate = (iso: string) => new Date(iso).toLocaleDateString('en-KE', { day: 'numeric', month: 'short', year: '2-digit' })

export default function Riders() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<Rider['status'] | 'all'>('all')

  const filtered = useMemo(() =>
    MOCK_RIDERS.filter(r => {
      const m = !search || [r.name, r.email, r.phone ?? ''].some(f => f.toLowerCase().includes(search.toLowerCase()))
      return m && (statusFilter === 'all' || r.status === statusFilter)
    }), [search, statusFilter])

  const columns = [
    { key: 'name', header: 'Rider', sortable: true, mobileTitle: true, render: (r: Rider) => (
      <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-full bg-green-cta/15 flex items-center justify-center text-green-cta text-xs font-semibold flex-shrink-0">
          {r.name.slice(0,1)}
        </div>
        <div className="min-w-0">
          <p className="text-[var(--text-primary)] text-sm font-medium truncate">{r.name}</p>
          <p className="text-gray-500 text-xs truncate">{r.email}</p>
        </div>
      </div>
    )},
    { key: 'phone', header: 'Phone', hideOnMobile: true, render: (r: Rider) => <span className="text-gray-300 text-xs font-mono">{r.phone ?? '—'}</span> },
    { key: 'balance', header: 'Wallet', sortable: true, render: (r: Rider) => <span className="text-[var(--text-primary)] text-xs">KES {r.walletBalance.toLocaleString()}</span> },
    { key: 'trips', header: 'Trips', sortable: true, render: (r: Rider) => <span className="text-gray-300 text-xs">{r.totalTrips}</span> },
    { key: 'passes', header: 'Passes', hideOnMobile: true, render: (r: Rider) => <span className="text-gray-300 text-xs">{r.activePasses}</span> },
    { key: 'joined', header: 'Joined', sortable: true, hideOnMobile: true, render: (r: Rider) => <span className="text-gray-400 text-xs">{fmtDate(r.joinedAt)}</span> },
    { key: 'lastSeen', header: 'Last seen', hideOnMobile: true, render: (r: Rider) => <span className="text-gray-400 text-xs">{fmtDate(r.lastSeenAt)}</span> },
    { key: 'status', header: 'Status', render: (r: Rider) => <Badge label={r.status} variant={STATUS_VARIANT[r.status]} dot /> },
  ]

  return (
    <div>
      <PageHeader title="Riders" subtitle={`${MOCK_RIDERS.length.toLocaleString()} total`}
        actions={<><Button size="sm"><Download size={13} />Export</Button><Button variant="primary" size="sm"><UserPlus size={13} />Invite</Button></>} />
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <SearchInput value={search} onChange={setSearch} placeholder="Name, email, phone…" />
        <div className="flex gap-1.5 flex-wrap">
          {(['all','active','suspended','deleted'] as const).map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${statusFilter===s?'bg-green-cta text-white':'bg-[var(--bg-elevated)] text-gray-400 hover:text-[var(--text-primary)]'}`}>
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border)]">
        <DataTable columns={columns} data={filtered} rowKey={r => r.id} onRowClick={r => navigate(`/admin/riders/${r.id}`)} />
        <div className="px-4 py-3 border-t border-[var(--border)] flex items-center justify-between">
          <span className="text-gray-500 text-xs">{filtered.length} riders</span>
          <div className="flex gap-2"><Button size="sm">← Prev</Button><Button size="sm">Next →</Button></div>
        </div>
      </div>
    </div>
  )
}
