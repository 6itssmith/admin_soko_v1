// src/components/ui/KpiCard.tsx
import { TrendingUp, TrendingDown } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface KpiCardProps {
  label: string
  value: string
  delta?: number
  deltaLabel?: string
  Icon: LucideIcon
  iconColor?: string
}

export function KpiCard({ label, value, delta, deltaLabel, Icon, iconColor = 'text-green-cta' }: KpiCardProps) {
  const positive = delta !== undefined && delta >= 0
  return (
    <div className="bg-[var(--bg-card)] rounded-xl p-4 flex flex-col gap-3 border border-[var(--border)] hover:border-[var(--border)] transition-colors">
      <div className="flex items-center justify-between">
        <span className="text-gray-400 text-xs font-medium">{label}</span>
        <div className={`w-8 h-8 rounded-lg bg-[var(--surface)] flex items-center justify-center ${iconColor}`}>
          <Icon size={16} />
        </div>
      </div>
      <div>
        <p className="text-[var(--text-primary)] text-2xl font-semibold leading-none">{value}</p>
        {delta !== undefined && (
          <div className={`flex items-center gap-1 mt-1.5 text-xs ${positive ? 'text-green-cta' : 'text-danger'}`}>
            {positive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            <span>{positive ? '+' : ''}{delta}% {deltaLabel ?? 'vs yesterday'}</span>
          </div>
        )}
      </div>
    </div>
  )
}
