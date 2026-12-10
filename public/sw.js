/*
 * Service worker ALTECH CRM: membuat aplikasi bisa dipasang dan tetap terbuka saat sinyal hilang.
 * Data CRM (/demo/...) tidak pernah disimpan di cache supaya data pelanggan tidak tertinggal di perangkat.
 */
const CACHE = 'altech-static-v2';
const PRECACHE = ['/pwa/icon-192.png', '/pwa/icon-512.png', '/manifest.webmanifest'];

const OFFLINE = `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Tidak ada koneksi</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#F0F0F3;font-family:system-ui,sans-serif;color:#16181D;padding:24px;box-sizing:border-box}
div{max-width:340px;text-align:center}h1{font-size:20px;margin:16px 0 8px}p{color:#62656E;font-size:14px;line-height:1.5}a{display:inline-block;margin-top:12px;background:#D92E35;color:#fff;padding:12px 20px;border-radius:10px;text-decoration:none;font-weight:600}</style></head>
<body><div><img src="/pwa/icon-192.png" width="72" height="72" alt=""><h1>Tidak ada koneksi internet</h1><p>ALTECH CRM butuh internet untuk memuat dan menyimpan data. Periksa sinyal, lalu coba lagi.</p><a href="/">Coba lagi</a></div></body></html>`;

self.addEventListener('install', event => {
    event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
    event.waitUntil(caches.keys()
        .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
        .then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
    const request = event.request;
    const url = new URL(request.url);
    if (request.method !== 'GET' || url.origin !== self.location.origin) return;

    // Halaman: selalu dari server (token CSRF & nonce baru), halaman offline bila gagal.
    if (request.mode === 'navigate') {
        event.respondWith(fetch(request).catch(() => new Response(OFFLINE, {
            headers: {'Content-Type': 'text/html; charset=utf-8'},
        })));
        return;
    }

    // Aset hasil build punya nama ber-hash, jadi aman diambil dari cache.
    if (url.pathname.startsWith('/build/') || url.pathname.startsWith('/pwa/')) {
        event.respondWith(caches.open(CACHE).then(cache => cache.match(request).then(hit => hit || fetch(request).then(response => {
            if (response.ok) cache.put(request, response.clone()).catch(() => {});
            return response;
        }))));
    }
});
