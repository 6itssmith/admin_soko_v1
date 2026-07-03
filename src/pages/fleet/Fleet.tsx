// src/pages/fleet/Fleet.tsx
import { useState } from 'react'
import { Bus, MapPin } from 'lucide-react'
import { PageHeader } from '../../components/ui/PageHeader'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { MOCK_VEHICLES, MOCK_CONDUCTORS } from '../../utils/mockData'
import type { Vehicle, Conductor } from '../../types'
import { clsx } from 'clsx'

type Tab = 'vehicles' | 'conductors' | 'live_map'

const VEH_VARIANT: Record<Vehicle['status'], 'green' | 'orange' | 'gray'> = {
  active: 'green', maintenance: 'orange', retired: 'gray',
}
const CON_VARIANT: Record<Conductor['status'], 'green' | 'gray' | 'red'> = {
  on_shift: 'green', off_shift: 'gray', suspended: 'red',
}

export default function Fleet() {
  const [tab, setTab] = useState<Tab>('vehicles')

  return (
    <div>
      <PageHeader title="Fleet" subtitle="Vehicles, conductors & live map" />

      <div className="flex gap-1 mb-5 border-b border-[var(--border)]">
        {(['vehicles', 'conductors', 'live_map'] as Tab[]).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={clsx(
              'px-4 py-2.5 text-sm font-medium capitalize whitespace-nowrap border-b-2 transition-colors',
              tab === t ? 'text-green-cta border-green-cta' : 'text-gray-400 border-transparent hover:text-[var(--text-primary)]'
            )}>
            {t.replace('_', ' ')}
          </button>
        ))}
      </div>

      {tab === 'vehicles' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {MOCK_VEHICLES.map(v => (
            <div key={v.id} className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-4 hover:border-[var(--border)] transition-colors">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[var(--bg-elevated)] flex items-center justify-center">
                    <Bus size={18} className="text-gray-300" />
                  </div>
                  <div>
                    <p className="text-[var(--text-primary)] text-sm font-semibold">{v.plate}</p>
                    <p className="text-gray-500 text-xs">{v.sacco}</p>
                  </div>
                </div>
                <Badge label={v.status} variant={VEH_VARIANT[v.status]} dot />
              </div>
              <div className="grid grid-cols-2 gap-2 mb-3">
                <div className="bg-[var(--bg-elevated)] rounded-lg p-2">
                  <p className="text-gray-500 text-[10px]">Capacity</p>
                  <p className="text-[var(--text-primary)] text-xs font-medium">{v.capacity} seats</p>
                </div>
                <div className="bg-[var(--bg-elevated)] rounded-lg p-2">
                  <p className="text-gray-500 text-[10px]">Routes</p>
                  <p className="text-[var(--text-primary)] text-xs font-medium">{v.routeIds.length} assigned</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="secondary" className="flex-1 justify-center">Edit</Button>
                <Button size="sm" variant="danger" className="flex-1 justify-center">Retire</Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'conductors' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {MOCK_CONDUCTORS.map(c => (
            <div key={c.id} className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-4 hover:border-[var(--border)] transition-colors">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-cta/15 flex items-center justify-center text-green-cta font-semibold text-sm">
                    {c.name.slice(0, 1)}
                  </div>
                  <div>
                    <p className="text-[var(--text-primary)] text-sm font-semibold">{c.name}</p>
                    <p className="text-gray-500 text-xs">{c.phone}</p>
                  </div>
                </div>
                <Badge label={c.status.replace('_', ' ')} variant={CON_VARIANT[c.status]} dot />
              </div>
              <div className="grid grid-cols-2 gap-2 mb-3">
                <div className="bg-[var(--bg-elevated)] rounded-lg p-2">
                  <p className="text-gray-500 text-[10px]">Scans today</p>
                  <p className="text-[var(--text-primary)] text-xs font-medium">{c.scansToday}</p>
                </div>
                <div className="bg-[var(--bg-elevated)] rounded-lg p-2">
                  <p className="text-gray-500 text-[10px]">Fare collected</p>
                  <p className="text-green-cta text-xs font-medium">KES {c.fareCollectedToday.toLocaleString()}</p>
                </div>
              </div>
              <p className="text-gray-600 text-[10px] flex items-center gap-1">
                <MapPin size={10} /> Last ping {c.lastPingAt ? new Date(c.lastPingAt).toLocaleTimeString('en-KE', { hour: '2-digit', minute: '2-digit' }) : '—'}
              </p>
            </div>
          ))}
        </div>
      )}

      {tab === 'live_map' && (
        <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl flex items-center justify-center" style={{ height: 480 }}>
          <div className="text-center">
            <MapPin size={32} className="text-gray-600 mx-auto mb-3" />
            <p className="text-gray-400 text-sm">Live map</p>
            <p className="text-gray-600 text-xs mt-1">Add Leaflet + conductor location pings from backend</p>
          </div>
        </div>
      )}
    </div>
  )
}
