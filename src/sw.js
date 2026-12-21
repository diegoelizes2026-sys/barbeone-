/* BarbeOne — service worker do app do profissional.
   Só guarda os arquivos do próprio site (telas, estilos, scripts e ícones) para abrir rápido e com internet fraca.
   Nunca guarda dados: chamadas ao Supabase e a outros sites passam direto, sempre pela rede. */
const CACHE = 'barbeone-app-v1';
const SHELL = ['/auth', '/styles.css?v=4.8.44', '/barbeone-logo.svg', '/icons/icon-192.png', '/manifest.webmanifest'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return; // dados e serviços externos: sempre rede
  // rede primeiro (versão sempre atualizada); se cair a internet, usa a última cópia
  e.respondWith(fetch(req).then(res => {
    if (res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req).then(r => r || (req.mode === 'navigate' ? caches.match('/auth') : Response.error()))));
});
