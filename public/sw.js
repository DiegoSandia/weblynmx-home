/* WeblynMX — service worker.
 *
 * Las páginas se piden siempre a la red primero, para que precios, paquetes y
 * artículos del blog nunca se queden viejos mientras hay señal; la copia en
 * caché sólo entra cuando el teléfono se queda sin internet. Los archivos de
 * build con hash y las imágenes se guardan conforme se usan. Suba VERSION para
 * tirar todas las cachés anteriores.
 */
const VERSION = 'v1';
const PAGES = `weblynmx-pages-${VERSION}`;
const ASSETS = `weblynmx-assets-${VERSION}`;
const OFFLINE = '/offline';
const PRECACHE = [OFFLINE, '/', '/diagnostico', '/icons/icon-192.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(PAGES)
      .then((cache) =>
        Promise.allSettled(PRECACHE.map((url) => cache.add(new Request(url, { cache: 'reload' })))),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith('weblynmx-') && k !== PAGES && k !== ASSETS)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

async function trim(cacheName, max) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]);
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Los diagnósticos se mandan por POST a /api; nada de eso se cachea.
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/_vercel')) return;

  // Páginas: red primero, copia en caché si no hay señal, pantalla offline al final.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok && res.type === 'basic') {
            const copy = res.clone();
            const key = url.origin + url.pathname;
            caches
              .open(PAGES)
              .then((c) => c.put(key, copy))
              .then(() => trim(PAGES, 40));
          }
          return res;
        })
        .catch(
          async () =>
            (await caches.match(url.origin + url.pathname)) ||
            (await caches.match(OFFLINE)) ||
            Response.error(),
        ),
    );
    return;
  }

  // Los archivos de build con hash nunca cambian: caché primero.
  if (url.pathname.startsWith('/_next/static/')) {
    event.respondWith(
      caches.match(req).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            if (res.ok) {
              const copy = res.clone();
              caches.open(ASSETS).then((c) => c.put(req, copy));
            }
            return res;
          }),
      ),
    );
    return;
  }

  // Imágenes e iconos: muestra la copia guardada de inmediato y la refresca detrás.
  if (
    url.pathname.startsWith('/_next/image') ||
    url.pathname.startsWith('/icons/') ||
    /\.(png|jpe?g|webp|avif|svg)$/.test(url.pathname)
  ) {
    event.respondWith(
      caches.open(ASSETS).then(async (cache) => {
        const hit = await cache.match(req);
        const fresh = fetch(req)
          .then((res) => {
            if (res.ok) cache.put(req, res.clone()).then(() => trim(ASSETS, 160));
            return res;
          })
          .catch(() => hit);
        return hit || fresh;
      }),
    );
  }
});
