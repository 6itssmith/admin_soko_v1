// src/pages/comms/Comms.tsx
import { Plus, Send, BarChart2 } from 'lucide-react'
import { PageHeader } from '../../components/ui/PageHeader'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { MOCK_CAMPAIGNS } from '../../utils/mockData'
import type { BroadcastCampaign } from '../../types'


const STATUS_VARIANT: Record<BroadcastCampaign['status'], 'green' | 'blue' | 'orange' | 'gray' | 'red'> = {
  sent: 'green', scheduled: 'blue', sending: 'orange', draft: 'gray', cancelled: 'red',
}

export default function Comms() {
  return (
    <div>
      <PageHeader title="Comms" subtitle="Push · In-app · Email campaigns"
        actions={<Button variant="primary" size="sm"><Plus size={13} /> New campaign</Button>}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {MOCK_CAMPAIGNS.map(c => <CampaignCard key={c.id} campaign={c} />)}

        {/* Compose card */}
        <div className="bg-[var(--bg-card)] border border-dashed border-[var(--border)] rounded-xl p-5 flex flex-col items-center justify-center gap-3 hover:border-green-cta/30 transition-colors cursor-pointer min-h-[200px]">
          <div className="w-10 h-10 rounded-xl bg-[var(--bg-elevated)] flex items-center justify-center">
            <Plus size={18} className="text-gray-400" />
          </div>
          <p className="text-gray-400 text-sm">Create a new campaign</p>
        </div>
      </div>
    </div>
  )
}

function CampaignCard({ campaign: c }: { campaign: BroadcastCampaign }) {
  return (
    <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-5 hover:border-[var(--border)] transition-colors">
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="text-[var(--text-primary)] text-sm font-semibold">{c.name}</h3>
        <Badge label={c.status} variant={STATUS_VARIANT[c.status]} />
      </div>

      <p className="text-gray-400 text-xs mb-4 line-clamp-2">{c.template}</p>

      {/* Channels */}
      <div className="flex gap-1.5 mb-4">
        {c.channels.map(ch => <Badge key={ch} label={ch} variant="gray" />)}
      </div>

      {/* Metrics */}
      {c.metrics ? (
        <div className="grid grid-cols-4 gap-2 mb-4">
          {[
            { label: 'Sent', value: c.metrics.sent.toLocaleString() },
            { label: 'Delivered', value: c.metrics.delivered.toLocaleString() },
            { label: 'Opened', value: c.metrics.opened.toLocaleString() },
            { label: 'Clicked', value: c.metrics.clicked.toLocaleString() },
          ].map(({ label, value }) => (
            <div key={label} className="bg-[var(--bg-elevated)] rounded-lg p-2 text-center">
              <p className="text-[var(--text-primary)] text-xs font-semibold">{value}</p>
              <p className="text-gray-500 text-[10px] mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="mb-4">
          <p className="text-gray-500 text-xs">Audience: <span className="text-[var(--text-primary)]">{c.audienceSize.toLocaleString()} riders</span></p>
          {c.scheduledAt && <p className="text-gray-500 text-xs mt-1">Scheduled: <span className="text-gold">{new Date(c.scheduledAt).toLocaleString('en-KE')}</span></p>}
        </div>
      )}

      <div className="flex gap-2 pt-3 border-t border-[var(--border)]">
        {c.status === 'draft' && <Button variant="primary" size="sm"><Send size={12} /> Send now</Button>}
        {c.status === 'sent' && <Button size="sm"><BarChart2 size={12} /> Full report</Button>}
        {c.status === 'scheduled' && <Button size="sm" variant="danger">Cancel</Button>}
        <Button size="sm" variant="ghost">Edit</Button>
      </div>
    </div>
  )
}
