import { clsx } from 'clsx'
type Variant = 'green' | 'red' | 'gold' | 'blue' | 'gray' | 'orange'
const styles: Record<Variant, string> = {
  green:  'bg-green-cta/15 text-green-cta',
  red:    'bg-danger/15 text-danger',
  gold:   'bg-gold/15 text-gold',
  blue:   'bg-info/15 text-blue-400',
  gray:   'bg-[var(--surface)] text-gray-400',
  orange: 'bg-warning/15 text-warning',
}
const dotColors: Record<Variant, string> = {
  green: 'bg-green-cta', red: 'bg-danger', gold: 'bg-gold',
  blue: 'bg-blue-400', gray: 'bg-gray-400', orange: 'bg-warning',
}
export function Badge({ label, variant = 'gray', dot }: { label: string; variant?: Variant; dot?: boolean }) {
  return (
    <span className={clsx('inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap', styles[variant])}>
      {dot && <span className={clsx('w-1.5 h-1.5 rounded-full flex-shrink-0', dotColors[variant])} />}
      {label}
    </span>
  )
}
