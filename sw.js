// Die App ist umgezogen nach https://s0l95.github.io/ClaudeApps/pumptime/
// Dieser Service Worker räumt die alte Installation auf und meldet sich ab.
// Alte Caches ("trainingswecker-v1/v2") werden von der neuen Version aufgeräumt; andere Apps bleiben unberührt.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
  })());
});
