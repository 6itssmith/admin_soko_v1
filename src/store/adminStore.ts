// src/store/adminStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { StaffUser } from '../types'

export type Theme = 'dark' | 'light'

interface AdminStoreState {
  staff: StaffUser | null
  isAuthenticated: boolean
  sidebarCollapsed: boolean   // desktop only
  drawerOpen: boolean          // mobile drawer
  env: 'live' | 'staging'
  theme: Theme
  login: (staff: StaffUser) => void
  logout: () => void
  toggleSidebar: () => void
  setDrawerOpen: (open: boolean) => void
  setEnv: (env: 'live' | 'staging') => void
  setTheme: (theme: Theme) => void
}

export const useAdminStore = create<AdminStoreState>()(
  persist(
    (set) => ({
      staff: null,
      isAuthenticated: false,
      sidebarCollapsed: false,
      drawerOpen: false,
      env: 'live',
      theme: 'dark',

      login:          (staff) => set({ staff, isAuthenticated: true }),
      logout:         () => set({ staff: null, isAuthenticated: false }),
      toggleSidebar:  () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setDrawerOpen:  (open) => set({ drawerOpen: open }),
      setEnv:         (env) => set({ env }),
      setTheme:       (theme) => set({ theme }),
    }),
    { name: 'soko-admin' }
  )
)
