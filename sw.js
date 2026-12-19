// Service worker: offline-first cache for the Reporting Automation Specialist.
// Bump VERSION whenever any cached asset changes.
const VERSION = 'ras-v1.0.0'
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/styles.css',
  './js/app.bundle.js',
  './vendor/xlsx.js',
  './vendor/pptxgen.bundle.js',
  './assets/logo.svg',
  './assets/icon.ico',
  './assets/icon-192.png',
  './assets/icon-512.png'
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(VERSION)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return
  event.respondWith(
    caches.match(event.request).then((hit) => {
      if (hit) return hit
      return fetch(event.request)
        .then((response) => {
          const copy = response.clone()
          caches.open(VERSION).then((cache) => cache.put(event.request, copy))
          return response
        })
        .catch(() => caches.match('./index.html'))
    })
  )
})
