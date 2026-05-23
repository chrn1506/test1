const CREDENTIALS_CACHE = 'credentials-cache-v1';
const CREDENTIALS_URL = '/api/credentials';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  const requestUrl = new URL(event.request.url);

  if (event.request.method !== 'GET' || requestUrl.pathname !== CREDENTIALS_URL) {
    return;
  }

  event.respondWith(getCredentials(event.request));
});

async function getCredentials(request) {
  const cache = await caches.open(CREDENTIALS_CACHE);

  try {
    const networkResponse = await fetch(request);

    if (networkResponse.ok) {
      await cache.put(request, networkResponse.clone());
    }

    return networkResponse;
  } catch {
    const cachedResponse = await cache.match(request);

    if (cachedResponse) {
      return cachedResponse;
    }

    return new Response('[]', {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
}
