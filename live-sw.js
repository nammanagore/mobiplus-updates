// Keeps the page itself on the phone, so the link opens without internet and shows the last figures. Touches only live.* and the icon.
const C = 'mobi-live-1', F = ['live.html', 'live.js', 'icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('mobi-live-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
    const u = new URL(e.request.url), n = u.pathname.split('/').pop();
    if (e.request.method !== 'GET' || u.origin !== location.origin || !F.includes(n)) return;
    const net = fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(n, k)); } return r; });
    const old = () => caches.match(n);
    // new copy first; the saved copy when there is no internet or it is slower than 3 seconds
    e.respondWith(Promise.race([net, new Promise((res, rej) => setTimeout(() => old().then(r => r ? res(r) : rej()), 3000))]).catch(() => old().then(r => r || net)));
    e.waitUntil(net.catch(() => {}));
});
