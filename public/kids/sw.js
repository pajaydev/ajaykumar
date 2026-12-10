// Keeps the kids games working with no internet (on a plane, in the car).
// Pages are fetched fresh when online and fall back to the cache when not.

const CACHE = "kids-v1"
const GAMES = ["feed-the-monster", "balloon-sky"]
const FILES = [
  "/kids/",
  "/kids/play/index.html",
  "/kids/kids.js",
  "/kids/manifest.webmanifest",
  "/kids/icon-180.png",
  "/kids/icon-192.png",
  "/kids/icon-512.png",
  ...GAMES.flatMap((game) => [
    `/kids/${game}/index.html`,
    `/kids/${game}/game.js`,
    `/kids/${game}/style.css`,
  ]),
]
// Bits of the main site the grown-ups page shows.
const SITE_FILES = ["/profile.jpg", "/favicon-32.png", "/favicon-16.png"]
const NETWORK_TIMEOUT_MS = 4000

// Safari refuses a page served from a redirected response, so store a clean copy.
async function clean(response) {
  if (!response.redirected) return response
  const body = await response.blob()
  return new Response(body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  })
}

async function cacheFile(cache, url) {
  try {
    const response = await fetch(url, { cache: "reload" })
    if (response.ok) await cache.put(url, await clean(response))
  } catch {
    // offline during install, it gets cached on the next visit instead
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE)
      await Promise.all(
        [...FILES, ...SITE_FILES].map((url) => cacheFile(cache, url))
      )

      // The grown-ups page is built by Next.js, so also keep the scripts and
      // styles it points at.
      const page = await cache.match("/kids/")
      if (page) {
        const html = await page.text()
        const assets = new Set(
          html.match(/\/_next\/static\/[^"'\s)\\]+/g) || []
        )
        await Promise.all([...assets].map((url) => cacheFile(cache, url)))
      }
      await self.skipWaiting()
    })()
  )
})

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key !== CACHE) await caches.delete(key)
      await self.clients.claim()
    })()
  )
})

// "/kids/play/" and "/kids/play/index.html" are the same page.
function alternate(path) {
  if (path.endsWith("/")) return `${path}index.html`
  if (path.endsWith("/index.html")) return path.slice(0, -"index.html".length)
  return null
}

async function fromCache(request) {
  const cache = await caches.open(CACHE)
  const url = new URL(request.url)
  const hit = await cache.match(request, { ignoreSearch: true })
  if (hit) return hit
  const other = alternate(url.pathname)
  return other ? cache.match(other) : undefined
}

async function networkFirst(request) {
  const cache = await caches.open(CACHE)
  try {
    const response = await Promise.race([
      fetch(request),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("timeout")), NETWORK_TIMEOUT_MS)
      ),
    ])
    if (response.ok) {
      const copy = await clean(response)
      cache.put(request, copy.clone())
      return copy
    }
    return (await fromCache(request)) || response
  } catch {
    return (await fromCache(request)) || Response.error()
  }
}

async function cacheFirst(request) {
  const hit = await fromCache(request)
  if (hit) return hit
  const response = await fetch(request)
  if (response.ok) (await caches.open(CACHE)).put(request, response.clone())
  return response
}

self.addEventListener("fetch", (event) => {
  const { request } = event
  if (request.method !== "GET") return
  const url = new URL(request.url)
  if (url.origin !== location.origin) return

  // Next.js file names change whenever their contents do, so a cached copy is always right.
  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(cacheFirst(request))
  } else if (
    url.pathname.startsWith("/kids/") ||
    SITE_FILES.includes(url.pathname)
  ) {
    event.respondWith(networkFirst(request))
  }
})
