// D7 Super G SW (cache d7-superapp-v15, Pages 2026-12-07): relative scope, shell precache, network-only for /api and APK
const BASE = self.location.pathname.replace(/[^/]+$/, '');
const C = 'd7-superapp-v15';
const A = [
  BASE+'superapp.html',
  BASE+'js/superapp-api-shim.js',
  BASE+'js/d7-token.js',
  BASE+'js/d7-support-banner.js',
  BASE+'js/d7-xmas.js',
  BASE+'js/d7-stations-sg.js',
  BASE+'js/sg-milk777.js',
  BASE+'js/sg-loopfx.js',
  BASE+'js/sg-bus.js',
  BASE+'js/sg-setdj.js',
  BASE+'js/sg-packs.js',
  BASE+'js/sg-sunmoon.js',
  BASE+'js/d7-store-sg.js',
  BASE+'js/d7-zaplac.js',
  BASE+'js/sg-genius.js',
  BASE+'js/sg-trancegate.js',
  BASE+'store.html',
  BASE+'store-products.json',
  BASE+'superapp.webmanifest',
  BASE+'icons/icon-192.png',
  BASE+'icons/icon-512.png'
];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(A)).catch(()=>{})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('d7-superapp') && x !== C).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/api/') || /\.(apk|zip|aab|ipa|gz)$/i.test(u.pathname) || u.pathname.includes('/downloads/')) return;
  e.respondWith(caches.open(C).then(c => c.match(r).then(hit => {
    const net = fetch(r).then(res => { if (res.ok && res.type === 'basic') c.put(r, res.clone()); return res; })
      .catch(() => hit || (r.mode === 'navigate' ? c.match(BASE+'superapp.html') : Response.error()));
    return hit ? (e.waitUntil(net), hit) : net;
  })));
});
