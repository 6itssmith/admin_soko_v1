// src/pages/settings/Settings.tsx
import { useState } from 'react'
import { Save, ToggleLeft, ToggleRight } from 'lucide-react'
import { PageHeader } from '../../components/ui/PageHeader'
import { Button } from '../../components/ui/Button'
import { clsx } from 'clsx'

type Section = 'plans' | 'loyalty' | 'gateways' | 'branding' | 'features' | 'roles'

const SECTIONS: { id: Section; label: string }[] = [
  { id: 'plans', label: 'Plans & pricing' },
  { id: 'loyalty', label: 'Loyalty rules' },
  { id: 'gateways', label: 'Payment gateways' },
  { id: 'branding', label: 'Branding' },
  { id: 'features', label: 'Feature flags' },
  { id: 'roles', label: 'Roles & permissions' },
]

function Toggle({ enabled, onChange }: { enabled: boolean; onChange: (v: boolean) => void }) {
  return (
    <button onClick={() => onChange(!enabled)} className={`transition-colors ${enabled ? 'text-green-cta' : 'text-gray-600'}`}>
      {enabled ? <ToggleRight size={24} /> : <ToggleLeft size={24} />}
    </button>
  )
}

function Row({ label, children, sub }: { label: string; sub?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-4 border-b border-[var(--border)] last:border-0 gap-4">
      <div>
        <p className="text-[var(--text-primary)] text-sm">{label}</p>
        {sub && <p className="text-gray-500 text-xs mt-0.5">{sub}</p>}
      </div>
      <div className="flex-shrink-0">{children}</div>
    </div>
  )
}

function NumberInput({ value, onChange, prefix }: { value: number; onChange: (v: number) => void; prefix?: string }) {
  return (
    <div className="flex items-center gap-1.5">
      {prefix && <span className="text-gray-400 text-xs">{prefix}</span>}
      <input
        type="number"
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="w-24 px-3 py-1.5 bg-[var(--bg-elevated)] border border-[var(--border)] rounded-lg text-[var(--text-primary)] text-sm text-right focus:outline-none focus:border-green-cta/40"
      />
    </div>
  )
}

export default function Settings() {
  const [section, setSection] = useState<Section>('plans')

  // Plans & pricing state
  const [dailyMult, setDailyMult] = useState(2)
  const [weeklyMult, setWeeklyMult] = useState(6)
  const [monthlyMult, setMonthlyMult] = useState(22)
  const [minTopUp, setMinTopUp] = useState(50)

  // Loyalty
  const [loyaltyDiv, setLoyaltyDiv] = useState(10)

  // Gateways
  const [mpesaOn, setMpesaOn] = useState(true)
  const [stripeOn, setStripeOn] = useState(true)
  const [paypalOn, setPaypalOn] = useState(false)
  const [mpesaShortcode, setMpesaShortcode] = useState('174379')

  // Features
  const [aiChat, setAiChat] = useState(true)
  const [googleSignIn, setGoogleSignIn] = useState(true)
  const [operatorModal, setOperatorModal] = useState(true)

  return (
    <div>
      <PageHeader title="Settings" subtitle="Global platform configuration" />

      <div className="flex gap-5 flex-col lg:flex-row">
        {/* Section nav */}
        <div className="lg:w-44 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible">
          {SECTIONS.map(s => (
            <button key={s.id} onClick={() => setSection(s.id)}
              className={clsx(
                'px-3 py-2 rounded-lg text-sm font-medium text-left whitespace-nowrap transition-colors',
                section === s.id ? 'bg-green-cta/10 text-green-cta' : 'text-gray-400 hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
              )}>
              {s.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 bg-[var(--bg-card)] border border-[var(--border)] rounded-xl px-5">
          {section === 'plans' && (
            <div>
              <h3 className="text-[var(--text-primary)] text-sm font-semibold pt-5 pb-2">Pass plan multipliers</h3>
              <p className="text-gray-500 text-xs mb-2">Price = single-trip fare × multiplier</p>
              <Row label="Daily" sub="trips per day × multiplier"><NumberInput value={dailyMult} onChange={setDailyMult} prefix="×" /></Row>
              <Row label="Weekly" sub="typically 6 trips (3 per day, 2 days)"><NumberInput value={weeklyMult} onChange={setWeeklyMult} prefix="×" /></Row>
              <Row label="Monthly" sub="typically 22 working days"><NumberInput value={monthlyMult} onChange={setMonthlyMult} prefix="×" /></Row>
              <Row label="Minimum top-up" sub="enforced in Wallet.tsx"><NumberInput value={minTopUp} onChange={setMinTopUp} prefix="KES" /></Row>
              <div className="py-4"><Button variant="primary" size="sm"><Save size={13} /> Save changes</Button></div>
            </div>
          )}

          {section === 'loyalty' && (
            <div>
              <h3 className="text-[var(--text-primary)] text-sm font-semibold pt-5 pb-4">Loyalty formula</h3>
              <Row label="Points per KES spent" sub="loyaltyPoints = floor(amount ÷ divisor)">
                <NumberInput value={loyaltyDiv} onChange={setLoyaltyDiv} prefix="÷" />
              </Row>
              <Row label="Preview" sub="KES 1,200 Weekly pass">
                <span className="text-gold text-sm font-semibold">{Math.floor(1200 / loyaltyDiv)} pts</span>
              </Row>
              <div className="py-4"><Button variant="primary" size="sm"><Save size={13} /> Save</Button></div>
            </div>
          )}

          {section === 'gateways' && (
            <div>
              <h3 className="text-[var(--text-primary)] text-sm font-semibold pt-5 pb-4">Payment gateways</h3>
              <Row label="M-Pesa (Daraja)" sub="Safaricom STK Push · Paybill/Till"><Toggle enabled={mpesaOn} onChange={setMpesaOn} /></Row>
              {mpesaOn && (
                <Row label="M-Pesa shortcode / Till">
                  <input value={mpesaShortcode} onChange={e => setMpesaShortcode(e.target.value)}
                    className="w-32 px-3 py-1.5 bg-[var(--bg-elevated)] border border-[var(--border)] rounded-lg text-[var(--text-primary)] text-sm font-mono focus:outline-none focus:border-green-cta/40" />
                </Row>
              )}
              <Row label="Stripe" sub="Card payments"><Toggle enabled={stripeOn} onChange={setStripeOn} /></Row>
              <Row label="PayPal" sub="PayPal Checkout"><Toggle enabled={paypalOn} onChange={setPaypalOn} /></Row>
              <div className="py-4"><Button variant="primary" size="sm"><Save size={13} /> Save</Button></div>
            </div>
          )}

          {section === 'branding' && (
            <div>
              <h3 className="text-[var(--text-primary)] text-sm font-semibold pt-5 pb-4">Branding</h3>
              <Row label="Primary accent colour" sub="Green CTA (#22C55E)">
                <input type="color" defaultValue="#22C55E" className="w-10 h-8 rounded cursor-pointer bg-transparent border border-[var(--border)]" />
              </Row>
              <Row label="Gold accent" sub="#D4AF37">
                <input type="color" defaultValue="#D4AF37" className="w-10 h-8 rounded cursor-pointer bg-transparent border border-[var(--border)]" />
              </Row>
              <Row label="Logo" sub="PNG · SVG · max 2MB">
                <Button size="sm">Upload</Button>
              </Row>
              <Row label="Splash video" sub="Replaces public/loading.mp4">
                <Button size="sm">Upload</Button>
              </Row>
              <div className="py-4"><Button variant="primary" size="sm"><Save size={13} /> Save</Button></div>
            </div>
          )}

          {section === 'features' && (
            <div>
              <h3 className="text-[var(--text-primary)] text-sm font-semibold pt-5 pb-4">Feature flags</h3>
              <Row label="AI chat" sub="In-app rider support chatbot"><Toggle enabled={aiChat} onChange={setAiChat} /></Row>
              <Row label="Google Sign-In" sub="OAuth2 on auth screen"><Toggle enabled={googleSignIn} onChange={setGoogleSignIn} /></Row>
              <Row label="Operator modal" sub="Conductor login entry on Home screen"><Toggle enabled={operatorModal} onChange={setOperatorModal} /></Row>
              <div className="py-4"><Button variant="primary" size="sm"><Save size={13} /> Save</Button></div>
            </div>
          )}

          {section === 'roles' && (
            <div className="py-5">
              <h3 className="text-[var(--text-primary)] text-sm font-semibold mb-4">Role permission matrix</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-[var(--border)]">
                      <th className="text-left py-2 pr-4 text-gray-400 font-medium">Permission</th>
                      {['super_admin','ops','finance','support','analyst'].map(r => (
                        <th key={r} className="text-center py-2 px-2 text-gray-400 font-medium capitalize">{r.replace('_','\n')}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { perm: 'View riders', roles: [true, true, false, true, true] },
                      { perm: 'Suspend rider', roles: [true, true, false, false, false] },
                      { perm: 'Refund payment', roles: [true, false, true, false, false] },
                      { perm: 'Edit routes', roles: [true, true, false, false, false] },
                      { perm: 'Invite staff', roles: [true, false, false, false, false] },
                      { perm: 'View reports', roles: [true, true, true, false, true] },
                      { perm: 'Export data', roles: [true, true, true, false, true] },
                    ].map(({ perm, roles }) => (
                      <tr key={perm} className="border-b border-[var(--border)]">
                        <td className="py-2.5 pr-4 text-gray-300">{perm}</td>
                        {roles.map((allowed, i) => (
                          <td key={i} className="text-center py-2.5 px-2">
                            {allowed ? <span className="text-green-cta">✓</span> : <span className="text-gray-700">—</span>}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
