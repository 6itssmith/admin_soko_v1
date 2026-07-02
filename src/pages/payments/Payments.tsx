// src/pages/payments/Payments.tsx
import { useState, useMemo } from 'react'
import { DollarSign, TrendingUp, AlertTriangle, RefreshCw } from 'lucide-react'
import { PageHeader } from '../../components/ui/PageHeader'
import { DataTable } from '../../components/ui/DataTable'
import { Badge } from '../../components/ui/Badge'
import { SearchInput } from '../../components/ui/SearchInput'
import { Button } from '../../components/ui/Button'
import { KpiCard } from '../../components/ui/KpiCard'
import { MOCK_TRANSACTIONS } from '../../utils/mockData'
import type { Transaction } from '../../types'

const GW_VARIANT: Record<Transaction['gateway'], 'green' | 'blue' | 'gold' | 'gray'> = {
  mpesa: 'green', stripe: 'blue', paypal: 'gold', internal: 'gray',
}
const ST_VARIANT: Record<Transaction['status'], 'green' | 'red' | 'orange' | 'gray'> = {
  success: 'green', failed: 'red', pending: 'orange', refunded: 'gray',
}

export default function Payments() {
  const [search, setSearch] = useState('')
  const [gwFilter, setGwFilter] = useState<Transaction['gateway'] | 'all'>('all')
  const [stFilter, setStFilter] = useState<Transaction['status'] | 'all'>('all')

  const filtered = useMemo(() => MOCK_TRANSACTIONS.filter(t => {
    const matchSearch = !search || [t.riderName, t.reference ?? '', t.description].some(f => f.toLowerCase().includes(search.toLowerCase()))
    const matchGw = gwFilter === 'all' || t.gateway === gwFilter
    const matchSt = stFilter === 'all' || t.status === stFilter
    return matchSearch && matchGw && matchSt
  }), [search, gwFilter, stFilter])

  const totalInflow24h = MOCK_TRANSACTIONS.filter(t => t.status === 'success' && t.type === 'credit').reduce((s, t) => s + t.amount, 0)
  const failureCount = MOCK_TRANSACTIONS.filter(t => t.status === 'failed').length

  const columns = [
    { key: 'id', header: 'ID', render: (t: Transaction) => <span className="font-mono text-[10px] text-gray-500">{t.id}</span> },
    { key: 'rider', header: 'Rider', render: (t: Transaction) => <span className="text-white text-xs">{t.riderName}</span> },
    { key: 'amount', header: 'Amount', sortable: true, render: (t: Transaction) => (
      <span className={`text-xs font-semibold ${t.type === 'credit' ? 'text-green-cta' : 'text-white'}`}>
        {t.type === 'credit' ? '+' : '−'}KES {t.amount.toLocaleString()}
      </span>
    )},
    { key: 'desc', header: 'Description', render: (t: Transaction) => <span className="text-gray-300 text-xs truncate max-w-[160px] block">{t.description}</span> },
    { key: 'gateway', header: 'Gateway', render: (t: Transaction) => <Badge label={t.gateway} variant={GW_VARIANT[t.gateway]} /> },
    { key: 'ref', header: 'Reference', render: (t: Transaction) => <span className="font-mono text-[10px] text-gray-400">{t.reference ?? '—'}</span> },
    { key: 'status', header: 'Status', render: (t: Transaction) => <Badge label={t.status} variant={ST_VARIANT[t.status]} dot /> },
    { key: 'date', header: 'Date', sortable: true, render: (t: Transaction) => (
      <span className="text-gray-400 text-xs">{new Date(t.createdAt).toLocaleString('en-KE', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
    )},
    { key: 'actions', header: '', render: (t: Transaction) => (
      <div className="flex gap-1.5">
        {(t.status === 'pending' || t.status === 'failed') && (
          <Button size="sm" variant="ghost"><RefreshCw size={11} /> Retry</Button>
        )}
        {t.status === 'success' && (
          <Button size="sm" variant="danger">Refund</Button>
        )}
      </div>
    )},
  ]

  return (
    <div>
      <PageHeader title="Payments" subtitle="Real-time ledger"
        actions={<Button size="sm">Export CSV</Button>}
      />

      {/* KPI strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        <KpiCard label="Inflow (24h)"  value={`KES ${(totalInflow24h / 1000).toFixed(0)}k`} delta={8}   Icon={DollarSign} iconColor="text-green-cta" />
        <KpiCard label="Inflow (MTD)"  value="KES 4.2M" delta={12}  Icon={TrendingUp}  iconColor="text-gold" />
        <KpiCard label="Refunds (MTD)" value="KES 38k"  delta={-3}  Icon={RefreshCw}   iconColor="text-orange-400" />
        <KpiCard label="Failure rate"  value={`${((failureCount / MOCK_TRANSACTIONS.length) * 100).toFixed(1)}%`} delta={2} Icon={AlertTriangle} iconColor="text-danger" />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-4">
        <SearchInput value={search} onChange={setSearch} placeholder="Rider, reference…" />
        <div className="flex gap-1.5 flex-wrap">
          {(['all', 'mpesa', 'stripe', 'paypal'] as const).map(g => (
            <button key={g} onClick={() => setGwFilter(g)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${gwFilter === g ? 'bg-green-cta text-white' : 'bg-bg-elevated text-gray-400 hover:text-white'}`}>
              {g}
            </button>
          ))}
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {(['all', 'success', 'failed', 'pending', 'refunded'] as const).map(s => (
            <button key={s} onClick={() => setStFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${stFilter === s ? 'bg-green-cta text-white' : 'bg-bg-elevated text-gray-400 hover:text-white'}`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-bg-card border border-white/5 rounded-xl">
        <DataTable columns={columns} data={filtered} rowKey={t => t.id} />
        <div className="px-4 py-3 border-t border-white/5">
          <span className="text-gray-500 text-xs">{filtered.length} transactions</span>
        </div>
      </div>
    </div>
  )
}
