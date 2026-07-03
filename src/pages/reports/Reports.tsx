// src/pages/reports/Reports.tsx
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { Download } from 'lucide-react'
import { PageHeader } from '../../components/ui/PageHeader'
import { Button } from '../../components/ui/Button'
import { REVENUE_30D, TRIPS_BY_ROUTE, PASS_MIX } from '../../utils/mockData'

const TOOLTIP = { contentStyle: { background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }, labelStyle: { color: '#9CA3AF' }, itemStyle: { color: '#fff' } }

function Card({ title, sub, children }: { title: string; sub?: string; children: React.ReactNode }) {
  return (
    <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-4 md:p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-[var(--text-primary)] text-sm font-medium">{title}</p>
          {sub && <p className="text-gray-500 text-xs mt-0.5">{sub}</p>}
        </div>
        <Button size="sm"><Download size={12} /> CSV</Button>
      </div>
      {children}
    </div>
  )
}

export default function Reports() {
  return (
    <div>
      <PageHeader title="Reports" subtitle="Revenue · Trips · Riders · Conductors" />

      <div className="space-y-4">
        {/* Revenue */}
        <Card title="Revenue — last 30 days" sub="M-Pesa · Stripe · PayPal">
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={REVENUE_30D} margin={{ left: -20, right: 0 }}>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fill: '#6B7280', fontSize: 10 }} tickLine={false} axisLine={false} interval={6} />
              <YAxis tick={{ fill: '#6B7280', fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
              <Tooltip {...TOOLTIP} formatter={(v: number) => `KES ${v.toLocaleString()}`} />
              <Area type="monotone" dataKey="mpesa" stackId="1" stroke="#22C55E" fill="url(#g1)" strokeWidth={2} />
              <Area type="monotone" dataKey="stripe" stackId="1" stroke="#D4AF37" fill="#D4AF37" fillOpacity={0.15} strokeWidth={2} />
              <Area type="monotone" dataKey="paypal" stackId="1" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.15} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Trips by route */}
          <Card title="Trips today by route">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={TRIPS_BY_ROUTE} layout="vertical" margin={{ left: 0, right: 10 }}>
                <XAxis type="number" tick={{ fill: '#6B7280', fontSize: 10 }} tickLine={false} axisLine={false} />
                <YAxis type="category" dataKey="route" tick={{ fill: '#9CA3AF', fontSize: 10 }} tickLine={false} axisLine={false} width={130} />
                <Tooltip {...TOOLTIP} />
                <Bar dataKey="trips" fill="#22C55E" fillOpacity={0.85} radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Pass mix */}
          <Card title="Pass mix" sub="Daily · Weekly · Monthly">
            <div className="flex items-center gap-6">
              <ResponsiveContainer width={160} height={160}>
                <PieChart>
                  <Pie data={PASS_MIX} cx="50%" cy="50%" innerRadius={45} outerRadius={72} dataKey="value" paddingAngle={3}>
                    {PASS_MIX.map((e, i) => <Cell key={i} fill={e.color} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} formatter={(v: number) => `${v}%`} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-3">
                {PASS_MIX.map(p => (
                  <div key={p.name}>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
                      <span className="text-gray-400 text-xs">{p.name}</span>
                    </div>
                    <p className="text-[var(--text-primary)] text-lg font-semibold ml-4">{p.value}%</p>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Conductor leaderboard */}
        <Card title="Conductor leaderboard" sub="Scans this week">
          <div className="space-y-3">
            {[
              { name: 'James Kariuki', scans: 847, fare: 192400 },
              { name: 'Alice Njeri', scans: 791, fare: 178300 },
              { name: 'Brian Otieno', scans: 734, fare: 165200 },
              { name: 'Carol Kamau', scans: 698, fare: 141000 },
              { name: 'David Mutua', scans: 612, fare: 128900 },
            ].map((c, i) => (
              <div key={c.name} className="flex items-center gap-3">
                <span className="text-gray-600 text-sm w-5 text-right">{i + 1}</span>
                <div className="w-7 h-7 rounded-full bg-[var(--bg-elevated)] flex items-center justify-center text-[var(--text-primary)] text-xs">{c.name.slice(0, 1)}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-[var(--text-primary)] text-xs font-medium">{c.name}</p>
                  <div className="w-full bg-[var(--bg-elevated)] rounded-full h-1 mt-1 overflow-hidden">
                    <div className="h-full bg-green-cta rounded-full" style={{ width: `${(c.scans / 900) * 100}%` }} />
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-[var(--text-primary)] text-xs font-medium">{c.scans}</p>
                  <p className="text-gray-500 text-[10px]">KES {c.fare.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
