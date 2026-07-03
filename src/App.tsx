// src/App.tsx
import { useEffect, useState } from 'react'
import { RouterProvider } from 'react-router-dom'
import { router } from './router'
import Splash from './components/Splash'
import { useAdminStore } from './store/adminStore'

export default function App() {
  const [booting, setBooting] = useState(true)
  const { theme } = useAdminStore()

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement
    if (theme === 'light') {
      root.classList.remove('dark')
      root.classList.add('light')
    } else {
      root.classList.remove('light')
      root.classList.add('dark')
    }
  }, [theme])

  // Lock scroll during splash
  useEffect(() => {
    document.body.style.overflow = booting ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [booting])

  if (booting) return <Splash onDone={() => setBooting(false)} />
  return <RouterProvider router={router} />
}
