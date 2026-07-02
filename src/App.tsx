import { useEffect, useState } from 'react'
import { RouterProvider } from 'react-router-dom'
import { router } from './router'
import Splash from './components/Splash'

export default function App() {
  // Cold-load splash: show once per page load, then unmount the router
  // boots. After the first session, navigation is instant.
  const [booting, setBooting] = useState(true)

  // Lock body scroll while the splash is up so the page beneath doesn't
  // peek through on iOS bounce.
  useEffect(() => {
    document.body.style.overflow = booting ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [booting])

  if (booting) {
    return <Splash onDone={() => setBooting(false)} />
  }
  return <RouterProvider router={router} />
}
