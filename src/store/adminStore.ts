import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { StaffUser } from '../types'

interface AdminStoreState {
  staff: StaffUser | null
  isAuthenticated: boolean
  sidebarCollapsed: boolean
  env: 'live' | 'staging'
  login: (staff: StaffUser) => void
  logout: () => void
  toggleSidebar: () => void
  setEnv: (env: 'live' | 'staging') => void
}

export const useAdminStore = create<AdminStoreState>()(
  persist(
    (set) => ({
      staff: null,
      isAuthenticated: false,
      sidebarCollapsed: false,
      env: 'live',
      login: (staff) => set({ staff, isAuthenticated: true }),
      logout: () => set({ staff: null, isAuthenticated: false }),
      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setEnv: (env) => set({ env }),
    }),
    { name: 'soko-admin' }
  )
)
