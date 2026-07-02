import { useState } from 'react'
import { Search, ChevronDown, LogOut, Menu } from 'lucide-react'
import { useAdminStore } from '../../store/adminStore'
import { useNavigate } from 'react-router-dom'
import { clsx } from 'clsx'

export default function TopBar() {
  const { staff, env, setEnv, logout, toggleSidebar } = useAdminStore()
  const navigate = useNavigate()
  const [profileOpen, setProfileOpen] = useState(false)
  const [envOpen, setEnvOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  return (
    <header className="h-14 bg-bg-secondary border-b border-white/5 flex items-center px-4 gap-3 sticky top-0 z-30 flex-shrink-0">
      {/* Mobile sidebar toggle */}
      <button onClick={toggleSidebar} className="lg:hidden text-gray-400 hover:text-white p-1">
        <Menu size={18} />
      </button>

      {/* Global search */}
      <div className="relative flex-1 max-w-sm">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
        <input
          type="text"
          placeholder="Search riders, passes, routes… (⌘K)"
          className="w-full pl-9 pr-4 py-1.5 bg-bg-elevated border border-white/10 rounded-lg text-xs text-white placeholder-gray-500 focus:outline-none focus:border-green-cta/40"
        />
      </div>

      <div className="flex items-center gap-2 ml-auto">
        {/* Environment switcher */}
        <div className="relative">
          <button
            onClick={() => setEnvOpen(o => !o)}
            className={clsx(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors',
              env === 'live'
                ? 'bg-green-cta/10 border-green-cta/30 text-green-cta'
                : 'bg-warning/10 border-warning/30 text-warning'
            )}
          >
            <span className={clsx('w-1.5 h-1.5 rounded-full', env === 'live' ? 'bg-green-cta' : 'bg-warning')} />
            {env === 'live' ? 'Live' : 'Staging'}
            <ChevronDown size={12} />
          </button>
          {envOpen && (
            <div className="absolute right-0 top-full mt-1 bg-bg-card border border-white/10 rounded-lg py-1 min-w-[120px] z-50 shadow-xl">
              {(['live', 'staging'] as const).map(e => (
                <button
                  key={e}
                  onClick={() => { setEnv(e); setEnvOpen(false) }}
                  className={clsx('w-full text-left px-3 py-1.5 text-xs hover:bg-white/5 capitalize', env === e ? 'text-green-cta' : 'text-gray-300')}
                >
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
            className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-white/5 transition-colors"
          >
            <div className="w-7 h-7 rounded-full bg-green-cta/20 flex items-center justify-center text-green-cta text-xs font-bold">
              {staff?.name?.slice(0, 1) ?? 'A'}
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-white text-xs font-medium leading-none">{staff?.name ?? 'Admin'}</p>
              <p className="text-gray-500 text-[10px] capitalize mt-0.5">{staff?.role?.replace('_', ' ')}</p>
            </div>
            <ChevronDown size={12} className="text-gray-400" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-full mt-1 bg-bg-card border border-white/10 rounded-xl py-1 min-w-[160px] z-50 shadow-xl">
              <div className="px-3 py-2 border-b border-white/5">
                <p className="text-white text-xs font-medium">{staff?.name}</p>
                <p className="text-gray-400 text-[10px]">{staff?.email}</p>
              </div>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs text-danger hover:bg-danger/5 transition-colors"
              >
                <LogOut size={13} /> Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
