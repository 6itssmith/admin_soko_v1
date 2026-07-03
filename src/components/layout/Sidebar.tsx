// src/components/layout/Sidebar.tsx
import { NavLink } from 'react-router-dom'
import { clsx } from 'clsx'
import {
  LayoutDashboard, Users, Ticket, CreditCard, Route, Bus,
  UserCog, HeadphonesIcon, Megaphone, BarChart3, ShieldCheck,
  Settings, ChevronLeft, Zap, X,
} from 'lucide-react'
import { useAdminStore } from '../../store/adminStore'

const NAV = [
  { path: '/admin',           label: 'Dashboard', Icon: LayoutDashboard, end: true },
  { path: '/admin/riders',    label: 'Riders',    Icon: Users },
  { path: '/admin/passes',    label: 'Passes',    Icon: Ticket },
  { path: '/admin/payments',  label: 'Payments',  Icon: CreditCard },
  { path: '/admin/routes',    label: 'Routes',    Icon: Route },
  { path: '/admin/fleet',     label: 'Fleet',     Icon: Bus },
  { path: '/admin/staff',     label: 'Staff',     Icon: UserCog },
  { path: '/admin/support',   label: 'Support',   Icon: HeadphonesIcon, badge: 7 },
  { path: '/admin/comms',     label: 'Comms',     Icon: Megaphone },
  { path: '/admin/reports',   label: 'Reports',   Icon: BarChart3 },
  { path: '/admin/audit',     label: 'Audit',     Icon: ShieldCheck },
  { path: '/admin/settings',  label: 'Settings',  Icon: Settings },
]

function NavItems({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  return (
    <nav className="flex-1 overflow-y-auto py-3 space-y-0.5 px-2">
      {NAV.map(({ path, label, Icon, badge, end }) => (
        <NavLink
          key={path}
          to={path}
          end={end}
          onClick={onNavigate}
          className={({ isActive }) => clsx(
            'flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm transition-colors group relative',
            isActive
              ? 'bg-gold/10 text-gold'
              : 'text-gray-400 hover:text-[var(--text-primary)] hover:bg-[var(--surface)]'
          )}
          title={collapsed ? label : undefined}
        >
          <Icon size={16} className="flex-shrink-0" />
          {!collapsed && (
            <>
              <span className="flex-1 truncate">{label}</span>
              {badge !== undefined && (
                <span className="bg-danger text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none">
                  {badge}
                </span>
              )}
            </>
          )}
          {collapsed && badge !== undefined && (
            <span className="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full" />
          )}
        </NavLink>
      ))}
    </nav>
  )
}

function Logo({ collapsed }: { collapsed: boolean }) {
  return (
    <div className="flex items-center gap-2.5 px-4 py-4 border-b border-[var(--border)] min-h-[57px]">
      <div className="w-7 h-7 bg-gold rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm shadow-gold/20">
        <Zap size={14} className="text-[#0A0A0A]" fill="currentColor" />
      </div>
      {!collapsed && (
        <div className="overflow-hidden">
          <p className="text-[var(--text-primary)] text-sm font-semibold leading-none">Soko Transit</p>
          <p className="text-gray-500 text-[10px] mt-0.5">Admin Console</p>
        </div>
      )}
    </div>
  )
}

/* ── Desktop sidebar — sticky, collapsible ── */
export function DesktopSidebar() {
  const { sidebarCollapsed, toggleSidebar } = useAdminStore()

  return (
    <aside className={clsx(
      'hidden lg:flex flex-col flex-shrink-0 bg-[var(--bg-secondary)] border-r border-[var(--border)]',
      'h-screen sticky top-0 transition-all duration-200',
      sidebarCollapsed ? 'w-16' : 'w-56'
    )}>
      <Logo collapsed={sidebarCollapsed} />
      <NavItems collapsed={sidebarCollapsed} />
      <button
        onClick={toggleSidebar}
        className="m-2 flex items-center justify-center gap-2 px-2.5 py-2 rounded-lg text-gray-500
                   hover:text-[var(--text-primary)] hover:bg-[var(--surface)] transition-colors text-sm
                   border border-[var(--border)]"
        title={sidebarCollapsed ? 'Expand' : 'Collapse'}
      >
        <ChevronLeft size={14} className={clsx('transition-transform', sidebarCollapsed && 'rotate-180')} />
        {!sidebarCollapsed && <span>Collapse</span>}
      </button>
    </aside>
  )
}

/* ── Mobile drawer — slides in from left ── */
export function MobileDrawer() {
  const { drawerOpen, setDrawerOpen } = useAdminStore()

  return (
    <>
      {/* Backdrop */}
      <div
        className={clsx(
          'lg:hidden fixed inset-0 z-40 bg-black/60 transition-opacity duration-200',
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <aside className={clsx(
        'lg:hidden fixed left-0 top-0 bottom-0 z-50 w-64 flex flex-col',
        'bg-[var(--bg-secondary)] border-r border-[var(--border)]',
        'transition-transform duration-200',
        drawerOpen ? 'translate-x-0' : '-translate-x-full'
      )}>
        <div className="flex items-center justify-between px-4 py-4 border-b border-[var(--border)] min-h-[57px]">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-gold rounded-lg flex items-center justify-center flex-shrink-0">
              <Zap size={14} className="text-[#0A0A0A]" fill="currentColor" />
            </div>
            <div>
              <p className="text-[var(--text-primary)] text-sm font-semibold leading-none">Soko Transit</p>
              <p className="text-gray-500 text-[10px] mt-0.5">Admin Console</p>
            </div>
          </div>
          <button
            onClick={() => setDrawerOpen(false)}
            className="text-gray-400 hover:text-[var(--text-primary)] p-1"
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <NavItems collapsed={false} onNavigate={() => setDrawerOpen(false)} />
      </aside>
    </>
  )
}

/* Default export for backward compat — renders both */
export default function Sidebar() {
  return (
    <>
      <DesktopSidebar />
      <MobileDrawer />
    </>
  )
}
