// Network-first: si hay internet siempre carga la última versión; sin internet usa la caché.
// Cambia CACHE para forzar que los teléfonos tomen una versión nueva del SW.
const CACHE = 'gym-v0.7.0';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (new URL(e.request.url).pathname.endsWith('version.json')) return; // siempre directo a la red
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-store' })
      .then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('index.html')))
  );
});

// ---------- Aviso de fin de descanso ----------
// La página manda {type:'rest', end} al empezar o ajustar el timer y {type:'rest-cancel'} al pararlo.
// El SW se mantiene vivo con waitUntil hasta el final y notifica solo si la app no está a la vista.
let restId = 0;
self.addEventListener('message', e => {
  const d = e.data || {};
  if (d.type !== 'rest' && d.type !== 'rest-cancel') return;
  const id = ++restId;
  if (d.type === 'rest-cancel') return;
  const wait = Math.max(0, d.end - Date.now());
  if (wait > 10 * 60000) return;
  e.waitUntil(new Promise(r => setTimeout(r, wait)).then(async () => {
    if (id !== restId) return;   // se paró o se ajustó después
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (wins.some(c => c.visibilityState === 'visible')) return;   // la app está abierta: basta el timer en pantalla
    await self.registration.showNotification('Descanso terminado', {
      body: d.body || 'A la siguiente serie', tag: 'rest', renotify: true,
      icon: 'icon-192.png', badge: 'icon-192.png', vibrate: [200, 100, 200], requireInteraction: false,
    });
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(wins =>
    wins.length ? wins[0].focus() : self.clients.openWindow('./')));
});
