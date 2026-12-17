const APP_CACHE_NAME = 'sonare-v2';

const CORE_SHELL_URLS = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/pwa-192x192.png',
  '/pwa-512x512.png',
  '/apple-touch-icon.png',
  '/favicon.svg',
  '/icons.svg',
];

/**
 * Collects all same-origin scripts, stylesheets, icons, and core shell URLs
 * currently referenced by the document and stores them in Cache Storage.
 */
export async function cacheAppShellForOffline(): Promise<number> {
  if (typeof window === 'undefined' || typeof caches === 'undefined') {
    return 0;
  }

  const urls = new Set<string>(CORE_SHELL_URLS);
  const origin = window.location.origin;

  document.querySelectorAll('script[src], link[href]').forEach((el) => {
    const raw = el.getAttribute('src') || el.getAttribute('href');
    if (!raw) return;
    try {
      const resolved = new URL(raw, origin);
      if (resolved.origin === origin) {
        urls.add(resolved.pathname + resolved.search);
      }
    } catch {
      // ignore invalid URLs
    }
  });

  const urlList = Array.from(urls);

  // Notify active service worker if present
  if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
    navigator.serviceWorker.controller.postMessage({
      type: 'CACHE_URLS',
      urls: urlList,
    });
  }

  const cache = await caches.open(APP_CACHE_NAME);
  let cachedCount = 0;

  await Promise.all(
    urlList.map(async (url) => {
      try {
        const res = await fetch(url, { cache: 'reload' });
        if (res.ok) {
          await cache.put(url, res);
          cachedCount += 1;
        }
      } catch {
        // ignore if already offline
      }
    })
  );

  return cachedCount;
}
