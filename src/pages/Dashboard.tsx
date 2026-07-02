import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { Ticket, DollarSign, Users, Bus, HeadphonesIcon, AlertTriangle } from 'lucide-react'
import { KpiCard } from '../components/ui/KpiCard'
import { REVENUE_30D, TRIPS_BY_ROUTE, PASS_MIX, MOCK_ACTIVITY } from '../utils/mockData'
import type { ActivityEvent } from '../types'
import { clsx } from 'clsx'

const EVENT_STYLES: Record<ActivityEvent['type'], { color: string; label: string }> = {
  'pass.activated': { color: 'text-green-cta', label: 'pass.activated' },
  'txn.success':    { color: 'text-green-cta', label: 'txn.success' },
  'txn.failed':     { color: 'text-danger',    label: 'txn.failed' },
  'rider.signup':   { color: 'text-gold',      label: 'rider.signup' },
  'support.opened': { color: 'text-blue-400',  label: 'support.opened' },
  'pass.expired':   { color: 'text-gray-400',  label: 'pass.expired' },
}

function timeStr(iso: string) {
  return new Date(iso).toLocaleTimeString('en-KE', { hour: '2-digit', minute: '2-digit' })
}

const CHART_TOOLTIP = { contentStyle: { background: '#1F1F1F', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }, labelStyle: { color: '#9CA3AF' }, itemStyle: { color: '#fff' } }

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* KPI row */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        <KpiCard label="Active Passes"      value="12,430" delta={3}   Icon={Ticket}           iconColor="text-green-cta" />
        <KpiCard label="Revenue (24h)"      value="KES 487k" delta={8} Icon={DollarSign}       iconColor="text-gold" />
        <KpiCard label="New Riders"         value="312"    delta={12}  Icon={Users}            iconColor="text-blue-400" />
        <KpiCard label="Active Conductors"  value="28"     delta={-2}  Icon={Bus}              iconColor="text-orange-400" />
        <KpiCard label="Open Tickets"       value="7"      delta={-14} Icon={HeadphonesIcon}   iconColor="text-purple-400" />
        <KpiCard label="Failed Payments"    value="14"     delta={5}   Icon={AlertTriangle}    iconColor="text-danger" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue 30d */}
        <div className="lg:col-span-2 bg-bg-card border border-white/5 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-white text-sm font-medium">Revenue — last 30 days</p>
              <p className="text-gray-500 text-xs mt-0.5">Stacked by gateway</p>
            </div>
            <div className="flex items-center gap-3 text-xs text-gray-400">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-cta inline-block" />M-Pesa</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-gold inline-block" />Stripe</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-400 inline-block" />PayPal</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={REVENUE_30D} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="mpesa" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fill: '#6B7280', fontSize: 10 }} tickLine={false} axisLine={false} interval={6} />
              <YAxis tick={{ fill: '#6B7280', fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
              <Tooltip {...CHART_TOOLTIP} formatter={(v: number) => `KES ${v.toLocaleString()}`} />
              <Area type="monotone" dataKey="mpesa" stackId="1" stroke="#22C55E" fill="url(#mpesa)" strokeWidth={2} />
              <Area type="monotone" dataKey="stripe" stackId="1" stroke="#D4AF37" fill="#D4AF37" fillOpacity={0.15} strokeWidth={2} />
              <Area type="monotone" dataKey="paypal" stackId="1" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.15} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Pass mix */}
        <div className="bg-bg-card border border-white/5 rounded-xl p-5">
          <p className="text-white text-sm font-medium mb-1">Pass mix</p>
          <p className="text-gray-500 text-xs mb-4">Daily / Weekly / Monthly</p>
          <ResponsiveContainer width="100%" height={140}>
            <PieChart>
              <Pie data={PASS_MIX} cx="50%" cy="50%" innerRadius={40} outerRadius={65} dataKey="value" paddingAngle={3}>
                {PASS_MIX.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ background: '#1F1F1F', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }} formatter={(v: number) => `${v}%`} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {PASS_MIX.map(p => (
              <div key={p.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-gray-400">
                  <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
                  {p.name}
                </span>
                <span className="text-white font-medium">{p.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trips by route + activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Trips by route */}
        <div className="lg:col-span-2 bg-bg-card border border-white/5 rounded-xl p-5">
          <p className="text-white text-sm font-medium mb-4">Trips today — top routes</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={TRIPS_BY_ROUTE} layout="vertical" margin={{ top: 0, right: 10, left: 0, bottom: 0 }}>
              <XAxis type="number" tick={{ fill: '#6B7280', fontSize: 10 }} tickLine={false} axisLine={false} />
              <YAxis type="category" dataKey="route" tick={{ fill: '#9CA3AF', fontSize: 10 }} tickLine={false} axisLine={false} width={120} />
              <Tooltip {...CHART_TOOLTIP} formatter={(v: number) => [`${v} trips`, 'Trips']} />
              <Bar dataKey="trips" fill="#22C55E" fillOpacity={0.85} radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Live activity feed */}
        <div className="bg-bg-card border border-white/5 rounded-xl p-5 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <p className="text-white text-sm font-medium">Live activity</p>
            <span className="flex items-center gap-1.5 text-xs text-green-cta">
              <span className="w-1.5 h-1.5 rounded-full bg-green-cta animate-pulse" />
              Live
            </span>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto max-h-[220px] pr-1">
            {MOCK_ACTIVITY.slice(0, 12).map(ev => {
              const style = EVENT_STYLES[ev.type]
              return (
                <div key={ev.id} className="flex items-start gap-2.5">
                  <span className="text-gray-600 text-[10px] w-10 flex-shrink-0 pt-0.5 font-mono">{timeStr(ev.at)}</span>
                  <div className="flex-1 min-w-0">
                    <span className={clsx('text-[10px] font-mono font-medium', style.color)}>{style.label}</span>
                    <p className="text-gray-400 text-[10px] truncate mt-0.5">{ev.meta}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
