// src/pages/routes/Routes.tsx
import { useState } from 'react'
import { Plus, Edit2, Power } from 'lucide-react'
import { PageHeader } from '../../components/ui/PageHeader'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { SearchInput } from '../../components/ui/SearchInput'
import { MOCK_ROUTES } from '../../utils/mockData'
import type { Route } from '../../types'

export default function Routes() {
  const [search, setSearch] = useState('')

  const filtered = MOCK_ROUTES.filter(r =>
    !search || r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.from.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <PageHeader title="Routes" subtitle={`${MOCK_ROUTES.length} routes configured`}
        actions={<Button variant="primary" size="sm"><Plus size={13} /> Add route</Button>}
      />

      <div className="flex gap-3 mb-5">
        <SearchInput value={search} onChange={setSearch} placeholder="Route name or city…" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(r => <RouteCard key={r.id} route={r} />)}
      </div>
    </div>
  )
}

function RouteCard({ route }: { route: Route }) {
  const plans = [
    { label: 'Daily', price: route.price * 2 },
    { label: 'Weekly', price: route.price * 6 },
    { label: 'Monthly', price: route.price * 22 },
  ]

  return (
    <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-4 hover:border-[var(--border)] transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-[var(--text-primary)] text-sm font-semibold">{route.name}</h3>
          <p className="text-gray-500 text-xs mt-0.5">{route.from} → {route.to}</p>
        </div>
        <Badge label={route.status} variant={route.status === 'active' ? 'green' : 'gray'} dot />
      </div>

      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          { label: 'Duration', value: route.duration },
          { label: 'Distance', value: route.distance },
          { label: 'Trips today', value: route.totalTripsToday.toLocaleString() },
        ].map(({ label, value }) => (
          <div key={label} className="bg-[var(--bg-elevated)] rounded-lg p-2">
            <p className="text-gray-500 text-[10px]">{label}</p>
            <p className="text-[var(--text-primary)] text-xs font-medium mt-0.5">{value}</p>
          </div>
        ))}
      </div>

      {/* Fare table */}
      <div className="mb-4 space-y-1.5">
        <div className="flex justify-between">
          <span className="text-gray-400 text-xs">Single trip</span>
          <span className="text-gold text-xs font-medium">KES {route.price}</span>
        </div>
        {plans.map(p => (
          <div key={p.label} className="flex justify-between">
            <span className="text-gray-400 text-xs">{p.label}</span>
            <span className="text-gray-300 text-xs">KES {p.price.toLocaleString()}</span>
          </div>
        ))}
      </div>

      <div className="flex gap-2 pt-3 border-t border-[var(--border)]">
        <Button size="sm" variant="secondary" className="flex-1 justify-center"><Edit2 size={12} /> Edit</Button>
        <Button size="sm" variant={route.status === 'active' ? 'danger' : 'secondary'} className="flex-1 justify-center">
          <Power size={12} /> {route.status === 'active' ? 'Disable' : 'Enable'}
        </Button>
      </div>
    </div>
  )
}
