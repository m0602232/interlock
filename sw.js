// Makes the app work offline. Publishing replaces VERSION with the commit's ID,
// which is how phones notice that there is something new. Don't edit it by hand.
const VERSION = 'local';
const CACHE = `interlock-${VERSION}`;
const SHELL = ['./', 'style.css', 'manifest.webmanifest', 'app/main.js', 'app/rules.js', 'app/content.js', 'app/store.js', 'app/circuit.js',
  'vendor/marked.js', 'vendor/js-yaml.js', 'icons/icon-192.png', 'lessons/index.json',
  'fonts/barlow-latin-500-normal.woff2', 'fonts/barlow-latin-700-normal.woff2', 'fonts/jetbrains-mono-latin-400-normal.woff2'];

self.addEventListener('install', e => e.waitUntil((async () => {
  const fresh = p => new Request(p, { cache: 'reload' });
  const index = await (await fetch(fresh('lessons/index.json'))).json();
  const content = [...index.examples, ...index.phases.flatMap(p => [p.start, ...p.lessons, ...p.missions, ...p.final])];
  await (await caches.open(CACHE)).addAll([...SHELL, ...content].map(fresh));
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  // Only this app's own caches: other projects can share the same address.
  for (const k of await caches.keys()) if (k.startsWith('interlock-') && k !== CACHE) await caches.delete(k);
  await clients.claim();
})()));

self.addEventListener('message', e => { if (e.data === 'update') skipWaiting(); });

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(registration.scope)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(e.request, { ignoreSearch: true });
    return hit ?? (e.request.mode === 'navigate' ? await cache.match('./') : null) ?? fetch(e.request);
  })());
});
