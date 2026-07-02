import { NavLink } from 'react-router-dom'
import { clsx } from 'clsx'
import {
  LayoutDashboard, Users, Ticket, CreditCard, Route, Bus,
  UserCog, HeadphonesIcon, Megaphone, BarChart3, ShieldCheck,
  Settings, ChevronLeft, Zap,
} from 'lucide-react'
import { useAdminStore } from '../../store/adminStore'

const NAV = [
  { path: '/admin', label: 'Dashboard', Icon: LayoutDashboard, end: true },
  { path: '/admin/riders', label: 'Riders', Icon: Users },
  { path: '/admin/passes', label: 'Passes', Icon: Ticket },
  { path: '/admin/payments', label: 'Payments', Icon: CreditCard },
  { path: '/admin/routes', label: 'Routes', Icon: Route },
  { path: '/admin/fleet', label: 'Fleet', Icon: Bus },
  { path: '/admin/staff', label: 'Staff', Icon: UserCog },
  { path: '/admin/support', label: 'Support', Icon: HeadphonesIcon, badge: 7 },
  { path: '/admin/comms', label: 'Comms', Icon: Megaphone },
  { path: '/admin/reports', label: 'Reports', Icon: BarChart3 },
  { path: '/admin/audit', label: 'Audit', Icon: ShieldCheck },
  { path: '/admin/settings', label: 'Settings', Icon: Settings },
]

export default function Sidebar() {
  const { sidebarCollapsed, toggleSidebar } = useAdminStore()

  return (
    <aside className={clsx(
      'flex-shrink-0 bg-bg-secondary border-r border-white/5 flex flex-col transition-all duration-200 h-screen sticky top-0',
      sidebarCollapsed ? 'w-16' : 'w-56'
    )}>
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 py-4 border-b border-white/5 min-h-[57px]">
        <div className="w-7 h-7 bg-gold rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm shadow-gold/20">
          <Zap size={14} className="text-bg-primary" fill="currentColor" />
        </div>
        {!sidebarCollapsed && (
          <div className="overflow-hidden">
            <p className="text-white text-sm font-semibold leading-none">Soko Transit</p>
            <p className="text-gray-500 text-[10px] mt-0.5">Admin Console</p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 space-y-0.5 px-2">
        {NAV.map(({ path, label, Icon, badge, end }) => (
          <NavLink
            key={path}
            to={path}
            end={end}
            className={({ isActive }) => clsx(
              'flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm transition-colors group relative',
              isActive
                ? 'bg-gold/10 text-gold'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            )}
            title={sidebarCollapsed ? label : undefined}
          >
            <Icon size={16} className="flex-shrink-0" />
            {!sidebarCollapsed && (
              <>
                <span className="flex-1 truncate">{label}</span>
                {badge !== undefined && (
                  <span className="bg-danger text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none">
                    {badge}
                  </span>
                )}
              </>
            )}
            {sidebarCollapsed && badge !== undefined && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full" />
            )}
          </NavLink>
        ))}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={toggleSidebar}
        className="m-2 flex items-center justify-center gap-2 px-2.5 py-2 rounded-lg text-gray-500 hover:text-white hover:bg-white/5 transition-colors text-sm border border-white/5"
        title={sidebarCollapsed ? 'Expand' : 'Collapse'}
      >
        <ChevronLeft size={14} className={clsx('transition-transform', sidebarCollapsed && 'rotate-180')} />
        {!sidebarCollapsed && <span>Collapse</span>}
      </button>
    </aside>
  )
}
