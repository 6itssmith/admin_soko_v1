import { clsx } from 'clsx'
type Variant = 'primary' | 'secondary' | 'danger' | 'ghost'
type Size = 'sm' | 'md'
const variants: Record<Variant, string> = {
  primary:   'bg-green-cta hover:bg-green-dark text-white',
  secondary: 'bg-[var(--bg-elevated)] hover:bg-[var(--surface)] text-[var(--text-primary)] border border-[var(--border)]',
  danger:    'bg-danger/10 hover:bg-danger/20 text-danger border border-danger/20',
  ghost:     'hover:bg-[var(--surface)] text-gray-400 hover:text-[var(--text-primary)]',
}
const sizes: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-xs rounded-lg',
  md: 'px-4 py-2 text-sm rounded-lg',
}
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant; size?: Size; children: React.ReactNode
}
export function Button({ variant = 'secondary', size = 'md', className, children, ...props }: ButtonProps) {
  return (
    <button {...props} className={clsx(
      'inline-flex items-center gap-2 font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed',
      variants[variant], sizes[size], className
    )}>
      {children}
    </button>
  )
}
