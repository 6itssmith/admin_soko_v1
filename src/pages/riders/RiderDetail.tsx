import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ChevronLeft, Ban, RefreshCw, MessageSquare, Wallet } from 'lucide-react'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { DataTable } from '../../components/ui/DataTable'
import { MOCK_RIDERS, MOCK_PASSES, MOCK_TRANSACTIONS } from '../../utils/mockData'
import type { Pass, Transaction } from '../../types'

type Tab = 'overview' | 'passes' | 'wallet' | 'trips' | 'support' | 'audit'
const TABS: Tab[] = ['overview', 'passes', 'wallet', 'trips', 'support', 'audit']

export default function RiderDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [tab, setTab] = useState<Tab>('overview')

  const rider = MOCK_RIDERS.find(r => r.id === id) ?? MOCK_RIDERS[0]
  const passes = MOCK_PASSES.filter(p => p.riderId === rider.id).slice(0, 5)
  const transactions = MOCK_TRANSACTIONS.filter(t => t.riderId === rider.id).slice(0, 10)

  const passColumns = [
    { key: 'code', header: 'Pass code', render: (p: Pass) => <span className="font-mono text-xs text-gray-300">{p.passCode.slice(0, 22)}…</span> },
    { key: 'route', header: 'Route', render: (p: Pass) => <span className="text-[var(--text-primary)] text-xs">{p.routeName}</span> },
    { key: 'plan', header: 'Plan', render: (p: Pass) => <Badge label={p.plan} variant="blue" /> },
    { key: 'trips', header: 'Trips left', render: (p: Pass) => <span className="text-xs text-[var(--text-primary)]">{p.tripsLeft}/{p.totalTrips}</span> },
    { key: 'status', header: 'Status', render: (p: Pass) => <Badge label={p.status} variant={p.status === 'active' ? 'green' : p.status === 'expired' ? 'gray' : 'red'} /> },
    { key: 'expires', header: 'Expires', render: (p: Pass) => <span className="text-gray-400 text-xs">{new Date(p.expiresAt).toLocaleDateString('en-KE')}</span> },
  ]

  const txColumns = [
    { key: 'desc', header: 'Description', render: (t: Transaction) => <span className="text-[var(--text-primary)] text-xs">{t.description}</span> },
    { key: 'amount', header: 'Amount', render: (t: Transaction) => (
      <span className={`text-xs font-medium ${t.type === 'credit' ? 'text-green-cta' : 'text-[var(--text-primary)]'}`}>
        {t.type === 'credit' ? '+' : '−'}KES {t.amount.toLocaleString()}
      </span>
    )},
    { key: 'gateway', header: 'Gateway', render: (t: Transaction) => <Badge label={t.gateway} variant="gray" /> },
    { key: 'status', header: 'Status', render: (t: Transaction) => (
      <Badge label={t.status} variant={t.status === 'success' ? 'green' : t.status === 'failed' ? 'red' : 'orange'} />
    )},
    { key: 'date', header: 'Date', render: (t: Transaction) => <span className="text-gray-400 text-xs">{new Date(t.createdAt).toLocaleString('en-KE', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span> },
  ]

  return (
    <div>
      {/* Back */}
      <button onClick={() => navigate('/admin/riders')} className="flex items-center gap-1.5 text-gray-400 hover:text-[var(--text-primary)] text-sm mb-5 transition-colors">
        <ChevronLeft size={16} /> Riders
      </button>

      {/* Header */}
      <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-5 mb-4">
        <div className="flex flex-wrap items-start gap-4 justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-green-cta/15 flex items-center justify-center text-green-cta text-xl font-bold">
              {rider.name.slice(0, 1)}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-[var(--text-primary)] text-lg font-semibold">{rider.name}</h1>
                <Badge label={rider.status} variant={rider.status === 'active' ? 'green' : 'red'} dot />
              </div>
              <p className="text-gray-400 text-sm mt-0.5">{rider.email} · {rider.phone}</p>
              <div className="flex items-center gap-4 mt-2">
                <span className="text-gray-400 text-xs">Joined {new Date(rider.joinedAt).toLocaleDateString('en-KE', { month: 'long', year: 'numeric' })}</span>
                <span className="text-gray-400 text-xs">{rider.totalTrips} trips</span>
                <span className="text-gray-400 text-xs">{rider.loyaltyPoints} pts</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Button size="sm" variant="secondary"><RefreshCw size={13} /> Reset OTP</Button>
            <Button size="sm" variant="secondary"><MessageSquare size={13} /> Message</Button>
            <Button size="sm" variant="danger"><Ban size={13} /> Suspend</Button>
          </div>
        </div>

        {/* Wallet snapshot */}
        <div className="mt-4 grid grid-cols-3 gap-3 pt-4 border-t border-[var(--border)]">
          <div>
            <p className="text-gray-500 text-xs">Wallet balance</p>
            <p className="text-[var(--text-primary)] text-base font-semibold mt-0.5">KES {rider.walletBalance.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-gray-500 text-xs">Loyalty points</p>
            <p className="text-gold text-base font-semibold mt-0.5">{rider.loyaltyPoints}</p>
          </div>
          <div>
            <p className="text-gray-500 text-xs">Active passes</p>
            <p className="text-green-cta text-base font-semibold mt-0.5">{rider.activePasses}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-4 overflow-x-auto border-b border-[var(--border)] pb-0">
        {TABS.map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2.5 text-sm font-medium capitalize whitespace-nowrap border-b-2 transition-colors ${
              tab === t ? 'text-green-cta border-green-cta' : 'text-gray-400 border-transparent hover:text-[var(--text-primary)]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl">
        {tab === 'overview' && (
          <div className="p-5">
            <p className="text-gray-400 text-sm">Recent activity and account summary for {rider.name}.</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="bg-[var(--bg-elevated)] rounded-xl p-4">
                <p className="text-gray-400 text-xs mb-1">Last seen</p>
                <p className="text-[var(--text-primary)] text-sm">{new Date(rider.lastSeenAt).toLocaleString('en-KE')}</p>
              </div>
              <div className="bg-[var(--bg-elevated)] rounded-xl p-4">
                <p className="text-gray-400 text-xs mb-1">Verification</p>
                <p className="text-[var(--text-primary)] text-sm">
                  Email {rider.emailVerified ? '✓' : '✗'} · Phone {rider.phoneVerified ? '✓' : '✗'}
                </p>
              </div>
            </div>
          </div>
        )}
        {tab === 'passes' && (
          <DataTable columns={passColumns} data={passes} rowKey={p => p.id} emptyMessage="No passes found for this rider" />
        )}
        {tab === 'wallet' && (
          <>
            <div className="p-5 border-b border-[var(--border)] flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-xs">Current balance</p>
                <p className="text-[var(--text-primary)] text-2xl font-semibold">KES {rider.walletBalance.toLocaleString()}</p>
              </div>
              <Button variant="danger" size="sm"><Wallet size={13} /> Refund wallet</Button>
            </div>
            <DataTable columns={txColumns} data={transactions} rowKey={t => t.id} emptyMessage="No transactions" />
          </>
        )}
        {(tab === 'trips' || tab === 'support' || tab === 'audit') && (
          <div className="p-8 text-center text-gray-500 text-sm">
            {tab.charAt(0).toUpperCase() + tab.slice(1)} data will load from the API
          </div>
        )}
      </div>
    </div>
  )
}
