// src/pages/Dashboard.tsx
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer,
} from 'recharts'
import { Ticket, DollarSign, Users, Bus, HeadphonesIcon, AlertTriangle } from 'lucide-react'
import { KpiCard } from '../components/ui/KpiCard'
import { REVENUE_30D, TRIPS_BY_ROUTE, PASS_MIX, MOCK_ACTIVITY } from '../utils/mockData'
import type { ActivityEvent } from '../types'
import { clsx } from 'clsx'

const EVENT_STYLES: Record<ActivityEvent['type'], { color: string }> = {
  'pass.activated': { color:'text-green-cta' },
  'txn.success':    { color:'text-green-cta' },
  'txn.failed':     { color:'text-danger'    },
  'rider.signup':   { color:'text-gold'      },
  'support.opened': { color:'text-blue-400'  },
  'pass.expired':   { color:'text-gray-400'  },
}

const TOOLTIP = {
  contentStyle: { background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:8, fontSize:12 },
  labelStyle: { color:'var(--text-secondary)' },
  itemStyle: { color:'var(--text-primary)' },
}

function timeStr(iso: string) {
  return new Date(iso).toLocaleTimeString('en-KE',{hour:'2-digit',minute:'2-digit'})
}

function Card({ title, sub, children, className }: { title: string; sub?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={clsx('bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-4 md:p-5', className)}>
      <div className="mb-3 md:mb-4">
        <p className="text-[var(--text-primary)] text-sm font-medium">{title}</p>
        {sub && <p className="text-gray-500 text-xs mt-0.5">{sub}</p>}
      </div>
      {children}
    </div>
  )
}

export default function Dashboard() {
  return (
    <div className="space-y-4 md:space-y-6">

      {/* KPI grid — 2 cols on mobile, 3 on md, 6 on xl */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        <KpiCard label="Active Passes"     value="12,430"  delta={3}   Icon={Ticket}          iconColor="text-green-cta" />
        <KpiCard label="Revenue (24h)"     value="KES 487k" delta={8}  Icon={DollarSign}      iconColor="text-gold" />
        <KpiCard label="New Riders"        value="312"     delta={12}   Icon={Users}           iconColor="text-blue-400" />
        <KpiCard label="Active Conductors" value="28"      delta={-2}   Icon={Bus}             iconColor="text-orange-400" />
        <KpiCard label="Open Tickets"      value="7"       delta={-14}  Icon={HeadphonesIcon}  iconColor="text-purple-400" />
        <KpiCard label="Failed Payments"   value="14"      delta={5}    Icon={AlertTriangle}   iconColor="text-danger" />
      </div>

      {/* Revenue + Pass mix */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card title="Revenue — last 30 days" sub="Stacked by gateway" className="lg:col-span-2">
          <div className="flex flex-wrap gap-3 text-xs text-gray-400 mb-3">
            {[['#22C55E','M-Pesa'],['#D4A017','Stripe'],['#3B82F6','PayPal']].map(([c,l]) => (
              <span key={l} className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full" style={{background:c}} />{l}
              </span>
            ))}
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={REVENUE_30D} margin={{left:-20,right:0,top:0,bottom:0}}>
              <defs>
                <linearGradient id="gM" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#22C55E" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{fill:'#6B7280',fontSize:9}} tickLine={false} axisLine={false} interval={7} />
              <YAxis tick={{fill:'#6B7280',fontSize:9}} tickLine={false} axisLine={false} tickFormatter={v=>`${(v/1000).toFixed(0)}k`} />
              <Tooltip {...TOOLTIP} formatter={(v:number)=>`KES ${v.toLocaleString()}`} />
              <Area type="monotone" dataKey="mpesa"  stackId="1" stroke="#22C55E" fill="url(#gM)" strokeWidth={2} />
              <Area type="monotone" dataKey="stripe" stackId="1" stroke="#D4A017" fill="#D4A017" fillOpacity={0.15} strokeWidth={2} />
              <Area type="monotone" dataKey="paypal" stackId="1" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.15} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Pass mix" sub="Daily · Weekly · Monthly">
          <ResponsiveContainer width="100%" height={130}>
            <PieChart>
              <Pie data={PASS_MIX} cx="50%" cy="50%" innerRadius={38} outerRadius={60} dataKey="value" paddingAngle={3}>
                {PASS_MIX.map((e,i) => <Cell key={i} fill={e.color}/>)}
              </Pie>
              <Tooltip contentStyle={{background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:8,fontSize:12}} formatter={(v:number)=>`${v}%`}/>
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {PASS_MIX.map(p => (
              <div key={p.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-gray-400">
                  <span className="w-2 h-2 rounded-full" style={{background:p.color}}/>
                  {p.name}
                </span>
                <span className="text-[var(--text-primary)] font-medium">{p.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Trips by route + activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card title="Trips today — top routes" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={TRIPS_BY_ROUTE} layout="vertical" margin={{left:0,right:10,top:0,bottom:0}}>
              <XAxis type="number" tick={{fill:'#6B7280',fontSize:9}} tickLine={false} axisLine={false}/>
              <YAxis type="category" dataKey="route" tick={{fill:'#9CA3AF',fontSize:9}} tickLine={false} axisLine={false} width={110}/>
              <Tooltip {...TOOLTIP}/>
              <Bar dataKey="trips" fill="#22C55E" fillOpacity={0.85} radius={[0,4,4,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Live activity">
          <div className="flex items-center gap-1.5 text-xs text-green-cta mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-green-cta animate-pulse"/>Live
          </div>
          <div className="space-y-2.5 overflow-y-auto max-h-[200px]">
            {MOCK_ACTIVITY.slice(0,12).map(ev => (
              <div key={ev.id} className="flex items-start gap-2">
                <span className="text-gray-600 text-[10px] w-10 flex-shrink-0 font-mono pt-0.5">{timeStr(ev.at)}</span>
                <div className="flex-1 min-w-0">
                  <span className={clsx('text-[10px] font-mono font-medium', EVENT_STYLES[ev.type].color)}>{ev.type}</span>
                  <p className="text-gray-400 text-[10px] truncate">{ev.meta}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
