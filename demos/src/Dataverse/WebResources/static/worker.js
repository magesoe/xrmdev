const version = 'field-lens-v1.4';
const page = new URL('inspection.html', self.registration.scope).href;
self.addEventListener('install', event => event.waitUntil((async () => {
  const response = await fetch(page, {cache:'no-store', redirect:'error'});
  if (!response.ok || !(await response.clone().text()).includes('data-release="V1"')) throw Error('Unexpected page');
  await (await caches.open(version)).put(page, response);
})()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const name of await caches.keys()) {
    if (name.startsWith('field-lens-v') && name !== version) await caches.delete(name);
  }
})()));
self.addEventListener('fetch', event => {
  if (event.request.mode === 'navigate' && event.request.url === page) {
    event.respondWith(caches.open(version).then(async cache => (await cache.match(page)) || fetch(event.request)));
  }
});
