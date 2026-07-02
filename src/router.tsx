// src/router.tsx
import { createBrowserRouter, Navigate } from 'react-router-dom'
import AdminLayout from './components/layout/AdminLayout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Riders from './pages/riders/Riders'
import RiderDetail from './pages/riders/RiderDetail'
import Passes from './pages/passes/Passes'
import Payments from './pages/payments/Payments'
import Routes from './pages/routes/Routes'
import Fleet from './pages/fleet/Fleet'
import Staff from './pages/staff/Staff'
import Support from './pages/support/Support'
import Comms from './pages/comms/Comms'
import Reports from './pages/reports/Reports'
import Audit from './pages/audit/Audit'
import Settings from './pages/settings/Settings'
import { useAdminStore } from './store/adminStore'

function Guard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAdminStore()
  if (!isAuthenticated) return <Navigate to="/admin/login" replace />
  return <>{children}</>
}

export const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/admin" replace /> },
  { path: '/admin/login', element: <Login /> },
  {
    path: '/admin',
    element: <Guard><AdminLayout /></Guard>,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'riders', element: <Riders /> },
      { path: 'riders/:id', element: <RiderDetail /> },
      { path: 'passes', element: <Passes /> },
      { path: 'payments', element: <Payments /> },
      { path: 'routes', element: <Routes /> },
      { path: 'fleet', element: <Fleet /> },
      { path: 'staff', element: <Staff /> },
      { path: 'support', element: <Support /> },
      { path: 'comms', element: <Comms /> },
      { path: 'reports', element: <Reports /> },
      { path: 'audit', element: <Audit /> },
      { path: 'settings', element: <Settings /> },
    ],
  },
  { path: '*', element: <Navigate to="/admin" replace /> },
])
