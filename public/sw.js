// Retire the former customer hub's service worker on this origin.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(key => key.startsWith('roger-companion')).map(key => caches.delete(key)));
  await self.registration.unregister();
  await self.clients.claim();
})()));
