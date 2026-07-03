// src/pages/staff/Staff.tsx
import { useState } from 'react'
import { Plus, Shield, ShieldOff } from 'lucide-react'
import { PageHeader } from '../../components/ui/PageHeader'
import { DataTable } from '../../components/ui/DataTable'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { MOCK_STAFF } from '../../utils/mockData'
import type { StaffUser, StaffRole } from '../../types'

const ROLE_V: Record<StaffRole,'green'|'gold'|'blue'|'orange'|'gray'> = { super_admin:'gold', ops:'green', finance:'blue', support:'gray', analyst:'gray', conductor_manager:'orange' }
const STATUS_V: Record<StaffUser['status'],'green'|'orange'|'red'> = { active:'green', invited:'orange', suspended:'red' }

export default function Staff() {
  const [showInvite, setShowInvite] = useState(false)
  const [inviteEmail, setInviteEmail] = useState('')
  const [inviteRole, setInviteRole] = useState<StaffRole>('support')

  const columns = [
    { key: 'name', header: 'Name', mobileTitle: true, render: (s: StaffUser) => (
      <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-full bg-[var(--bg-elevated)] flex items-center justify-center text-[var(--text-primary)] text-xs font-medium flex-shrink-0">
          {s.name.slice(0,1)}
        </div>
        <div className="min-w-0">
          <p className="text-[var(--text-primary)] text-xs font-medium truncate">{s.name}</p>
          <p className="text-gray-500 text-[10px] truncate">{s.email}</p>
        </div>
      </div>
    )},
    { key: 'role', header: 'Role', render: (s: StaffUser) => <Badge label={s.role.replace('_',' ')} variant={ROLE_V[s.role]} /> },
    { key: '2fa', header: '2FA', hideOnMobile: true, render: (s: StaffUser) => s.twoFactorEnabled ? <Shield size={14} className="text-green-cta"/> : <ShieldOff size={14} className="text-gray-600"/> },
    { key: 'lastLogin', header: 'Last login', hideOnMobile: true, render: (s: StaffUser) => (
      <span className="text-gray-400 text-xs">{s.lastLoginAt ? new Date(s.lastLoginAt).toLocaleString('en-KE',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}) : '—'}</span>
    )},
    { key: 'status', header: 'Status', render: (s: StaffUser) => <Badge label={s.status} variant={STATUS_V[s.status]} dot /> },
    { key: 'actions', header: '', render: (s: StaffUser) => (
      <div className="flex gap-1">
        {s.status==='active' && <Button size="sm" variant="danger">Suspend</Button>}
        {s.status==='suspended' && <Button size="sm" variant="secondary">Restore</Button>}
        {s.status==='invited' && <Button size="sm" variant="ghost">Resend</Button>}
      </div>
    )},
  ]

  return (
    <div>
      <PageHeader title="Staff" subtitle="Internal admin users only"
        actions={<Button variant="primary" size="sm" onClick={()=>setShowInvite(v=>!v)}><Plus size={13}/>Invite staff</Button>} />
      {showInvite && (
        <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-5 mb-5">
          <h3 className="text-[var(--text-primary)] text-sm font-medium mb-4">Invite a team member</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input type="email" value={inviteEmail} onChange={e=>setInviteEmail(e.target.value)} placeholder="colleague@sokotransit.com"
              className="col-span-2 px-4 py-2.5 bg-[var(--bg-elevated)] border border-[var(--border)] rounded-lg text-[var(--text-primary)] text-sm placeholder-gray-500 focus:outline-none focus:border-gold/40" />
            <select value={inviteRole} onChange={e=>setInviteRole(e.target.value as StaffRole)}
              className="px-4 py-2.5 bg-[var(--bg-elevated)] border border-[var(--border)] rounded-lg text-[var(--text-primary)] text-sm focus:outline-none focus:border-gold/40">
              {(['super_admin','ops','finance','support','analyst','conductor_manager'] as StaffRole[]).map(r=>(
                <option key={r} value={r}>{r.replace('_',' ')}</option>
              ))}
            </select>
          </div>
          <div className="flex gap-2 mt-3">
            <Button variant="primary" size="sm" disabled={!inviteEmail.includes('@')}>Send invite</Button>
            <Button size="sm" onClick={()=>setShowInvite(false)}>Cancel</Button>
          </div>
        </div>
      )}
      <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl">
        <DataTable columns={columns} data={MOCK_STAFF} rowKey={s=>s.id} />
      </div>
    </div>
  )
}
