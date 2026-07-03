// src/components/layout/TopBar.tsx
import { useState } from 'react'
import { Search, ChevronDown, LogOut, Menu, Sun, Moon } from 'lucide-react'
import { useAdminStore } from '../../store/adminStore'
import { useNavigate } from 'react-router-dom'
import { clsx } from 'clsx'

export default function TopBar() {
  const { staff, env, setEnv, logout, setDrawerOpen, theme, setTheme } = useAdminStore()
  const navigate = useNavigate()
  const [profileOpen, setProfileOpen] = useState(false)
  const [envOpen, setEnvOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  return (
    <header className="h-14 bg-[var(--bg-secondary)] border-b border-[var(--border)] flex items-center px-3 md:px-4 gap-2 md:gap-3 sticky top-0 z-30 flex-shrink-0">

      {/* Mobile hamburger → opens drawer */}
      <button
        onClick={() => setDrawerOpen(true)}
        className="lg:hidden text-gray-400 hover:text-[var(--text-primary)] p-1.5 rounded-lg hover:bg-[var(--surface)] transition-colors"
        aria-label="Open menu"
      >
        <Menu size={18} />
      </button>

      {/* Global search */}
      <div className="relative flex-1 max-w-xs md:max-w-sm">
        <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
        <input
          type="text"
          placeholder="Search… (⌘K)"
          className="w-full pl-8 pr-3 py-1.5 bg-[var(--bg-elevated)] border border-[var(--border)] rounded-lg
                     text-xs text-[var(--text-primary)] placeholder-gray-500
                     focus:outline-none focus:border-gold/40"
        />
      </div>

      <div className="flex items-center gap-1.5 md:gap-2 ml-auto">

        {/* Dark / Light toggle */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400
                     hover:text-[var(--text-primary)] hover:bg-[var(--surface)] transition-colors"
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
        </button>

        {/* Environment switcher */}
        <div className="relative hidden sm:block">
          <button
            onClick={() => setEnvOpen(o => !o)}
            className={clsx(
              'flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors',
              env === 'live'
                ? 'bg-gold/10 border-gold/30 text-gold'
                : 'bg-warning/10 border-warning/30 text-warning'
            )}
          >
            <span className={clsx('w-1.5 h-1.5 rounded-full', env === 'live' ? 'bg-green-cta' : 'bg-warning')} />
            {env === 'live' ? 'Live' : 'Staging'}
            <ChevronDown size={11} />
          </button>
          {envOpen && (
            <div className="absolute right-0 top-full mt-1 bg-[var(--bg-card)] border border-[var(--border)]
                            rounded-lg py-1 min-w-[110px] z-50 shadow-xl">
              {(['live', 'staging'] as const).map(e => (
                <button key={e} onClick={() => { setEnv(e); setEnvOpen(false) }}
                  className={clsx('w-full text-left px-3 py-1.5 text-xs hover:bg-[var(--surface)] capitalize',
                    env === e ? 'text-green-cta' : 'text-gray-300')}>
                  {e}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => setProfileOpen(o => !o)}
            className="flex items-center gap-1.5 md:gap-2 px-1.5 md:px-2 py-1.5 rounded-lg
                       hover:bg-[var(--surface)] transition-colors"
          >
            <div className="w-7 h-7 rounded-full bg-gold/20 flex items-center justify-center
                            text-gold text-xs font-bold flex-shrink-0">
              {staff?.name?.slice(0, 1) ?? 'A'}
            </div>
            <div className="hidden md:block text-left">
              <p className="text-[var(--text-primary)] text-xs font-medium leading-none">
                {staff?.name ?? 'Admin'}
              </p>
              <p className="text-gray-500 text-[10px] capitalize mt-0.5">
                {staff?.role?.replace('_', ' ')}
              </p>
            </div>
            <ChevronDown size={11} className="text-gray-400 hidden md:block" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-full mt-1 bg-[var(--bg-card)] border border-[var(--border)]
                            rounded-xl py-1 min-w-[160px] z-50 shadow-xl">
              <div className="px-3 py-2 border-b border-[var(--border)]">
                <p className="text-[var(--text-primary)] text-xs font-medium">{staff?.name}</p>
                <p className="text-gray-400 text-[10px]">{staff?.email}</p>
              </div>
              {/* Mobile env picker */}
              <div className="sm:hidden border-b border-[var(--border)] py-1 px-1">
                {(['live', 'staging'] as const).map(e => (
                  <button key={e} onClick={() => { setEnv(e); setProfileOpen(false) }}
                    className={clsx('w-full text-left px-3 py-1.5 text-xs capitalize rounded',
                      env === e ? 'text-green-cta' : 'text-gray-400')}>
                    {e}
                  </button>
                ))}
              </div>
              <button onClick={handleLogout}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs text-danger
                           hover:bg-danger/5 transition-colors">
                <LogOut size={13} /> Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
