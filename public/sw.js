/* Soko Transit Admin — service worker
 *
 * Strategy:
 *   • Pre-cache the app shell (manifest, icons, fonts CSS) on install.
 *   • Network-first for navigations and JS/CSS — fall back to cache offline.
 *   • Stale-while-revalidate for images, fonts, and the splash video so
 *     the launch experience works offline.
 *
 * Bumping the cache version below forces clients to discard the old cache
 * and re-install on next load.
 */
const VERSION = 'soko-admin-v1'
const SHELL = [
  '/',
  '/admin',
  '/admin/login',
  '/manifest.json',
  '/favicon.png',
  '/apple-touch-icon.png',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/soko-logo.jpeg',
  '/loading.mp4',
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(VERSION)
      // addAll is atomic — if any URL fails the install fails.
      // Filter out anything that 404s so a missing asset doesn't break install.
      await Promise.all(
        SHELL.map(async (url) => {
          try {
            const res = await fetch(url, { cache: 'no-cache' })
            if (res.ok) await cache.put(url, res.clone())
          } catch (_) { /* ignore — network may be unavailable on install */ }
        }),
      )
      await self.skipWaiting()
    })(),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))
      await self.clients.claim()
    })(),
  )
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET') return

  const url = new URL(req.url)
  if (url.origin !== self.location.origin) return // ignore cross-origin

  // 1. Navigations and HMR — network first, fall back to cache, then /.
  if (req.mode === 'navigate' || req.destination === 'document') {
    event.respondWith(networkFirst(req))
    return
  }

  // 2. JS / CSS bundles — network first so deploys roll out cleanly.
  if (req.destination === 'script' || req.destination === 'style') {
    event.respondWith(networkFirst(req))
    return
  }

  // 3. Images, fonts, and the splash video — stale-while-revalidate.
  if (
    req.destination === 'image' ||
    req.destination === 'font' ||
    req.destination === 'media' ||
    url.pathname.endsWith('.mp4')
  ) {
    event.respondWith(staleWhileRevalidate(req))
    return
  }

  // 4. Everything else — try cache, then network.
  event.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).catch(() => hit)),
  )
})

async function networkFirst(req) {
  const cache = await caches.open(VERSION)
  try {
    const res = await fetch(req)
    if (res.ok) cache.put(req, res.clone())
    return res
  } catch (err) {
    const hit = await cache.match(req)
    if (hit) return hit
    // Last-resort offline shell: serve /admin so the SPA router can boot.
    const shell = await cache.match('/admin')
    if (shell) return shell
    throw err
  }
}

async function staleWhileRevalidate(req) {
  const cache = await caches.open(VERSION)
  const hit = await cache.match(req)
  const network = fetch(req)
    .then((res) => {
      if (res.ok) cache.put(req, res.clone())
      return res
    })
    .catch(() => hit)
  return hit || network
}
