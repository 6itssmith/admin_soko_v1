import { Search } from 'lucide-react'
interface SearchInputProps { value: string; onChange: (v: string) => void; placeholder?: string }
export function SearchInput({ value, onChange, placeholder = 'Search…' }: SearchInputProps) {
  return (
    <div className="relative">
      <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
      <input type="text" value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        className="pl-8 pr-4 py-2 bg-[var(--bg-elevated)] border border-[var(--border)] rounded-lg
                   text-sm text-[var(--text-primary)] placeholder-gray-500
                   focus:outline-none focus:border-gold/50 w-full sm:w-56 md:w-64" />
    </div>
  )
}
