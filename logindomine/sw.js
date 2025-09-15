const CACHE_NAME = 'app-v1';
const ASSETS = [
    '/',
    '/index.html',
    '/style.css',
    '/main.js',
    '/icons/icon-192.png',
    '/icons/icon-512.png'
];

self.addEventListener('install', e => {
    e.waitUntil(caches.open(CACHE_NAME).then (c => c.addAll(ASSETS)));
});

self.addEventListener('activate', e => {
    e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(self.clients.claim())));
});

self.addEventListener('fetch', e => {
    e.respondWith(caches.match(e.request).then (r => r || fetch(e.request)));
});