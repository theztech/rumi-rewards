/* Deliberately excludes all membership documents, APIs, RSC and token URLs. */
const CACHE = "jahangir-public-shell-v2"
const ASSETS = [
  "/offline.html",
  "/icons/app-192.png",
  "/icons/app-512.png",
  "/icons/maskable-512.png",
  "/icons/apple-touch-icon.png",
  "/brand/rumi.svg",
  "/brand/rumi-ink.svg",
  "/brand/rumi-atmosphere.webp",
]
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)))
})
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter(
              (key) => key.startsWith("jahangir-public-shell-") && key !== CACHE
            )
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  )
})
self.addEventListener("fetch", (event) => {
  const request = event.request
  const url = new URL(request.url)
  if (request.method !== "GET" || url.origin !== self.location.origin) return
  if (request.mode === "navigate") {
    // Network only. Never persist HTML, credentials, balances, or member tokens.
    event.respondWith(
      fetch(request).catch(() =>
        caches
          .match("/offline.html")
          .then((response) => response || Response.error())
      )
    )
    return
  }
  if (url.search || !ASSETS.includes(url.pathname)) return
  event.respondWith(
    caches.match(url.pathname).then((response) => response || fetch(request))
  )
})
